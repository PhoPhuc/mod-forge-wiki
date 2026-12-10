// Bậc (tier) của các mod trong pack. Mọi thứ tự bậc lấy từ công thức hoặc dữ liệu của chính mod.
// Mỗi bậc: { label, note, items: [id vật phẩm] }. Các bậc xếp từ thấp tới cao.

export const LADDERS = [
  {
    id: "rarity", mod: "apotheosis", title: "Độ hiếm trang bị Apotheosis",
    note: "Quyết định số chỉ số, hiệu ứng và ô khảm. Mỗi độ hiếm có Nguyên liệu độ hiếm riêng, lấy từ Bàn tháo rã và dùng ở Bàn rèn lại, Bàn mài ngọc.",
    steps: [
      { label: "Thường", note: "1 chỉ số", items: ["apotheosis:common_material"] },
      { label: "Ít gặp", note: "2 chỉ số, có thể 1 ô khảm", items: ["apotheosis:uncommon_material"] },
      { label: "Hiếm", note: "3 chỉ số + 1 hiệu ứng", items: ["apotheosis:rare_material"] },
      { label: "Sử thi", note: "tối đa 2 ô khảm", items: ["apotheosis:epic_material"] },
      { label: "Thần thoại", note: "4 chỉ số + 2 hiệu ứng, 3 ô khảm", items: ["apotheosis:mythic_material"] },
      { label: "Cổ đại", note: "bậc ngọc cao nhất", items: ["apotheosis:ancient_material"] },
    ],
  },
  {
    id: "gempurity", mod: "apotheosis", title: "Độ tinh khiết của ngọc khảm",
    note: "Cùng một loại ngọc, bậc càng cao thì chỉ số càng lớn. Nâng cấp ở Bàn mài ngọc bằng 2 ngọc cùng bậc, Bụi ngọc và Nguyên liệu độ hiếm.",
    steps: [
      { label: "Nứt vỡ", note: "Thường", items: ["apotheosis:gem_dust"] },
      { label: "Sứt mẻ", note: "Ít gặp", items: [] },
      { label: "Có tì vết", note: "Hiếm", items: [] },
      { label: "Sử thi", note: "không tiền tố", items: ["apotheosis:gem_cutting_table"] },
      { label: "Không tì vết", note: "Thần thoại", items: [] },
      { label: "Hoàn hảo", note: "Cổ đại, cao nhất", items: [] },
    ],
  },
  {
    id: "shelf", mod: "apotheosis", title: "Cấp phù phép theo loại kệ sách",
    note: "Cấp phù phép tối đa tăng dần theo kệ bạn đặt quanh bàn phù phép.",
    steps: [
      { label: "Cấp 30", note: "15 giá sách thường", items: [] },
      { label: "Cấp 45", note: "Kệ Địa ngục hoặc Kệ Biển cả", items: ["apotheosis:hellshelf", "apotheosis:seashelf"] },
      { label: "Cấp 70", note: "Kệ Sâu", items: ["apotheosis:deepshelf"] },
      { label: "Cấp 75", note: "Kệ Sâu Vang âm", items: ["apotheosis:echoing_deepshelf"] },
      { label: "Cấp 80", note: "Kệ Sculk, sau khi hạ Warden", items: ["apotheosis:echoing_sculkshelf"] },
      { label: "Cấp 90", note: "Kệ End, dùng Hơi thở Rồng", items: ["apotheosis:endshelf"] },
      { label: "Cấp 100", note: "Kệ End Long tộc, cần Đầu Rồng", items: ["apotheosis:draconic_endshelf"] },
    ],
  },
  {
    id: "swords", mod: "simplyswords", title: "Vũ khí Simply Swords theo vật liệu",
    note: "13 dòng vũ khí cùng đi qua chuỗi này: bốn bậc vật liệu thường rồi rèn lên Cổ ngữ bằng Phiến đá Cổ ngữ + Kim cương. Vũ khí Độc nhất nằm ngoài chuỗi, tìm trong rương hầm ngục.",
    steps: [
      { label: "Sắt", note: "khởi đầu", items: ["simplyswords:iron_katana"] },
      { label: "Vàng", note: "", items: ["simplyswords:gold_katana"] },
      { label: "Kim cương", note: "", items: ["simplyswords:diamond_katana"] },
      { label: "Netherite", note: "nâng từ Kim cương", items: ["simplyswords:netherite_katana"] },
      { label: "Cổ ngữ", note: "Netherite + Kim cương + Phiến đá", items: ["simplyswords:runic_katana", "simplyswords:runic_tablet"] },
      { label: "Độc nhất", note: "rương hầm ngục, thức tỉnh ở Lò rèn Cổ ngữ", items: ["simplyswords:runic_forge", "simplyswords:livyatan", "simplyswords:mjolnir"] },
    ],
  },
  {
    id: "celestial", mod: "celestisynth", title: "Thỏi Netherite của Celestisynth",
    note: "Lõi Thiên thể mở ra hai bậc thỏi. Sáu Thần khí dùng Thỏi Siêu thể; hai Thần khí cuối cùng đòi Thỏi Thiên thể.",
    steps: [
      { label: "Lõi Thiên thể", note: "4 Mảnh thạch anh tím + Sao Nether, Trái tim Biển hoặc Pha lê End", items: ["celestisynth:celestial_core"] },
      { label: "Thỏi Siêu thể", note: "bàn rèn: Netherite + Nước mắt Ghast", items: ["celestisynth:supernal_netherite_ingot"] },
      { label: "Thỏi Thiên thể", note: "nung Thỏi Siêu thể", items: ["celestisynth:celestial_netherite_ingot", "celestisynth:starlit_factory"] },
    ],
  },
  {
    id: "fusion", mod: "cataclysm", title: "Chuỗi dung hợp vũ khí Cataclysm",
    note: "Vũ khí đã có dung hợp với vật liệu hiếm để lên bậc cao hơn ở Đe Dung hợp Cơ khí.",
    steps: [
      { label: "Vũ khí nền", note: "rơi từ Boss hoặc chế tạo", items: ["cataclysm:infernal_forge", "cataclysm:the_annihilator", "cataclysm:cursed_bow", "cataclysm:gauntlet_of_guard"] },
      { label: "Vật liệu dung hợp", note: "Astrape, Lõi Hư không, Thỏi Ignitium, Bão cát trong Chai", items: ["cataclysm:astrape", "cataclysm:void_core", "cataclysm:ignitium_ingot", "cataclysm:sandstorm_in_a_bottle"] },
      { label: "Vũ khí dung hợp", note: "bậc cao nhất của mod", items: ["cataclysm:brontes", "cataclysm:void_forge", "cataclysm:the_immolator", "cataclysm:wrath_of_the_desert", "cataclysm:gauntlet_of_bulwark", "cataclysm:gauntlet_of_maelstrom"] },
    ],
  },
  {
    id: "ink", mod: "irons_spellbooks", title: "Mực của Iron's Spells",
    note: "Vạc Giả kim thêm kim loại vào mực bậc dưới để ra mực bậc trên (250 mB mỗi lần).",
    steps: [
      { label: "Thường", note: "", items: ["irons_spellbooks:common_ink"] },
      { label: "Ít gặp", note: "+ Thỏi đồng", items: ["irons_spellbooks:uncommon_ink"] },
      { label: "Hiếm", note: "+ Thỏi sắt", items: ["irons_spellbooks:rare_ink"] },
      { label: "Sử thi", note: "+ Thỏi vàng", items: ["irons_spellbooks:epic_ink"] },
      { label: "Huyền thoại", note: "+ Thạch anh tím", items: ["irons_spellbooks:legendary_ink"] },
    ],
  },
  {
    id: "backpack", mod: "travelersbackpack", title: "Bậc ba lô Du hành",
    note: "Nâng bậc bằng Mẫu nâng cấp; bậc cao hơn có nhiều ô chứa hơn.",
    steps: [
      { label: "Tiêu chuẩn", note: "", items: ["travelersbackpack:standard"] },
      { label: "Sắt", note: "", items: ["travelersbackpack:iron_tier_upgrade"] },
      { label: "Vàng", note: "", items: ["travelersbackpack:gold_tier_upgrade"] },
      { label: "Kim cương", note: "", items: ["travelersbackpack:diamond_tier_upgrade"] },
      { label: "Netherite", note: "", items: ["travelersbackpack:netherite_tier_upgrade"] },
    ],
  },
  {
    id: "skills", mod: "skilltree", title: "Tiến trình cây kỹ năng",
    note: "Điểm kỹ năng đổi bằng kinh nghiệm, đắt dần theo số điểm đã có.",
    steps: [
      { label: "Điểm 1", note: "15 XP", items: [] },
      { label: "Điểm giữa", note: "chi phí nội suy tăng dần", items: ["skilltree:wisdom_scroll"] },
      { label: "Điểm 100", note: "1400 XP, tối đa mặc định", items: ["skilltree:amnesia_scroll"] },
    ],
  },
];

