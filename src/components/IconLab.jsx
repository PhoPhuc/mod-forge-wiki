import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildRig } from "./Entity3DViewer";

// Internal tool (#iconlab): renders item models to PNG icons and posts them to a local saver.
const SAVER = "http://127.0.0.1:8765/save";

const FACE = {
  north: (f, t) => [[t[0], t[1], f[2]], [t[0], f[1], f[2]], [f[0], f[1], f[2]], [f[0], t[1], f[2]]],
  south: (f, t) => [[f[0], t[1], t[2]], [f[0], f[1], t[2]], [t[0], f[1], t[2]], [t[0], t[1], t[2]]],
  east: (f, t) => [[t[0], t[1], t[2]], [t[0], f[1], t[2]], [t[0], f[1], f[2]], [t[0], t[1], f[2]]],
  west: (f, t) => [[f[0], t[1], f[2]], [f[0], f[1], f[2]], [f[0], f[1], t[2]], [f[0], t[1], t[2]]],
  up: (f, t) => [[f[0], t[1], f[2]], [f[0], t[1], t[2]], [t[0], t[1], t[2]], [t[0], t[1], f[2]]],
  down: (f, t) => [[f[0], f[1], t[2]], [f[0], f[1], f[2]], [t[0], f[1], f[2]], [t[0], f[1], t[2]]],
};
function buildElements(job, group, texs) {
  const mats = {};
  const mat = (ref) => (mats[ref] ||= new THREE.MeshStandardMaterial({ map: texs[ref], transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, roughness: 0.9, metalness: 0 }));
  for (const el of job.elements) {
    const f = el.from, t = el.to;
    const rot = el.rotation; const axis = rot ? { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) }[rot.axis] : null;
    for (const [side, face] of Object.entries(el.faces || {})) {
      if (!FACE[side] || !texs[face.texture]) continue;
      const uv = face.uv || [0, 0, 16, 16];
      let c = [[uv[0], uv[1]], [uv[0], uv[3]], [uv[2], uv[3]], [uv[2], uv[1]]]; // TL, BL, BR, TR
      const r = ((face.rotation || 0) / 90) % 4;
      for (let i = 0; i < r; i++) c = [c[3], c[0], c[1], c[2]];
      const pos = [], uvs = [];
      FACE[side](f, t).forEach((p, i) => {
        const v = new THREE.Vector3(p[0], p[1], p[2]);
        if (rot) { v.sub(new THREE.Vector3(...rot.origin)).applyAxisAngle(axis, THREE.MathUtils.degToRad(rot.angle)).add(new THREE.Vector3(...rot.origin)); }
        pos.push(v.x - 8, v.y - 8, v.z - 8); uvs.push(c[i][0] / 16, 1 - c[i][1] / 16);
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
      group.add(new THREE.Mesh(g, mat(face.texture)));
    }
  }
}

// GeckoLib / Bedrock geometry with per-face UVs and per-cube rotation (x mirrored like GeckoLib).
function buildGeo(geom, mat, root) {
  const tw = geom.description.texture_width, th = geom.description.texture_height;
  const bones = {};
  for (const b of geom.bones) bones[b.name] = b;
  const grp = {};
  const piv = (b) => [-(b.pivot?.[0] || 0), b.pivot?.[1] || 0, b.pivot?.[2] || 0];
  const eul = (r) => new THREE.Euler(-THREE.MathUtils.degToRad(r[0] || 0), -THREE.MathUtils.degToRad(r[1] || 0), THREE.MathUtils.degToRad(r[2] || 0), "ZYX");
  const mk = (name) => {
    if (grp[name]) return grp[name];
    const b = bones[name], g = new THREE.Group(); grp[name] = g;
    const p = piv(b);
    if (b.parent && bones[b.parent]) { const pp = piv(bones[b.parent]); g.position.set(p[0] - pp[0], p[1] - pp[1], p[2] - pp[2]); mk(b.parent).add(g); }
    else { g.position.set(p[0], p[1], p[2]); root.add(g); }
    g.rotation.copy(eul(b.rotation || [0, 0, 0]));
    return g;
  };
  const SIDE = { north: "north", south: "south", east: "west", west: "east", up: "up", down: "down" };
  for (const b of geom.bones) {
    const g = mk(b.name), bp = piv(b);
    for (const c of b.cubes || []) {
      const [ox, oy, oz] = c.origin, [sx, sy, sz] = c.size;
      const f = [-(ox + sx), oy, oz], t = [-ox, oy + sy, oz + sz];
      const cp = c.pivot ? [-c.pivot[0], c.pivot[1], c.pivot[2]] : null;
      const q = c.rotation ? new THREE.Quaternion().setFromEuler(eul(c.rotation)) : null;
      let faces = c.uv && typeof c.uv === "object" && !Array.isArray(c.uv) ? c.uv : {};
      if (Array.isArray(c.uv)) {
        const [u, v] = c.uv, w = sx, h = sy, d = sz;
        faces = { north: { uv: [u + d, v + d], uv_size: [w, h] }, east: { uv: [u, v + d], uv_size: [d, h] }, south: { uv: [u + 2 * d + w, v + d], uv_size: [w, h] }, west: { uv: [u + d + w, v + d], uv_size: [d, h] }, up: { uv: [u + d, v], uv_size: [w, d] }, down: { uv: [u + d + w, v], uv_size: [w, d] } };
      }
      for (const [face, fu] of Object.entries(faces)) {
        const side = SIDE[face]; if (!side || !fu.uv) continue;
        const [u, v] = fu.uv, [w, h] = fu.uv_size || [0, 0];
        const uvc = [[u, v], [u, v + h], [u + w, v + h], [u + w, v]];
        const pos = [], uvs = [];
        FACE[side](f, t).forEach((p, i) => {
          const vec = new THREE.Vector3(p[0], p[1], p[2]);
          if (q && cp) vec.sub(new THREE.Vector3(...cp)).applyQuaternion(q).add(new THREE.Vector3(...cp));
          pos.push(vec.x - bp[0], vec.y - bp[1], vec.z - bp[2]); uvs.push(uvc[i][0] / tw, 1 - uvc[i][1] / th);
        });
        const gm = new THREE.BufferGeometry();
        gm.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gm.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        gm.setIndex([0, 1, 2, 0, 2, 3]); gm.computeVertexNormals();
        g.add(new THREE.Mesh(gm, mat));
      }
    }
  }
}
export default function IconLab() {
  const [log, setLog] = useState([]);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      const jobs = await (await fetch("./assets/icon_jobs.json")).json();
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true });
      const S = 128;
      renderer.setSize(S, S); renderer.setPixelRatio(1); renderer.setClearColor(0x000000, 0);
      for (const job of jobs) {
        try {
          const scene = new THREE.Scene();
          scene.add(new THREE.AmbientLight(0xffffff, 1.6));
          const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(20, 40, 30); scene.add(key);
          const root = new THREE.Group(); scene.add(root);
          const loader = new THREE.TextureLoader(); const loaded = [];
          const nearest = (t) => { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; loaded.push(t); return t; };
          let mat = null;
          if (job.kind === "elements") {
            const texs = {};
            for (const [ref, url] of Object.entries(job.textures)) texs[ref] = nearest(await loader.loadAsync(url));
            buildElements(job, root, texs);
          } else if (job.kind === "geo") {
            const raw = await (await fetch(job.model)).json();
            const tex = nearest(await loader.loadAsync(job.tex));
            mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, roughness: 0.9, metalness: 0 });
            buildGeo(raw["minecraft:geometry"][0], mat, root);
          } else {
            const model = await (await fetch(job.model)).json();
            const tex = nearest(await loader.loadAsync(job.tex));
            mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, roughness: 0.9, metalness: 0 });
            buildRig(model, mat, root);
          }
          const pivot = new THREE.Group(); pivot.add(root); scene.add(pivot);
          const r = job.rot || (job.kind === "elements" ? [0, 0, 0] : [0, -0.8, 0]);
          pivot.rotation.set(r[0], r[1], r[2], "YXZ");
          pivot.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(pivot);
          const c = box.getCenter(new THREE.Vector3());
          const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1000, 1000);
          cam.position.set(c.x + 40, c.y + 30, c.z + 60); cam.lookAt(c); cam.updateMatrixWorld(true);
          const ext = () => { let ex = 0, ey = 0; for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) { const p = new THREE.Vector3(x, y, z).applyMatrix4(cam.matrixWorldInverse); ex = Math.max(ex, Math.abs(p.x)); ey = Math.max(ey, Math.abs(p.y)); } return [ex, ey]; };
          let [ex0, ey0] = ext();
          if (ey0 / ex0 > 2.2 && !job.upright) { cam.up.set(-0.7071, 0.7071, 0); cam.lookAt(c); cam.updateMatrixWorld(true); }
          else if (ex0 / ey0 > 2.2 && !job.upright) { cam.up.set(0.7071, 0.7071, 0); cam.lookAt(c); cam.updateMatrixWorld(true); }
          // fit in view space
          const inv = cam.matrixWorldInverse; let mx = 0;
          for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
            const p = new THREE.Vector3(x, y, z).applyMatrix4(inv); mx = Math.max(mx, Math.abs(p.x), Math.abs(p.y));
          }
          const e = mx * 1.08; cam.left = -e; cam.right = e; cam.top = e; cam.bottom = -e; cam.updateProjectionMatrix();
          renderer.render(scene, cam);
          const blob = await new Promise((res) => renderer.domElement.toBlob(res, "image/png"));
          const resp = await fetch(`${SAVER}?p=${encodeURIComponent(job.out)}`, { method: "POST", body: blob });
          setLog((l) => [...l, `${job.out} ${resp.ok ? "ok" : "ERR " + resp.status}`]);
          mat?.dispose(); loaded.forEach((t) => t.dispose()); root.traverse((o) => { o.geometry?.dispose(); });
        } catch (err) {
          setLog((l) => [...l, `${job.out} FAIL ${err.message}`]);
        }
      }
      setLog((l) => [...l, "DONE"]);
    })();
  }, []);
  return <pre style={{ padding: 16 }} id="iconlab-log">{log.join("\n")}</pre>;
}
