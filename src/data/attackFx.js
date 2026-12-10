// Particle effects attached to boss attack animations. Times are fractions (0..1) of the clip length.
// Rule: { m: RegExp on clip key, fx: [{ p: particle id, bone, mode: burst|stream|ring, at | t:[from,to], n, rate, size, life, speed, up, add }] }
const burst = (p, bone, at, size = 20, extra = {}) => ({ p, bone, mode: "burst", at, n: 1, size, life: 0.6, add: true, ...extra });
const stream = (p, bone, t, rate = 12, size = 6, extra = {}) => ({ p, bone, mode: "stream", t, rate, size, life: 0.7, up: 3, add: true, ...extra });
const ring = (p, bone, at, size = 6, extra = {}) => ({ p, bone, mode: "ring", at, n: 14, size, life: 0.8, speed: 14, ...extra });
const CM = (n) => `cataclysm:${n}`, IS = (n) => `irons_spellbooks:${n}`, CS = (n) => `celestisynth:${n}`;

export const FX = {
  "cataclysm:ignis": [
    { m: /_soul/, fx: [stream(IS("soul_fire"), "blade", [0.2, 0.7], 14, 6), burst(CM("ignis_soul_explode"), "blade", 0.55, 26)] },
    { m: /^(?!.*_soul)(?=.*(swing|slash|combo|strike|upper|spin|counter|poked))/, fx: [stream(IS("fire"), "blade", [0.2, 0.7], 14, 6), burst(CM("ignis_explode"), "blade", 0.55, 26)] },
    { m: /smash|earth|shudder/, fx: [burst(CM("ignis_explode"), "right_fist", 0.5, 28), ring(CM("dust_blast"), "right_fist", 0.5, 8)] },
    { m: /magic|phase|ultimate/, fx: [stream(IS("embers"), "core", [0.1, 0.9], 18, 5, { up: 8 }), burst(CM("flare_explode"), "core", 0.6, 30)] },
  ],
  "cataclysm:netherite_monstrosity": [
    { m: /smash/, fx: [burst(CM("ignis_explode"), "righthand", 0.5, 28), ring(CM("dust_blast"), "righthand", 0.5, 8)] },
    { m: /fire|flare/, fx: [stream(CM("flame_jet"), "l_core", [0.3, 0.8], 10, 9, { up: 0 }), stream(CM("flame_jet"), "r_core", [0.3, 0.8], 10, 9, { up: 0 })] },
    { m: /overpower|shoulder/, fx: [burst(CM("dust_blast"), "upperbody", 0.5, 26)] },
    { m: /drain/, fx: [stream(CM("soul_lava"), "l_core", [0.1, 0.9], 8, 5, { up: 6 })] },
  ],
  "cataclysm:ender_guardian": [
    { m: /attack|swing|uppercut|rocketpunch|burst/, fx: [burst(IS("ender_slash"), "right_fist", 0.5, 22), burst(IS("ender_slash"), "left_fist", 0.5, 22)] },
    { m: /stomp|mass|air_strike/, fx: [ring(IS("shockwave"), "lowerbody", 0.55, 10, { n: 10, speed: 18 }), burst(CM("dust_blast"), "lowerbody", 0.55, 28)] },
    { m: /blackhole|hug/, fx: [stream(IS("portal_frame"), "upperbody", [0.1, 0.9], 6, 10, { up: 0 })] },
  ],
  "cataclysm:the_leviathan": [
    { m: /abyss|mine/, fx: [burst(CM("ignis_abyss_explode"), "Mouth", 0.55, 34), stream(IS("tinted_splash"), "Mouth", [0.3, 0.8], 10, 6, { up: 4 })] },
    { m: /tentacle|tail/, fx: [burst(CM("dust_blast"), "body", 0.5, 26)] },
    { m: /bite|grab|rush/, fx: [burst(IS("tinted_bubble_pop"), "Mouth", 0.5, 16, { n: 4 })] },
    { m: /dimension|phase/, fx: [stream(IS("portal_frame"), "body", [0.1, 0.9], 6, 14, { up: 0 })] },
  ],
  "cataclysm:scylla": [
    { m: /swing/, fx: [burst(CM("scylla_swing"), "r_arm", 0.5, 30)] },
    { m: /smash/, fx: [burst(CM("lightning_explode"), "r_arm", 0.55, 28), ring(CM("dust_blast"), "r_arm", 0.55, 8)] },
    { m: /anchor|spin/, fx: [stream(CM("lightning_zap"), "r_arm", [0.2, 0.8], 10, 12, { up: 0 })] },
  ],
  "cataclysm:the_harbinger": [
    { m: /laser/, fx: [stream(IS("spark"), "head", [0.3, 0.9], 20, 5, { up: 0 })] },
    { m: /missile/, fx: [burst(IS("trace"), "head", 0.4, 16, { n: 3 }), burst(CM("flare_explode"), "head", 0.45, 22)] },
    { m: /charge/, fx: [stream(IS("wisp"), "body", [0.1, 0.9], 12, 8, { up: 2 })] },
  ],
  "cataclysm:maledictus": [
    { m: /swing|smash/, fx: [stream(CM("phantom_wing_flame"), "right_front_arm", [0.2, 0.7], 10, 10, { up: 0 }), burst(CM("ignis_soul_explode"), "right_front_arm", 0.55, 24)] },
    { m: /shoot|mass/, fx: [burst(CM("phantom_emitter"), "head", 0.4, 22)] },
  ],
  "cataclysm:ancient_remnant": [
    { m: /stomp/, fx: [ring(CM("dust_blast"), "right_hand", 0.5, 9), burst(CM("desert_glyph"), "right_hand", 0.5, 26)] },
    { m: /sand|roar/, fx: [stream(CM("sandstorm"), "jaw", [0.2, 0.9], 8, 14, { up: 1 })] },
    { m: /bite|charge/, fx: [burst(CM("dust_blast"), "head", 0.5, 24)] },
  ],
  "cataclysm:amethyst_crab": [
    { m: /smash|bite/, fx: [burst(CM("amethyst_crash"), "upper_claw", 0.5, 24), burst(CM("amethyst_crash"), "upper_claw2", 0.5, 24)] },
  ],
  "cataclysm:the_prowler": [
    { m: /laser/, fx: [stream(IS("spark"), "eye_blow", [0.3, 0.9], 20, 5, { up: 0 })] },
    { m: /melee|strong|pierce|spin/, fx: [burst(IS("spark"), "blade", 0.5, 14, { n: 5 })] },
  ],
  "cataclysm:ignited_revenant": [
    { m: /ash/, fx: [stream(IS("emberous_ash"), "jaw", [0.3, 0.8], 16, 6, { up: 2 })] },
    { m: /bone/, fx: [stream(IS("soul_fire"), "body", [0.2, 0.9], 12, 6)] },
  ],
  "cataclysm:storm_serpent": [{ m: /./, fx: [stream(CM("lightning_zap"), "head", [0, 1], 6, 10, { up: 0 })] }],
  "celestisynth:veilguard": [
    { m: /attack|smash|rage/, fx: [burst(CS("pulsation"), "armright", 0.5, 20), burst(CS("pulsation"), "armleft", 0.5, 20)] },
  ],
  "irons_spellbooks:ice_spider": [{ m: /bite|fang|swipe|pounce/, fx: [stream(IS("snowflake"), "head", [0.3, 0.8], 10, 6)] }],
};
export const fxFor = (id) => FX[id] || null;
export const usedBy = (pid) => Object.entries(FX).filter(([, rules]) => rules.some((r) => r.fx.some((f) => f.p === pid))).map(([id]) => id);

