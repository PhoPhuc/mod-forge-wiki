import React, { useEffect, useRef, useState } from "react";
import { m, AnimatePresence, spring } from "../motion";
import { clipLabel } from "../data/clipNames.js";
import { FLOORS } from "../data/viewerEnv.js";
import particleList from "../data/particles.json";
const particleById = Object.fromEntries(particleList.map((p) => [p.id, p]));
import * as THREE from "three";

function applyMinecraftBoxUV(geom, w, h, d, u, v, tw, th, mirror) {
  const uvAttr = geom.attributes.uv;
  if (!uvAttr) return;

  const setFace = (faceIdx, x0, y0, x1, y1) => {
    const u0 = x0 / tw;
    const u1 = x1 / tw;
    const v0 = 1 - y0 / th;
    const v1 = 1 - y1 / th;
    const base = faceIdx * 4;
    if (mirror) {
      uvAttr.setXY(base + 0, u1, v0);
      uvAttr.setXY(base + 1, u0, v0);
      uvAttr.setXY(base + 2, u1, v1);
      uvAttr.setXY(base + 3, u0, v1);
    } else {
      uvAttr.setXY(base + 0, u0, v0);
      uvAttr.setXY(base + 1, u1, v0);
      uvAttr.setXY(base + 2, u0, v1);
      uvAttr.setXY(base + 3, u1, v1);
    }
  };

  // Three.js BoxGeometry face order: +X(0), -X(1), +Y(2), -Y(3), +Z(4), -Z(5)
  setFace(0, u + d + w, v + d, u + d + w + d, v + d + h);
  setFace(1, u, v + d, u + d, v + d + h);
  setFace(2, u + d, v, u + d + w, v + d);
  setFace(3, u + d + w, v, u + d + w + w, v + d);
  setFace(4, u + d, v + d, u + d + w, v + d + h);
  setFace(5, u + d + w + d, v + d, u + d + w + d + w, v + d + h);
  uvAttr.needsUpdate = true;
}


