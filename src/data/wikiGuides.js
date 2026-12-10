export const PROGRESSION_STAGES = [
  {
    stage: "Giai đoạn 1: Khởi đầu & Sinh tồn",
    gear: "Giáp Sắt / Kim cương, vũ khí Simply Swords cơ bản, Ba lô Du hành",
    goals: [
      "Mở Sách Nhiệm Vụ (FTB Quests) ở góc trên trái túi đồ để nhận hướng dẫn và phần thưởng khởi đầu.",
      "Chế tạo Ba lô Du hành (Traveler's Backpack) và đặt Trụ dịch chuyển (Waystone) tại căn cứ.",
      "Khám phá công trình nhỏ của Dungeons and Taverns để tích lũy tài nguyên và điểm Kỹ năng (Passive Skill Tree).",
    ],
    quickLinks: [
      { label: "Xem Ba lô & Kỹ năng", to: "mechanics" },
      { label: "Sách FTB Quests", to: "mod/ftbquests" },
    ],
  },
  {
    stage: "Giai đoạn 2: Ma pháp & Hầm ngục Trung cấp",
    gear: "Trang bị Phụ tố Ít gặp/Hiếm (Apotheosis), Sách Phép Bọc Sắt/Cổ thư, Vũ khí Better Combat",
    goals: [
      "Ghép 1 Sách + 1 Thỏi vàng lấy Biên niên sử Bóng tối; nâng cấp Bàn Phù phép theo Eterna / Quanta / Arcana.",
      "Thu thập Mực phép, Cuộn giấy phép và lập đủ 4 trạm Iron's Spells (Vạc Giả kim -> Lò rèn Cuộn phép -> Bàn Khắc phép -> Đe Huyền bí).",
      "Chinh phục hầm ngục When Dungeons Arise và mở rương Lootr riêng cho từng thành viên.",
    ],
    quickLinks: [
      { label: "Trạm chế tạo & Phù phép", to: "mechanics" },
      { label: "Sách Patchouli", to: "patchouli" },
    ],
  },
  {
    stage: "Giai đoạn 3: Thần khí & Cường hóa Tối đa",
    gear: "Đồ Sử thi/Thần thoại (Mythic) khảm 3-4 Ngọc, Thần khí Celestisynth, Vũ khí Độc nhất Simply Swords",
    goals: [
      "Dùng Bàn Tháo Rã -> Bàn Rèn Lại -> Bàn Cường Hóa -> Bàn Mài Ngọc của Apotheosis để ép phụ tố Hút máu, Xuyên giáp, Tỉ lệ chí mạng.",
      "Chế tạo Xưởng Tinh quang (Starlit Factory) để rèn 8 Thần khí Celestisynth và làm chủ 5 tổ hợp phím kỹ năng phụ.",
      "Dùng La bàn Lạc lối tìm Vua Tử Linh và Bản Đồ Thành Cổ + Kẻ Triệu Hồn Tro Tàn để hạ Tàn hưởng của Tyros.",
    ],
    quickLinks: [
      { label: "Kỹ năng phụ Vũ khí", to: "mechanics" },
      { label: "Bách khoa Boss", to: "bosses" },
    ],
  },
  {
    stage: "Giai đoạn 4: Đỉnh cao — 8 Đại Boss Cataclysm",
    gear: "Full Mythic Apotheosis + Giáp Ignitium/Cursium + Thần khí Hán-Việt",
    goals: [
      "Chế tạo đủ 8 Con mắt định vị (Flame, Mech, Monstrous, Void, Abyss, Desert, Cursed, Storm Eye) và thực hiện đúng nghi thức kích hoạt từng Boss.",
      "Lưu ý cơ chế Damage Cap (20-22 HP/đòn) và chống bắn xa: luôn giữ cự ly áp sát, duy trì Hút máu và dùng Combat Roll né đòn % máu tối đa.",
    ],
    quickLinks: [
      { label: "Bảng Kích hoạt Boss", to: "mechanics" },
      { label: "Mô hình 3D Boss", to: "bosses" },
    ],
  },
];