export const PARTICLE_VI = {
  amethyst_crash: "Thạch anh vỡ", circle: "Vòng tròn", cursed_algiz: "Phù văn Algiz nguyền", cursed_flame: "Ngọn lửa nguyền", cursed_mark: "Dấu nguyền",
  desert_glyph: "Ký tự sa mạc", dust_blast: "Bụi nổ", flame_jet: "Luồng lửa", flare_explode: "Pháo sáng nổ", ignis_abyss_explode: "Nổ Vực thẳm",
  ignis_explode: "Nổ lửa Ignis", ignis_soul_explode: "Nổ hồn Ignis", lightning_explode: "Sét nổ", lightning_storm: "Bão sét", lightning_zap: "Tia sét",
  parry: "Gạt đòn", phantom_emitter: "Ảo ảnh phát ra", phantom_wing_flame: "Lửa cánh ảo ảnh", rain_cloud: "Mây mưa", rain_fog: "Sương mưa",
  ring_0: "Vòng sóng", roar: "Tiếng gầm", sandstorm: "Bão cát", scylla_swing: "Vệt chém Scylla", small_cursed_flame: "Lửa nguyền nhỏ",
  soul_lava: "Dung nham hồn", spark: "Tia lửa", trap_flame: "Lửa bẫy",
  acid: "Axit", acid_bubble: "Bọt axit", blastwave: "Sóng nổ", blood: "Máu", blood_ground: "Máu trên đất", cleanse: "Thanh tẩy", dragon_fire: "Lửa rồng",
  electricity: "Điện", emberous_ash: "Tro tàn", embers: "Tàn lửa", ender_slash: "Chém Ender", fiery_smoke: "Khói lửa", fire: "Lửa", firefly: "Đom đóm",
  flame_strike: "Đòn lửa", fog: "Sương mù", portal_frame: "Khung cổng", ring_smoke: "Vòng khói", shockwave: "Sóng xung kích", snowflake: "Bông tuyết",
  soul_fire: "Lửa hồn", soulfire_ray: "Tia lửa hồn", tinted_bubble_pop: "Bọt nước vỡ", tinted_splash: "Bắn nước", trace: "Vệt đuôi", trailed_shockwave: "Sóng xung kích có đuôi",
  trial_omen: "Điềm báo thử thách", wisp: "Ma trơi", zap: "Tia điện",
  breezebroken: "Gió vỡ", crescentia_firework_blue: "Pháo hoa xanh Crescentia", crescentia_firework_pink: "Pháo hoa hồng Crescentia", crescentia_firework_purple: "Pháo hoa tím Crescentia",
  keres_ash: "Tro Keres", keres_omen: "Điềm Keres", pulsation: "Xung nhịp", rainfall_beam: "Tia mưa sao", rainfall_beam_quasar: "Tia mưa sao Quasar",
  rainfall_energy: "Năng lượng mưa sao", rainfall_energy_small: "Năng lượng mưa sao nhỏ", solaris_flame: "Lửa Solaris", water_drop: "Giọt nước",
};