// Tier theo giai đoạn game cho vũ khí. S là cuối game. Đây là giai đoạn đạt được, không phải số sát thương.
export const WEAPON_STAGES = [
  { tier: "S", label: "Cuối game", note: "Thỏi Thiên thể, dung hợp Boss", items: ["celestisynth:rainfall_serenity", "celestisynth:keres", "cataclysm:brontes", "cataclysm:void_forge", "cataclysm:the_immolator", "cataclysm:wrath_of_the_desert"] },
  { tier: "A", label: "Hậu kỳ", note: "Thần khí Siêu thể, vũ khí Cổ ngữ", items: ["celestisynth:solaris", "celestisynth:crescentia", "celestisynth:breezebreaker", "celestisynth:poltergeist", "celestisynth:aquaflora", "celestisynth:frostbound", "simplyswords:runic_katana", "simplyswords:runic_claymore", "simplyswords:runic_greataxe"] },
  { tier: "B", label: "Trung kỳ", note: "Netherite và vũ khí Boss Cataclysm", items: ["simplyswords:netherite_katana", "simplyswords:netherite_claymore", "cataclysm:the_incinerator", "cataclysm:zweiender", "cataclysm:ceraunus", "cataclysm:astrape", "cataclysm:tidal_claws"] },
  { tier: "C", label: "Sơ kỳ", note: "Sắt, Vàng, Kim cương", items: ["simplyswords:iron_katana", "simplyswords:gold_katana", "simplyswords:diamond_katana", "simplyswords:diamond_claymore", "cataclysm:black_steel_sword"] },
];