export const CRAFTING_STATIONS = [
  {
    mod: "Apotheosis",
    modid: "apotheosis",
    title: "Chuỗi 5 Trạm Cường Hóa & Phù Phép",
    steps: [
      { station: "Bàn Phù Phép (Enchanting Table)", role: "Tăng Eterna (tối đa 50) để mở cấp phù phép cao; cân bằng Quanta, Arcana và Hiệu chỉnh (Rectification) bằng Kệ sách Địa ngục / Biển / End." },
      { station: "Bàn Tháo Rã (Salvaging Table)", role: "Nghiền trang bị phụ tố dư thừa thành Nguyên liệu Hiếm/Sử thi/Thần thoại và Bụi Ngọc (Gem Dust)." },
      { station: "Bàn Rèn Lại (Reforging Table)", role: "Dùng Nguyên liệu Thần thoại + Bụi Ngọc + Kinh nghiệm để ép lại toàn bộ dòng phụ tố lên bậc cao nhất." },
      { station: "Bàn Cường Hóa (Augmenting Table)", role: "Tiêu tốn Ấn ký (Sigil) để khóa và nâng cấp chỉ số từng dòng phụ tố riêng lẻ." },
      { station: "Bàn Mài Ngọc (Gem Cutting Table)", role: "Gộp 2 Ngọc cùng bậc + Bụi Ngọc để nâng từ Nứt -> Hoàn hảo (Flawless/Perfect)." },
    ],
  },
  {
    mod: "Iron's Spells 'n Spellbooks",
    modid: "irons_spellbooks",
    title: "Chuỗi 4 Trạm Ma Pháp",
    steps: [
      { station: "Vạc Giả kim (Alchemist Cauldron)", role: "Nấu Mực phép (Thường -> Hiếm -> Huyền thoại) từ bình thủy tinh, tinh chất và vật phẩm đặc biệt (đặt lửa trại bên dưới nếu dùng Vạc thường)." },
      { station: "Lò rèn Cuộn giấy phép (Scroll Forge)", role: "Kết hợp Mực phép + Giấy + Nguyên tố (Lửa, Băng, Sét, Thánh...) để đúc Cuộn giấy phép mới." },
      { station: "Bàn Khắc phép (Inscription Table)", role: "Chép phép từ Cuộn giấy phép vào các ô trống của Sách Phép (Spell Book)." },
      { station: "Đe Huyền bí (Arcane Anvil)", role: "Nâng cấp bậc phép bằng cách gộp 2 cuộn cùng loại, truyền phép (Imbue) thẳng lên vũ khí/giáp và gắn Quả cầu Nâng cấp." },
    ],
  },
  {
    mod: "Celestisynth",
    modid: "celestisynth",
    title: "Xưởng Tinh quang (Starlit Factory)",
    steps: [
      { station: "Lõi Thiên thể (Celestial Core)", role: "Đào hoặc tìm nguyên liệu tinh tú, nung thành Lõi Thiên thể nung đỏ làm nhiên liệu." },
      { station: "Xưởng Tinh quang (Starlit Factory)", role: "Rèn toàn bộ 8 Thần khí Thiên thể (Nhật Dương, Phá Phong, Tĩnh Vũ, Tử Thần Lệ Nhận...)." },
    ],
  },
  {
    mod: "L_Ender's Cataclysm",
    modid: "cataclysm",
    title: "Bàn thờ Ban phước & Nâng cấp Giáp Endgame",
    steps: [
      { station: "Bàn thờ Thạch anh tím (Altar of Amethyst)", role: "Ban phước cho Thịt Cua Thạch anh tím (bắt buộc để chế Vật tế Vực thẳm gọi Leviathan) và công cụ thạch anh tím." },
      { station: "Bàn Rèn (Smithing Table) + Khuôn Ignitium / Cursium", role: "Nâng cấp trực tiếp Giáp Netherite lên Giáp Ignitium (kháng dung nham, gắn Elytra) hoặc Giáp Cursium (hồi sinh 1 lần khi chết)." },
      { station: "Lò Rèn Hợp Nhất / Mechanical Fusion Anvil", role: "Chế tạo và hợp nhất các vũ khí cơ khí/boss hạng nặng." },
    ],
  },
  {
    mod: "Simply Swords",
    modid: "simplyswords",
    title: "Lò rèn Cổ ngữ (Runic Forge)",
    steps: [
      { station: "Phiến đá Cổ ngữ (Runic Tablet)", role: "Dùng để chế tạo, gieo lại (reroll) vũ khí Cổ ngữ, sửa chữa hoặc nâng cấp Vũ khí Độc nhất." },
      { station: "Lò rèn Cổ ngữ (Runic Forge)", role: "Thức tỉnh Vũ khí Độc nhất bằng kinh nghiệm chiến đấu và khảm Ngọc Cổ ngữ (Gem Powers)." },
    ],
  },
];