const molangCache = new Map();
function evalMolang(expr, T) {
  if (typeof expr === "number") return expr;
  let fn = molangCache.get(expr);
  if (fn === undefined) {
    const src = String(expr).toLowerCase()
      .replace(/query\.(anim_time|life_time)/g, "T")
      .replace(/query\.[a-z_]+/g, "0")
      .replace(/variable\.[a-z_0-9]+/g, "0")
      .replace(/math\.(sin|cos)\(/g, "m$1(")
      .replace(/math\.(abs|min|max|clamp|floor|ceil|sqrt|pow|mod|lerp)\(/g, "m$1(")
      .replace(/math\.pi/g, "3.14159265");
    if (/^[0-9a-z_.+\-*\/()%,\s<>?:!=&|]*$/.test(src) && !/(constructor|window|document|this|=>|function)/.test(src)) {
      try {
        const f = new Function("T", "msin", "mcos", "mabs", "mmin", "mmax", "mclamp", "mfloor", "mceil", "msqrt", "mpow", "mmod", "mlerp", `return (${src});`);
        const d = Math.PI / 180;
        fn = (t) => f(t, (x) => Math.sin(x * d), (x) => Math.cos(x * d), Math.abs, Math.min, Math.max, (v, a, b) => Math.min(Math.max(v, a), b), Math.floor, Math.ceil, Math.sqrt, Math.pow, (a, b) => a % b, (a, b, t) => a + (b - a) * t);
      } catch { fn = null; }
    } else fn = null;
    molangCache.set(expr, fn);
  }
  if (!fn) return 0;
  const v = fn(T);
  return Number.isFinite(v) ? v : 0;
}

function sampleTrack(keys, t, T) {
  const vals = (k) => k[1].map((c) => evalMolang(c, T));
  if (keys.length === 1 || t <= keys[0][0]) return vals(keys[0]);
  const last = keys[keys.length - 1];
  if (t >= last[0]) return vals(last);
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  const u = (t - a[0]) / Math.max(1e-6, b[0] - a[0]);
  const va = vals(a), vb = vals(b);
  if (b[2] === "sine") { const e = Math.sin(u * Math.PI / 2); return va.map((x, n) => x + (vb[n] - x) * e); }
  if (a[2] === "catmull" || b[2] === "catmull") {
    const p0 = vals(keys[Math.max(0, i - 1)]), p3 = vals(keys[Math.min(keys.length - 1, i + 2)]);
    return va.map((_, n) => {
      const u2 = u * u, u3 = u2 * u;
      return 0.5 * (2 * va[n] + (-p0[n] + vb[n]) * u + (2 * p0[n] - 5 * va[n] + 4 * vb[n] - p3[n]) * u2 + (-p0[n] + 3 * va[n] - 3 * vb[n] + p3[n]) * u3);
    });
  }
  return va.map((x, n) => x + (vb[n] - x) * u);
}

function applyClip(rig, clip, time) {
  const T = clip.loop ? time % Math.max(0.001, clip.length) : Math.min(time % (clip.length + 0.9), clip.length);
  for (const [name, entry] of Object.entries(rig.groups)) {
    const g = entry.group, base = g.userData.base;
    const tr = clip.tracksLc[name];
    g.position.copy(base.pos); g.rotation.copy(base.rot); g.scale.set(1, 1, 1);
    if (!tr) continue;
    if (tr.rotation) {
      const [x, y, z] = sampleTrack(tr.rotation, T, T).map((d) => d * Math.PI / 180);
      if (rig.bedrock) g.rotation.set(base.rot.x - x, base.rot.y - y, base.rot.z + z, "ZYX");
      else g.rotation.set(base.rot.x - x, base.rot.y + y, base.rot.z - z, "ZYX");
    }
    if (tr.position) { const [x, y, z] = sampleTrack(tr.position, T, T); g.position.set(base.pos.x + x, base.pos.y + y, base.pos.z + z); }
    if (tr.scale) { const [x, y, z] = sampleTrack(tr.scale, T, T); g.scale.set(x, y, z); }
  }
  return T;
}

function resetRig(rig) {
  for (const { group: g } of Object.values(rig.groups)) { g.position.copy(g.userData.base.pos); g.rotation.copy(g.userData.base.rot); g.scale.set(1, 1, 1); }
}

export function buildRig(model, material, rootGroup) {
  const format = model.format || "java_tree";
  const bedrock = format === "bedrock_y_up";
  const tw = model.texWidth || 64;
  const th = model.texHeight || 64;
  const groups = {};
  const pivots = {};
  let cubeCount = 0;

  for (const b of model.bones || []) {
    const g = new THREE.Group();
    g.name = b.name;
    pivots[b.name] = b.pivot || [0, 0, 0];
    groups[b.name] = { group: g, parent: b.parent, bone: b };
  }

  for (const { group: g, parent, bone: b } of Object.values(groups)) {
    const [px, py, pz] = b.pivot || [0, 0, 0];
    const [rx, ry, rz] = (b.rotation || [0, 0, 0]).map((d) => THREE.MathUtils.degToRad(d));
    const hasParent = parent && groups[parent];
    if (bedrock) {
      // Bedrock: pivots and cube origins are absolute, y up.
      const pp = hasParent ? pivots[parent] : [0, 0, 0];
      g.position.set(px - pp[0], py - pp[1], pz - pp[2]);
      g.rotation.set(-rx, -ry, rz, "ZYX");
    } else {
      // Java ModelPart / Tabula: pivots are relative to the parent, y down (roots sit 24 units above the feet).
      g.position.set(px, hasParent ? -py : 24 - py, pz);
      g.rotation.set(-rx, ry, -rz, "ZYX");
    }

    g.userData.base = { pos: g.position.clone(), rot: g.rotation.clone() };

    for (const c of b.cubes || []) {
      const [ox, oy, oz] = c.origin || [0, 0, 0];
      const [sx, sy, sz] = c.size || [1, 1, 1];
      const inf = c.inflate || 0;
      const geom = new THREE.BoxGeometry(Math.max(0.05, sx + inf * 2), Math.max(0.05, sy + inf * 2), Math.max(0.05, sz + inf * 2));
      const [u, v] = Array.isArray(c.uv) ? c.uv : [0, 0];
      applyMinecraftBoxUV(geom, Math.round(sx), Math.round(sy), Math.round(sz), u, v, tw, th, !!c.mirror);
      const mesh = new THREE.Mesh(geom, material);
      if (bedrock) mesh.position.set(ox + sx / 2 - px, oy + sy / 2 - py, oz + sz / 2 - pz);
      else mesh.position.set(ox + sx / 2, -(oy + sy / 2), oz + sz / 2);
      g.add(mesh);
      cubeCount++;
    }
  }

  for (const { group: g, parent } of Object.values(groups)) {
    if (parent && groups[parent]) groups[parent].group.add(g);
    else rootGroup.add(g);
  }
  const lc = {};
  for (const [n, e] of Object.entries(groups)) lc[n.toLowerCase()] = e;
  return { bones: Object.keys(groups).length, cubes: cubeCount, tw, th, rig: { groups: lc, bedrock } };
}

export default function Entity3DViewer({ modelPath, skinPath, title, height = 340, compact = false, env = "overworld", fx = null }) {
  const mountRef = useRef(null);
  const apiRef = useRef({});
  const [customSkinUrl, setCustomSkinUrl] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [nowPlaying, setNowPlaying] = useState("");
  const menuRef = useRef(null);
  const fxRef = useRef(fx);
  useEffect(() => { fxRef.current = fx; }, [fx]);
  const [status, setStatus] = useState("loading");
  const [info, setInfo] = useState(null);
  const [skinNote, setSkinNote] = useState("");
  const [clipNames, setClipNames] = useState([]);
  const [clipName, setClipName] = useState("");
  const animRef = useRef({ clips: null, name: "", playing: true, rig: null, t: 0 });

  useEffect(() => {
    // clipName "" = auto sequence through every clip, otherwise loop the chosen one.
    const an = animRef.current;
    an.auto = clipName === "";
    an.idx = 0; an.t = 0;
    an.name = clipName || (an.order && an.order[0]) || "";
    setNowPlaying(an.name);
  }, [clipName]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const close = (e) => { if (e.type === "keydown" ? e.key === "Escape" : !menuRef.current?.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("pointerdown", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, [menuOpen]);
  useEffect(() => () => { if (customSkinUrl) URL.revokeObjectURL(customSkinUrl); }, [customSkinUrl]);
  useEffect(() => { setCustomSkinUrl(null); setSkinNote(""); }, [skinPath, modelPath]);

  // Scene + model: rebuilt only when the model changes.
  useEffect(() => {
    const container = mountRef.current;
    if (!container || !modelPath) return undefined;
    let disposed = false;
    let rafId = 0;
    setStatus("loading");
    setInfo(null);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const dom = renderer.domElement;
    dom.style.touchAction = "none";
    dom.style.display = "block";
    container.innerHTML = "";
    container.appendChild(dom);

    const cssVar = (n, d) => getComputedStyle(container).getPropertyValue(n).trim() || d;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 2000);
    scene.add(new THREE.AmbientLight(new THREE.Color(cssVar("--env-light", "#ffffff")), 1.35));
    const key = new THREE.DirectionalLight(new THREE.Color(cssVar("--env-light", "#ffffff")), 1.15);
    key.position.set(24, 42, 32);
    scene.add(key);
    const rim = new THREE.DirectionalLight(new THREE.Color(cssVar("--env-rim", "#88bbff")), 0.7);
    rim.position.set(-24, 12, -24);
    scene.add(rim);

    const material = new THREE.MeshStandardMaterial({
      color: 0x62b073, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, roughness: 0.85, metalness: 0.05,
    });
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);
    // Stone platform with a soft round edge, tiled with the Minecraft stone texture.
    const edge = document.createElement("canvas"); edge.width = edge.height = 128;
    const g2 = edge.getContext("2d"); const grd = g2.createRadialGradient(64, 64, 24, 64, 64, 64);
    grd.addColorStop(0, "#fff"); grd.addColorStop(0.7, "#fff"); grd.addColorStop(1, "#000");
    g2.fillStyle = grd; g2.fillRect(0, 0, 128, 128);
    const edgeTex = new THREE.CanvasTexture(edge);
    const floorMat = new THREE.MeshLambertMaterial({ color: new THREE.Color(cssVar("--env-floor", "#c8c8c8")), transparent: true, alphaMap: edgeTex, depthWrite: false });
    new THREE.TextureLoader().load(`./assets/ui/${FLOORS[env] || FLOORS.overworld}.png`, (t) => {
      t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(10, 10); t.colorSpace = THREE.SRGBColorSpace; floorMat.map = t; floorMat.needsUpdate = true;
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 48), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.visible = false;
    scene.add(floor);
    // Particle effects: billboard sprites using the mods' own particle textures.
    const fxGroup = new THREE.Group();
    scene.add(fxGroup);
    const texCache = new Map();
    const getTex = (url) => {
      if (!texCache.has(url)) {
        const t = new THREE.TextureLoader().load(url);
        t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace;
        texCache.set(url, t);
      }
      return texCache.get(url);
    };
    const parts = [];
    let fxUnit = 1;
    const fxState = { name: "", prev: -1, acc: {}, rules: [] };
    const spawn = (def, pos, i = 0) => {
      if (parts.length > 260) return;
      const pd = particleById[def.p];
      if (!pd) return;
      const mat = new THREE.SpriteMaterial({ map: getTex(pd.frames[0]), transparent: true, depthWrite: false, depthTest: false, toneMapped: false, blending: def.add ? THREE.AdditiveBlending : THREE.NormalBlending });
      const sp = new THREE.Sprite(mat);
      sp.position.copy(pos);
      sp.renderOrder = 10;
      const size = (def.size || 6) * fxUnit * 1.7;
      const sp2 = size * (0.8 + Math.random() * 0.4);
      sp.scale.set(sp2, sp2, 1);
      const v = new THREE.Vector3();
      if (def.mode === "ring") { const a = (i / (def.n || 12)) * Math.PI * 2; v.set(Math.cos(a), 0.05, Math.sin(a)).multiplyScalar((def.speed || 12) * fxUnit); }
      else if (def.mode === "burst") v.set(Math.random() - 0.5, Math.random() * 0.6, Math.random() - 0.5).multiplyScalar((def.speed || 6) * fxUnit);
      else v.set((Math.random() - 0.5) * 3, (def.up ?? 3) + Math.random() * 2, (Math.random() - 0.5) * 3).multiplyScalar(fxUnit);
      fxGroup.add(sp);
      parts.push({ sp, mat, pd, v, age: 0, life: (def.life || 0.7) * (0.8 + Math.random() * 0.4), grow: def.mode === "burst" ? 0.6 : def.mode === "ring" ? 0.3 : 0, size: sp2 });
    };
    const fxStep = (name, clip, frac, dt) => {
      const rules = fxRef.current;
      if (fxState.name !== name) { fxState.name = name; fxState.prev = -1; fxState.acc = {}; fxState.rules = rules ? rules.filter((r) => r.m.test(name)).flatMap((r) => r.fx) : []; }
      if (frac < fxState.prev) fxState.prev = -1;
      const prev = fxState.prev;
      fxState.rules.forEach((d, k) => {
        const g = animRef.current.rig?.groups[d.bone.toLowerCase()]?.group;
        if (!g) return;
        const pos = new THREE.Vector3(); g.getWorldPosition(pos);
        if (d.mode === "stream") {
          if (frac >= d.t[0] && frac <= d.t[1]) {
            fxState.acc[k] = (fxState.acc[k] || 0) + d.rate * dt;
            while (fxState.acc[k] >= 1) { fxState.acc[k] -= 1; spawn(d, pos); }
          }
        } else if (prev < d.at && frac >= d.at) {
          const n = d.n || 1;
          for (let i = 0; i < n; i++) spawn(d, pos, i);
        }
      });
      fxState.prev = frac;
    };
    const fxUpdate = (dt) => {
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.age += dt;
        if (p.age >= p.life) { fxGroup.remove(p.sp); p.mat.dispose(); parts.splice(i, 1); continue; }
        const u = p.age / p.life;
        p.sp.position.addScaledVector(p.v, dt);
        p.mat.map = getTex(p.pd.frames[Math.min(p.pd.frames.length - 1, Math.floor(u * p.pd.frames.length))]);
        p.mat.opacity = u < 0.55 ? 1 : 1 - ((u - 0.55) / 0.45) ** 2;
        const sc = p.size * (1 + p.grow * u); p.sp.scale.set(sc, sc, 1);
      }
    };

    const orbit = { yaw: 0.55, pitch: 0.3, dist: 55, center: new THREE.Vector3(0, 12, 0), home: { yaw: 0.55, pitch: 0.3, dist: 55 } };
    const updateCamera = () => {
      const cp = Math.cos(orbit.pitch);
      camera.position.set(orbit.center.x + orbit.dist * Math.sin(orbit.yaw) * cp, orbit.center.y + orbit.dist * Math.sin(orbit.pitch), orbit.center.z + orbit.dist * Math.cos(orbit.yaw) * cp);
      camera.lookAt(orbit.center);
    };
    const resize = () => {
      const w = Math.max(160, container.clientWidth || 320);
      renderer.setSize(w, height);
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(container);

    apiRef.current = {
      material,
      resetCamera: () => { Object.assign(orbit, orbit.home); updateCamera(); },
      setTexture: (url) => {
        if (material.map) { material.map.dispose(); material.map = null; }
        if (!url) { material.color.set(0x62b073); material.needsUpdate = true; setSkinNote("Chưa có skin, đang dùng màu mặc định."); return; }
        new THREE.TextureLoader().load(url, (tex) => {
          if (disposed) { tex.dispose(); return; }
          tex.magFilter = THREE.NearestFilter;
          tex.minFilter = THREE.NearestFilter;
          tex.colorSpace = THREE.SRGBColorSpace;
          material.map = tex;
          material.color.set(0xffffff);
          material.needsUpdate = true;
          const m = apiRef.current.modelTex;
          const iw = tex.image?.width, ih = tex.image?.height;
          setSkinNote(m && iw && (iw !== m.tw || ih !== m.th) ? `Skin ${iw}×${ih} khác kích thước mô hình ${m.tw}×${m.th}, hình có thể lệch.` : iw ? `Skin ${iw}×${ih} khớp mô hình.` : "");
        }, undefined, () => { if (!disposed) setSkinNote("Không đọc được ảnh skin."); });
      },
    };

    fetch(modelPath)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((model) => {
        if (disposed) return;
        const stats = buildRig(model, material, rootGroup);
        apiRef.current.modelTex = stats;
        animRef.current = { clips: null, name: "", rig: stats.rig, t: 0, auto: true, idx: 0, order: [] };
        setClipNames([]); setClipName("");
        const animUrl = modelPath.replace("/models/", "/animations/");
        fetch(animUrl).then((r) => (r.ok ? r.json() : null)).then((a) => {
          if (disposed || !a?.clips) return;
          for (const c of Object.values(a.clips)) { c.tracksLc = {}; for (const [bn, tr] of Object.entries(c.tracks)) c.tracksLc[bn.toLowerCase()] = tr; }
          animRef.current.clips = a.clips;
          const names = Object.keys(a.clips).filter((n) => Object.keys(a.clips[n].tracksLc).some((b) => stats.rig.groups[b]));
          const order = [...names].sort((x, y) => (x === "idle" ? -1 : y === "idle" ? 1 : x === "walk" ? -1 : y === "walk" ? 1 : 0));
          setClipNames(order);
          Object.assign(animRef.current, { order, auto: true, idx: 0, name: order[0] || "", t: 0 });
          setNowPlaying(order[0] || "");
        }).catch(() => {});
        setInfo(stats);
        const box = new THREE.Box3().setFromObject(rootGroup);
        if (!box.isEmpty()) {
          const size = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(orbit.center);
          const maxDim = Math.max(size.x, size.y, size.z, 12);
          orbit.dist = maxDim * 1.9;
          orbit.home = { yaw: 0.55, pitch: 0.3, dist: orbit.dist };
          orbit.pitch = 0.3; orbit.yaw = 0.55;
          floor.position.y = box.min.y - 0.05;
          floor.scale.setScalar(Math.max(1, maxDim / 28));
          floor.visible = true;
          fxUnit = maxDim / 40;
          camera.far = Math.max(500, orbit.dist * 6);
          camera.updateProjectionMatrix();
        }
        updateCamera();
        apiRef.current.setTexture(apiRef.current.skinUrl);
        setStatus("ready");
      })
      .catch(() => { if (!disposed) setStatus("error"); });

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const onDown = (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; dom.setPointerCapture?.(e.pointerId); };
    const onMove = (e) => {
      if (!dragging) return;
      orbit.yaw -= (e.clientX - lastX) * 0.012;
      orbit.pitch = Math.max(0.08, Math.min(0.75, orbit.pitch + (e.clientY - lastY) * 0.006));
      lastX = e.clientX; lastY = e.clientY;
      updateCamera();
    };
    const onUp = (e) => { dragging = false; dom.releasePointerCapture?.(e.pointerId); };
    const onWheel = (e) => {
      e.preventDefault();
      orbit.dist = Math.max(8, Math.min(orbit.home.dist * 4, orbit.dist + e.deltaY * orbit.home.dist * 0.001));
      updateCamera();
    };
    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);
    dom.addEventListener("wheel", onWheel, { passive: false });

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.1, clock.getDelta());
      const an = animRef.current;
      const clip = an.name && an.clips ? an.clips[an.name] : null;
      if (clip && an.rig) {
        if (!reduce) an.t += dt;
        if (an.auto && an.order && an.order.length > 1) {
          const span = clip.loop ? Math.max(clip.length * 2, 4) : clip.length + 0.9;
          if (an.t >= span) {
            an.idx = (an.idx + 1) % an.order.length; an.t = 0; an.name = an.order[an.idx];
            setNowPlaying(an.name);
          }
        }
        const Tn = applyClip(an.rig, clip, an.t);
        rootGroup.updateMatrixWorld(true);
        if (!reduce && fxRef.current) fxStep(an.name, clip, Tn / Math.max(0.001, clip.length), dt);
        rootGroup.position.y = 0;
      } else {
        if (!reduce) rootGroup.position.y = Math.sin(performance.now() / 500) * 0.4;
      }
      if (!reduce) fxUpdate(dt);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      dom.removeEventListener("wheel", onWheel);
      rootGroup.traverse((o) => o.geometry?.dispose());
      parts.forEach((p) => p.mat.dispose()); texCache.forEach((t) => t.dispose());
      floor.geometry.dispose(); floorMat.map?.dispose(); floorMat.dispose(); edgeTex.dispose();
      material.map?.dispose();
      material.dispose();
      renderer.dispose();
      apiRef.current = {};
    };
  }, [modelPath, height, env]);

  // Skin swap: no scene rebuild, camera is kept.
  useEffect(() => {
    const url = customSkinUrl || skinPath || null;
    apiRef.current.skinUrl = url;
    if (status === "ready") apiRef.current.setTexture?.(url);
  }, [customSkinUrl, skinPath, status]);

  return (
    <div className="viewer-3d-wrap">
      <div className="viewer-3d-stage" style={{ position: "relative" }}>
        <div ref={mountRef} className="viewer-3d-canvas" data-env={env} style={{ height: `${height}px` }} role="img" aria-label={`Mô hình 3D ${title}`} />
        {status !== "ready" && (
          <div className="viewer-3d-state" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}>
            {status === "loading" ? "Đang tải mô hình…" : "Không tải được mô hình 3D."}
          </div>
        )}
      </div>
      {!compact && (
        <div className="viewer-3d-bar">
          <button type="button" className="vbtn" title="Đặt lại góc nhìn" aria-label="Đặt lại góc nhìn" onClick={() => apiRef.current.resetCamera?.()}>
            <img src="./assets/ui/map.png" alt="" />
          </button>
          {clipNames.length > 0 && (
            <div className="clip-picker" ref={menuRef}>
              <button type="button" className="vbtn clip-current" aria-haspopup="listbox" aria-expanded={menuOpen} aria-label="Chọn hoạt ảnh" onClick={() => setMenuOpen((v) => !v)}>
                <img src="./assets/ui/iron_sword.png" alt="" />
                <span>{clipName === "" ? "Tự động: " : ""}{nowPlaying ? clipLabel(nowPlaying) : "Tĩnh"}</span>
              </button>
              <AnimatePresence>
              {menuOpen && (
                <m.ul className="clip-menu" role="listbox" aria-label="Hoạt ảnh" initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1, transition: spring }} exit={{ opacity: 0, y: -4, transition: { duration: 0.1 } }}>
                  <li role="option" aria-selected={clipName === ""}>
                    <button type="button" className={clipName === "" ? "on" : ""} onClick={() => { setClipName(""); setMenuOpen(false); }}>Tự động (phát lần lượt)</button>
                  </li>
                  {clipNames.map((n) => (
                    <li key={n} role="option" aria-selected={clipName === n}>
                      <button type="button" className={clipName === n ? "on" : ""} onClick={() => { setClipName(n); setMenuOpen(false); }}>{clipLabel(n)}</button>
                    </li>
                  ))}
                </m.ul>
              )}
              </AnimatePresence>
            </div>
          )}
          <span className="viewer-note" aria-live="polite">{skinNote}</span>
        </div>
      )}
    </div>
  );
}