export const MASTER_KEYBINDS = [
  {
    group: "Chiến đấu & Né đòn (Better Combat / Combat Roll)",
    items: [
      { key: "Chuột trái (giữ)", action: "Đánh chuỗi combo liên hoàn theo đúng tầm đánh thực tế của từng loại vũ khí." },
      { key: "Feint (mặc định R / tùy chỉnh)", action: "Nhử đòn — hủy giữa chừng đòn đánh đang vung để lừa hoặc kịp đỡ khiên." },
      { key: "Combat Roll (mặc định R)", action: "Lộn né theo hướng di chuyển kèm khung bất tử (i-frame) để né đòn % máu của Boss." },
    ],
  },
  {
    group: "Kỹ năng phụ Celestisynth (5 tổ hợp điều khiển)",
    items: [
      { key: "Nhấp Chuột phải", action: "Kích hoạt Kỹ năng 1 của hầu hết Thần khí Thiên thể (ví dụ: Cuồng Phong Bạo, Hỏa xoáy)." },
      { key: "Giữ Chuột phải (>=0,5s hoặc 10s)", action: "Triệu hồi Bom Mặt trời (Solaris), Song Phong Cuồng Bạo (Breezebreaker), Hiện thân Tàn sát (Keres)." },
      { key: "Giữ SHIFT + Chuột phải", action: "Kích hoạt Kỹ năng tối thượng/diện rộng (Mắt Rồng, Thảm họa Băng giá, Mưa Quasar)." },
      { key: "Chạy nước rút + Chuột phải", action: "Kích hoạt Tiếng gầm của Gió trên Phá Phong Thần Đao (Breezebreaker)." },
      { key: "Trên không + Chuột phải", action: "Kích hoạt Bánh xe Tử thần của Zephyr trên Phá Phong Thần Đao." },
    ],
  },
  {
    group: "Vũ khí & Giáp Cataclysm",
    items: [
      { key: "Phím kỹ năng Giáp (Keybind Armor)", action: "Kích hoạt Ánh nhìn Nhiệt (Mũ Ignitium), Tầm nhìn Ma quái (Mũ Cursium), Bước lùi (Giày Cursium), Bắn Thạch anh tím (Giáp Vai)." },
      { key: "Cầm 2 tay + Giữ Chuột phải (2s)", action: "Nạp lực cho Kẻ Hủy Diệt (Annihilator) và Kẻ Thiêu Rụi (Immolator)." },
      { key: "Cúi (SHIFT) + Chuột phải", action: "Lao húc Thành Lũy Ngọn Lửa, phóng Kích Bóng ma xoắn ốc (Soul Render), bắn Lựu pháo Wither, gọi Sóng (Ceraunus)." },
    ],
  },
  {
    group: "Ma pháp, Cây Kỹ năng & Tiện ích",
    items: [
      { key: "Kỹ năng Cây Kỹ năng (Skill Tree)", action: "Phím O (mặc định) mở bảng Cây Kỹ năng Bị động; điểm lấy từ đổi kinh nghiệm, cuộn Trí tuệ, hoặc sát thương gây ra (Skill Tree MKP)." },
      { key: "Niệm phép (Iron's Spells)", action: "Mở vòng chọn phép, giữ phím niệm phép để tung chiêu từ Sách Phép đang đeo." },
      { key: "Ba lô Du hành (Traveler's Backpack)", action: "Mở nhanh ba lô trên lưng, bật/tắt kỹ năng đặc biệt của ba lô mob và đổi nhanh công cụ." },
      { key: "Simply Tooltips", action: "Nhấn giữ SHIFT / ALT / CTRL khi rê chuột vào vật phẩm để xem chi tiết thuộc tính và chuyển tab." },
    ],
  },
];

export const MOD_ARTICLES = {
  apotheosis: {
    overview: "Apotheosis mở rộng toàn diện 4 trụ cột của Minecraft: Phù phép vượt cấp (Eterna, Quanta, Arcana), Phụ tố & Ngọc khảm (Adventure), Lồng triệu hồi tùy biến (Spawner) và Thuốc/Bùa thuốc (Potion).",
    gettingStarted: [
      "Ghép 1 Sách + 1 Thỏi vàng để nhận Biên niên sử Bóng tối (đã Việt hóa 133 trang trong mục Sách Patchouli).",
      "Xây Bàn Phù phép với Kệ sách Sồi -> Kệ sách Địa ngục/Biển -> Kệ sách End để đẩy Eterna lên 50.",
    ],
    mechanics: [
      { title: "Bàn Phù phép (Eterna / Quanta / Arcana)", detail: "Eterna (tối đa 50) quyết định cấp phù phép; Quanta (0-100%) biến thiên sức mạnh; Arcana (0-100%) tăng số phù phép hiếm; Hiệu chỉnh (Rectification) triệt tiêu Quanta xấu." },
      { title: "Vòng lặp Phụ tố & Ngọc khảm", detail: "Dùng Bàn Tháo Rã tách đồ lấy Nguyên liệu + Bụi Ngọc -> Bàn Rèn Lại ép đồ Thần thoại -> Bàn Cường Hóa khóa nâng cấp từng dòng -> Bàn Mài Ngọc nâng ngọc lên Hoàn hảo." },
      { title: "Lồng Triệu Hồi (Spawner) & Bùa Thuốc", detail: "Dùng Cuốc Mềm Mại (Silk Touch) đào lồng mang về; dùng 13 vật phẩm (Đồng hồ, Đường, Trứng Rồng, Sao Nether...) tùy biến chỉ số và Thạch anh Nether ở tay phụ để đảo ngược." },
    ],
    keybinds: [
      { key: "Tay phụ: Thạch anh Nether + Chuột phải", action: "Đảo ngược hiệu ứng của bất kỳ vật phẩm tùy biến Lồng Triệu Hồi nào." },
      { key: "Chuột phải Bùa Thuốc (Potion Charm)", action: "Bật/tắt hiệu ứng thuốc vĩnh viễn khi mang trong túi hoặc ô Curios." },
    ],
    synergies: [
      "Kết hợp phụ tố Giảm hồi chiêu & Mana tối đa với Iron's Spells.",
      "Kết hợp phụ tố Hút máu & Sát thương % HP với Damage Cap của Boss Cataclysm.",
    ],
    tips: "Có thể phù phép Bất Hoại (Unbreakable) cho Bùa Thuốc bằng cấp Infusion cao tại Bàn Phù phép để dùng thuốc vĩnh viễn không hao độ bền.",
  },
  attributeslib: {
    overview: "Apothic Attributes (AttributesLib) bổ sung hàng loạt chỉ số RPG chuyên sâu và gỡ bỏ các giới hạn thô của Minecraft gốc.",
    gettingStarted: ["Mở túi đồ và nhấn biểu tượng thanh kiếm/giáp ở cạnh khung nhân vật để xem toàn bộ bảng chỉ số chi tiết."],
    mechanics: [
      { title: "Chỉ số Tấn công", detail: "Tỉ lệ chí mạng, Sát thương chí mạng, Hút máu (Life Steal), Chuyển hóa sát thương (Overheal), Xuyên giáp (Armor Pierce) và Phá giáp (Armor Shred)." },
      { title: "Chỉ số Phòng thủ & Tiện ích", detail: "Né tránh (Dodge), Tốc độ đào, Tầm với khối, Tầm đánh và Sát thương hiện tại theo % máu." },
    ],
    keybinds: [{ key: "Nút bảng Chỉ số trong Túi đồ", action: "Xem bảng tổng hợp toàn bộ chỉ số RPG hiện tại của nhân vật." }],
    synergies: ["Hiển thị chính xác mọi chỉ số cộng thêm từ Apotheosis, Passive Skill Tree và Simply Swords."],
    tips: "Hút máu (Life Steal) và Xuyên giáp là hai chỉ số giá trị nhất khi đánh Boss có giáp dày và Damage Cap.",
  },
  cataclysm: {
    overview: "L_Ender's Cataclysm bổ sung 8 Đại Boss cùng hàng loạt hầm ngục, bàn thờ nghi thức và kho thần khí Hán-Việt tối thượng.",
    gettingStarted: [
      "Chế tạo các Con mắt định vị (Flame, Mech, Monstrous, Void, Abyss, Desert, Cursed, Storm Eye) từ Mắt Ender.",
      "Chuẩn bị sẵn thuốc Kháng Lửa, Thở Dưới Nước và Ngọc Ender trước khi vào từng đấu trường.",
    ],
    mechanics: [
      { title: "Damage Cap & Chống bắn xa", detail: "Mọi Đại Boss giới hạn sát thương nhận vào mỗi đòn ở mức 20-22 HP và miễn nhiễm nếu bạn đứng ngoài bán kính 10-38 block." },
      { title: "Nghi thức Kích hoạt & Bộ Hồi sinh Trùm", detail: "Mỗi Boss có cách đánh thức riêng (Tro Cháy, Sao Nether, Vật tế Vực thẳm, Vòng cổ Sa mạc, Bia mộ Nguyền rủa). Dùng Bộ Hồi sinh Trùm để tái đấu trên server." },
      { title: "Bàn thờ Thạch anh tím & Giáp Endgame", detail: "Dùng Bàn thờ Thạch anh tím để ban phước Thịt Cua; nâng cấp Giáp Netherite lên Ignitium hoặc Cursium tại Bàn Rèn." },
    ],
    keybinds: [
      { key: "Phím kỹ năng Giáp", action: "Kích hoạt Ánh nhìn Nhiệt (Ignitium), Tầm nhìn Ma quái / Bước lùi (Cursium), Bắn Thạch anh tím." },
      { key: "Cúi (SHIFT) + Chuột phải", action: "Tung kỹ năng phụ của Thành Lũy Ngọn Lửa, Kích Xé Linh Hồn, Khô Héo Trọng Pháo, Ceraunus." },
    ],
    synergies: ["Tốc độ đánh cao + Hút máu từ Apotheosis khắc chế hoàn hảo Damage Cap 20-22 HP/đòn."],
    tips: "Xem tab 'Kích hoạt Boss' trong mục Cơ chế & Kỹ năng để biết chính xác từng bước triệu hồi cả 8 Đại Boss.",
  },
  celestisynth: {
    overview: "Celestisynth giới thiệu 8 Thần khí Thiên thể với hiệu ứng chém diện rộng mãn nhãn, nhiều nội tại và tới 5 kỹ năng chủ động trên cùng một vũ khí.",
    gettingStarted: [
      "Tìm Bia đá Huyết ở Pháo đài Nether, thu thập Lõi Thiên thể và chế tạo Xưởng Tinh quang (Starlit Factory).",
    ],
    mechanics: [
      { title: "Hệ thống 5 điều kiện kích hoạt", detail: "Mỗi Thần khí phân biệt rõ: Chuột phải, Giữ Chuột phải, SHIFT + Chuột phải, Chạy nước rút + Chuột phải và Trên không + Chuột phải." },
      { title: "Nội tại có đánh đổi", detail: "Ví dụ Phá Phong Thần Đao cho nhảy siêu cao và miễn sát thương rơi nhưng khiến bạn nhận 2,3x sát thương từ nguồn khác." },
    ],
    keybinds: [
      { key: "Chuột phải / Giữ / SHIFT / Chạy / Trên không", action: "Kích hoạt chuỗi 2-5 kỹ năng riêng của từng Thần khí." },
    ],
    synergies: ["Tĩnh Vũ Thần Cung nhận được phù phép nỏ như Đa Tiễn (Multishot), Xuyên Thấu (Piercing) và Nạp Nhanh (Quick Charge)."],
    tips: "Cẩn thận khi dùng Tử Thần Lệ Nhận (Keres) gần căn cứ và chú ý lượng máu hiến tế 1,5 HP mỗi vài giây.",
  },
  irons_spellbooks: {
    overview: "Iron's Spells 'n Spellbooks mang đến hệ thống 9 trường phái ma pháp với Sách Phép, Cuộn giấy phép, Phù văn, Trượng và 2 Đại Boss (Vua Tử Linh & Tàn hưởng của Tyros).",
    gettingStarted: [
      "Chế tạo Vạc Giả kim nấu Mực phép, Lò rèn Cuộn phép để tạo phép, Bàn Khắc phép để gắn vào Sách Phép.",
      "Dùng La bàn Lạc lối tìm Hầm mộ Cổ (Vua Tử Linh) và Bản Đồ Thành Cổ + Kẻ Triệu Hồn Tro Tàn gọi Tyros.",
    ],
    mechanics: [
      { title: "Truyền phép (Imbue) & Nâng cấp tại Đe Huyền bí", detail: "Gộp 2 cuộn phép cùng loại để lên cấp, gắn Quả cầu Nâng cấp lên Sách/Áo giáp và truyền phép thẳng vào kiếm." },
      { title: "Hai Boss Phép thuật", detail: "Vua Tử Linh (Catacombs, tái sinh bằng Phylactery) và Tàn hưởng của Tyros (Citadel Nether, có cơ chế Stance Break & bản Ominous)." },
    ],
    keybinds: [
      { key: "Phím Mở vòng Phép / Niệm phép", action: "Chọn nhanh phép trong Sách Phép và giữ để thi triển." },
    ],
    synergies: ["Kết hợp cực mạnh với phụ tố Giảm hồi chiêu (Apotheosis) và nhánh Pháp sư (Passive Skill Tree)."],
    tips: "Dùng phép Phản phép (Counterspell) để ngắt nhịp niệm phép của Vua Tử Linh và Đại Triệu Hồn Sư.",
  },
  simplyswords: {
    overview: "Simply Swords thêm 15+ dòng vũ khí cận chiến cân bằng theo Better Combat cùng hơn 30 Vũ khí Độc nhất và hệ thống Cổ ngữ (Runic).",
    gettingStarted: ["Tìm Vũ khí Độc nhất trong rương hầm ngục/Lootr hoặc chế tạo Phiến đá Cổ ngữ (Runic Tablet) + Lò rèn Cổ ngữ."],
    mechanics: [
      { title: "Hiệu ứng Độc nhất (Unique Effect)", detail: "Mỗi vũ khí Độc nhất có nội tại riêng hiển thị nhãn ĐỘC NHẤT qua Simply Tooltips (hút máu, bùng nổ lửa, sấm sét, đóng băng...)." },
      { title: "Lò rèn Cổ ngữ & Thức tỉnh", detail: "Dùng Lò rèn Cổ ngữ để khảm Ngọc Sức mạnh Cổ ngữ (Runic Gem Powers) và tích lũy kinh nghiệm Thức tỉnh." },
    ],
    keybinds: [{ key: "Chuột trái / Chuột phải (tùy vũ khí)", action: "Đánh combo Better Combat hoặc kích hoạt hiệu ứng Cổ ngữ đặc biệt." }],
    synergies: ["Tương thích hoàn hảo với hoạt ảnh 2 tay của Better Combat và phụ tố Apotheosis."],
    tips: "Giữ Phiến đá Cổ ngữ để reroll lại dòng sức mạnh Cổ ngữ nếu chưa ưng ý.",
  },
  bettercombat: {
    overview: "Better Combat đại tu hoàn toàn cảm giác chém cận chiến: chuỗi combo nhiều đòn, chém quét nhiều mục tiêu và tầm đánh khớp hình dáng vũ khí.",
    gettingStarted: ["Cầm bất kỳ vũ khí Simply Swords, Celestisynth hay Cataclysm nào và giữ chuột trái để đánh liên hoàn."],
    mechanics: [
      { title: "Nhử đòn (Feint) & Khóa đào khối", detail: "Có thể hủy đòn đánh đang vung bằng phím Feint; khi cầm vũ khí chiến đấu sẽ không lỡ tay đào vỡ khối." },
    ],
    keybinds: [{ key: "Feint", action: "Hủy đòn đánh đang vung để phòng thủ hoặc lộn né kịp thời." }],
    synergies: ["Phối hợp trực tiếp với Combat Roll và tầm đánh (Attack Range) của AttributesLib."],
    tips: "Tốc độ đánh càng cao thì chuỗi combo ra đòn càng nhanh, rất lợi khi gặp Damage Cap.",
  },
  combatroll: {
    overview: "Combat Roll bổ sung động tác lộn né chiến thuật giúp thoát khỏi các đòn diện rộng chí mạng của Boss.",
    gettingStarted: ["Nhấn phím lộn né (mặc định R) kèm phím di chuyển W/A/S/D để lăn theo hướng mong muốn."],
    mechanics: [
      { title: "Khung bất tử (i-frame) & Phù phép", detail: "Trong khoảnh khắc lộn né, nhân vật tránh được đòn đánh; có thể phù phép Acrobat, Multi-Roll, Longfooted lên giày." },
    ],
    keybinds: [{ key: "Phím Roll (mặc định R)", action: "Lộn né ngay lập tức theo hướng di chuyển." }],
    synergies: ["Kỹ năng sống còn bắt buộc khi đánh Maledictus (né dậm 15% HP) và Ignis Pha 2."],
    tips: "Ép phù phép Multi-Roll để tích trữ nhiều lượt lộn né liên tiếp.",
  },
  skilltree: {
    overview: "Passive Skill Tree gồm ba cây kỹ năng bị động (Nhà giả kim, Đầu bếp, Thợ săn), mỗi cây 61 kỹ năng, tối đa 100 điểm nên phải chọn hướng đi.",
    gettingStarted: ["Nhấn phím O (mặc định) để mở Cây Kỹ năng, rồi đổi kinh nghiệm lấy điểm bằng nút Mua điểm kỹ năng."],
    mechanics: [
      { title: "Điểm kỹ năng & Đặt lại", detail: "Điểm đến từ đổi kinh nghiệm (từ 15 XP tới 1400 XP mỗi điểm), Cuộn giấy Trí tuệ (+1 điểm). Cuộn giấy Lãng quên đặt lại cây, mặc định mất 20% điểm." },
    ],
    keybinds: [{ key: "O", action: "Mở bảng phân bổ điểm kỹ năng bị động (đổi được trong Điều khiển)." }],
    synergies: ["Mod phụ Skill Tree MKP cộng thêm điểm theo sát thương bạn gây ra lên quái vật."],
    tips: "Ưu tiên các nút tăng Tốc độ đánh, Hút máu hoặc Sức mạnh phép thuật tùy theo vũ khí chính.",
  },
  skilltreemkp: {
    overview: "Skill Tree MKP là mod phụ thưởng điểm kỹ năng dựa trên sát thương bạn gây ra lên quái vật (mặc định 100 sát thương cho điểm đầu, mỗi điểm sau cần thêm 10).",
    gettingStarted: ["Đi săn quái và chinh phục hầm ngục: điểm được cộng mỗi khi tích đủ sát thương theo ngưỡng."],
    mechanics: [
      { title: "Tích lũy theo Sát thương", detail: "Cứ gây sát thương lên quái hay Boss là tích lũy tiến độ điểm; ngưỡng tăng 10 sát thương sau mỗi điểm. Thông số mặc định, server có thể chỉnh." },
    ],
    keybinds: [],
    synergies: ["Khuyến khích người chơi đi hầm ngục When Dungeons Arise và săn tiểu boss sớm."],
    tips: "Săn quái trong các hầm ngục đông đúc là cách nhanh nhất để tối đa hóa bảng kỹ năng.",
  },
  travelersbackpack: {
    overview: "Traveler's Backpack thay thế rương di động với hàng chục ô chứa, 2 bình chất lỏng (nước/dung nham/thuốc), túi ngủ tích hợp và kỹ năng đặc biệt theo từng loại ba lô mob.",
    gettingStarted: ["Chế tạo Ba lô Du hành cơ bản, sau đó nâng cấp dần bằng Sắt/Vàng/Kim cương/Netherite hoặc chế tạo ba lô Boss/Mob."],
    mechanics: [
      { title: "2 Bình chứa + Túi ngủ + Ô công cụ", detail: "Đựng được tối đa 2 loại chất lỏng khác nhau, trải túi ngủ trực tiếp từ ba lô mà không chiếm điểm hồi sinh." },
      { title: "Kỹ năng đặc biệt của Ba lô Mob", detail: "Ba lô Dragon, Creeper, Enderman, Blaze, Wither, Iron Golem... mỗi loại mang lại 1 nội tại hoặc kỹ năng riêng (xem tab Kỹ năng phụ)." },
    ],
    keybinds: [
      { key: "Phím mở Ba lô / Đổi công cụ", action: "Mở nhanh túi ba lô đang đeo trên lưng hoặc xoay vòng công cụ gắn bên hông." },
      { key: "Phím Kích hoạt khả năng Ba lô", action: "Bật/tắt kỹ năng đặc biệt của ba lô mob." },
    ],
    synergies: ["Bình chứa dung nham giúp mang theo nhiên liệu hoặc dùng cùng bùa Kháng Lửa."],
    tips: "Nhớ bật nút kích hoạt khả năng đặc biệt trong giao diện ba lô sau khi đeo.",
  },
  waystones: {
    overview: "Waystones giúp kết nối các căn cứ và đấu trường Boss trên toàn server bằng mạng lưới Trụ dịch chuyển.",
    gettingStarted: ["Đặt Trụ dịch chuyển tại nhà và đặt tên; dùng Đá dịch chuyển (Warp Stone) để dịch chuyển từ xa."],
    mechanics: [{ title: "Đá chia sẻ (Sharestone) & Cuộn dịch chuyển", detail: "Dùng Sharestone để chia sẻ điểm dịch chuyển công cộng cho cả server." }],
    keybinds: [{ key: "Chuột phải vào Trụ / Đá dịch chuyển", action: "Mở danh sách điểm dịch chuyển đã kích hoạt." }],
    synergies: ["Đặt sẵn Waystone bên ngoài đấu trường Boss Cataclysm để dễ quay lại khi dùng Bộ Hồi sinh Trùm."],
    tips: "Mang theo 1 Cuộn dịch chuyển hoặc Warp Stone dự phòng khi đi hầm ngục sâu.",
  },
  gravestone: {
    overview: "GraveStone bảo toàn toàn bộ vật phẩm vào bia mộ tại vị trí tử vong kèm Cáo phó ghi rõ tọa độ.",
    gettingStarted: ["Khi hồi sinh, đọc tờ Cáo phó trong túi để lấy tọa độ chính xác của bia mộ."],
    mechanics: [{ title: "Phá bia mộ để nhận lại toàn bộ đồ", detail: "Đào hoặc nhấp chuột vào bia mộ của bạn để lấy lại nguyên vẹn trang bị." }],
    keybinds: [],
    synergies: ["Kết hợp với Waystones và Xaero's Minimap (tự động tạo Deathpoint) để chạy về nhặt đồ nhanh."],
    tips: "Không bao giờ sợ mất đồ khi thử sức với Đại Boss Cataclysm.",
  },
  playerrevive: {
    overview: "PlayerRevive cho phép đồng đội cứu sống bạn khi máu về 0 thay vì chết ngay lập tức.",
    gettingStarted: ["Khi đồng đội gục ngã, tiến lại gần và giữ chuột phải để hồi sinh họ."],
    mechanics: [{ title: "Thời gian chờ hấp hối", detail: "Bạn có một khoảng thời gian đếm ngược trước khi tử vong thật sự, hoặc giữ nút bỏ cuộc nếu đang đi một mình." }],
    keybinds: [{ key: "Giữ Chuột phải vào đồng đội đang gục", action: "Bắt đầu quá trình hồi sinh đồng đội." }],
    synergies: ["Cực kỳ hữu ích khi đi đánh Boss theo tổ đội FTB Teams."],
    tips: "Người đi cứu nên có khiên hoặc hồi máu nhanh để không bị Boss đánh gục theo.",
  },
  broomsmod: {
    overview: "BroomsMod thêm Chổi bay phù thủy có thể phù phép để bay lượn mượt mà trong thế giới.",
    gettingStarted: ["Chế tạo Chổi bay cơ bản, đặt xuống đất và nhấp chuột phải để cưỡi."],
    mechanics: [{ title: "Phù phép Chổi bay", detail: "Hỗ trợ các phù phép tăng tốc trên không (Air Skills), lướt mặt đất (Land Skills), giữ độ cao (Hovering) và gió biển (Sea Breeze)." }],
    keybinds: [{ key: "Space / Ctrl khi cưỡi Chổi", action: "Bay lên / hạ xuống linh hoạt." }],
    synergies: ["Giúp di chuyển tìm các công trình Dungeons Arise và Acropolis trên đại dương nhanh hơn."],
    tips: "Không nên dùng Chổi bay để đánh Boss Cataclysm ở ngoài tầm chống bắn xa vì Boss sẽ miễn nhiễm sát thương.",
  },
  ftbquests: {
    overview: "FTB Quests cung cấp Sách Nhiệm Vụ theo chương giúp người chơi mới nắm rõ lộ trình từ ngày đầu đến khi hạ Boss Cataclysm, đi kèm FTB Teams.",
    gettingStarted: ["Mở túi đồ và nhấn biểu tượng quyển sách ở góc trên bên trái màn hình."],
    mechanics: [
      { title: "Tổ đội FTB Teams", detail: "Tạo tổ đội để chia sẻ tiến độ hoàn thành nhiệm vụ cùng bạn bè." },
      { title: "Hòm chiến lợi phẩm (Loot Crate)", detail: "Hoàn thành các chương nhiệm vụ để nhận hòm quà tài nguyên." },
    ],
    keybinds: [],
    synergies: ["Hoạt động song song với FTB Optimizer & Freeze Fix để không bị khựng FPS."],
    tips: "Theo dõi các chương nhiệm vụ đầu để không bỏ sót vật phẩm quan trọng.",
  },
  dungeons_arise: {
    overview: "When Dungeons Arise tạo ra các đại công trình, pháo đài bay và hầm ngục khổng lồ với mật độ quái và chiến lợi phẩm cực cao.",
    gettingStarted: ["Chuẩn bị giáp Sắt/Kim cương, cung và nhiều thức ăn trước khi tiến vào các công trình nhiều tầng."],
    mechanics: [{ title: "Độ khó tăng dần theo tầng", detail: "Tầng càng cao hoặc càng sâu càng nhiều lồng triệu hồi quái tinh nhuệ và rương đồ hiếm." }],
    keybinds: [],
    synergies: ["Rương trong hầm ngục tự động chuyển thành rương Lootr riêng cho từng người chơi."],
    tips: "Đặt Trụ dịch chuyển ở cổng vào trước khi leo lên các pháo đài bay.",
  },
  dungeons_and_taverns: {
    overview: "Dungeons and Taverns (phiên bản 3.0.3.f trên Forge 1.20.1) bổ sung 29 dòng công trình (59 cấu trúc phân bố theo 18+ quần xã Overworld & Nether), hệ thống Quán Trọ bán 12 bản đồ hầm ngục, đại tu toàn diện Biệt thự Rừng & Pháo đài Địa ngục, 7 điểm khảo cổ học và 20 thành tựu mới.",
    gettingStarted: [
      "Tìm Quán Trọ (Tavern) ở bất kỳ quần xã nào để có giường ngủ an toàn và gặp Dân làng Người vẽ bản đồ.",
      "Nâng cấp Dân làng đó lên bậc Tập sự (Apprentice) ngay bên trong Quán Trọ để mở khóa 12 Bản đồ Nhiệm vụ dẫn tới các hầm ngục và tàn tích hiếm.",
      "Luôn mang theo Chổi quét (Brush) khi đi Tàn tích Sa mạc, Tàn tích Rừng rậm, Thị trấn Đổ nát, Hầm mộ Creeper và Tàn tích Ống Dẫn.",
    ],
    mechanics: [
      { title: "Quán Trọ & 12 Bản đồ Nhiệm vụ", detail: "11 biến thể Quán Trọ theo từng loại gỗ/quần xã; giao dịch với Người vẽ bản đồ Quán Trọ để mua bản đồ tới Hang ổ Illager, Biệt thự Illager, Biệt thự Phù thủy, Pháo đài Stray..." },
      { title: "59 Cấu trúc theo 18+ Quần xã Vanilla", detail: "Mod không tạo quần xã (biome) mới mà phân bổ kiến trúc riêng vào đúng 14 quần xã Overworld và 4 quần xã Nether (kèm hỗ trợ tag quần xã mod)." },
      { title: "Đại tu Công trình Gốc & Cân bằng Vex", detail: "Làm mới Biệt thự Rừng (239 cấu kiện, 12 bảng rương), Pháo đài Nether (105 cấu kiện), thêm Làng Đầm Lầy & Làng Rừng Rậm, và giảm máu Vex xuống 2 HP." },
    ],
    keybinds: [],
    synergies: [
      "Mọi rương chiến lợi phẩm tự động chuyển thành rương Lootr riêng cho từng người chơi.",
      "Các hầm ngục đông quái như Hang ổ Illager và Nether Keep là nơi farm điểm Skill Tree MKP cực nhanh.",
    ],
    tips: "Mở tab 'Công trình, Hình ảnh & Quần xã' ngay trên trang mod này để xem ảnh chụp thực tế và lọc theo từng quần xã.",
  },
  lootr: {
    overview: "Lootr biến mọi rương chiến lợi phẩm tự nhiên trong hầm ngục thành rương cá nhân hóa cho từng người chơi.",
    gettingStarted: ["Chỉ cần mở rương như bình thường — mỗi thành viên trên server đều nhận được phần quà riêng."],
    mechanics: [{ title: "Đổi màu rương đã mở", detail: "Rương chưa mở có màu vàng/đặc trưng; sau khi bạn mở sẽ đổi sang màu xanh/trạng thái đã mở." }],
    keybinds: [],
    synergies: ["Đảm bảo công bằng tuyệt đối khi đi chung hầm ngục When Dungeons Arise và Cataclysm."],
    tips: "Không cần phá rương sau khi nhặt để đồng đội đến sau vẫn có thể mở phần của họ.",
  },
};
