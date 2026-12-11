// Hỏi đáp & hướng dẫn. Số liệu lấy từ file của mod (jar), sách Patchouli đã Việt hóa và dữ liệu wiki.
// a: câu trả lời ngắn · steps: các bước · tips: cách tối ưu sức mạnh · links: trang liên quan · kw: từ khóa tìm kiếm thêm.
import { MORE_CATS, EXTRA_LINKS, FAQ_MORE } from "./faqMore";
// link: { label, to } đi tới trang wiki; { label, hash } cuộn tới khối trong trang hỏi đáp.

const BASE_CATS = [
  { id: "gem", label: "Ngọc khảm & Phụ tố", icon: "emerald" },
  { id: "skill", label: "Cây kỹ năng", icon: "nether_star" },
  { id: "enchant", label: "Phù phép & Chỉ số", icon: "enchanted_book" },
  { id: "combat", label: "Chiến đấu & Boss", icon: "iron_sword" },
  { id: "magic", label: "Ma pháp", icon: "amethyst" },
  { id: "survive", label: "Sinh tồn & Tiện ích", icon: "shield" },
];

const FAQ_BASE = [
  /* ───────── Ngọc khảm & Phụ tố ───────── */
  {
    id: "gem-what", cat: "gem",
    q: "Ngọc khảm (gem) là gì và kiếm ở đâu?",
    a: "Ngọc khảm là tinh thể của Apotheosis, gắn vào ô khảm của trang bị phụ tố để cộng chỉ số hoặc hiệu ứng riêng cho từng loại đồ. Ngọc tìm thấy trong rương kho báu và hiếm khi rơi từ quái; tỉ lệ rơi cao hơn từ Boss.",
    steps: [
      "Quái chỉ rơi ngọc khi người kết liễu là người chơi thật, không phải máy móc hay nguồn tự động.",
      "Mỗi ngọc có một độ tinh khiết: Nứt vỡ, Sứt mẻ, Có tì vết, (Sử thi: không tiền tố), Không tì vết, Hoàn hảo. Độ tinh khiết càng cao, chỉ số càng mạnh.",
      "Ngọc không nâng được vượt mức Hoàn hảo (Cổ đại).",
    ],
    tips: ["Đánh Boss và mở rương hầm ngục (Lootr cho mỗi người một rương riêng) là hai nguồn ngọc tốt nhất."],
    links: [{ label: "Bảng 21 loại ngọc", hash: "gem-table" }, { label: "Bụi ngọc", to: "item/apotheosis:gem_dust" }],
    kw: "gem socket ngọc khảm drop rơi purity tinh khiết nứt vỡ hoàn hảo",
  },
  {
    id: "gem-socket", cat: "gem",
    q: "Làm sao khảm ngọc vào trang bị? Tại sao đồ của tôi không có ô khảm?",
    a: "Kết hợp trang bị phụ tố và viên ngọc trong Bàn rèn. Đồ phải có ô khảm trống mới khảm được; mỗi ngọc ghi rõ loại trang bị có thể gắn.",
    steps: [
      "Ô khảm có sẵn theo độ hiếm: Ít gặp và Hiếm có thể có 1 ô; Sử thi tối đa 2 ô; Thần thoại có thể có tới 3 ô.",
      "Thiếu ô: ghép trang bị với Ấn ký Đục lỗ (Sigil of Socketing) trong bàn chế tạo để thêm ô khảm; công thức của mod giới hạn tối đa 3 ô.",
      "Ngọc có nhãn Độc nhất chỉ khảm được một viên cùng loại trên mỗi món đồ.",
      "Trang bị không phải đồ phụ tố (không có tên phụ tố và độ hiếm) thì không có ô khảm.",
    ],
    tips: [
      "Chọn ngọc theo loại đồ: cùng một ngọc cho chỉ số khác nhau trên vũ khí, giáp thân, giày, mũ… (xem bảng ngọc).",
      "Ấn ký Đục lỗ chế ra 3 cái mỗi lần (4 Bụi ngọc, Hơi thở Rồng, 3 Đá phiến Hợp ngọc, Mảnh thạch anh tím), nên làm một lượt cho cả bộ.",
    ],
    links: [{ label: "Ấn ký Đục lỗ", to: "item/apotheosis:sigil_of_socketing" }, { label: "Bảng ngọc", hash: "gem-table" }],
    kw: "socket ô khảm sigil of socketing đục lỗ add sockets smithing bàn rèn",
  },
  {
    id: "gem-upgrade", cat: "gem",
    q: "Nâng cấp ngọc khảm thế nào? Cần những gì?",
    a: "Dùng Bàn mài ngọc: một viên ngọc + một viên ngọc thứ hai cùng độ tinh khiết + Bụi ngọc + Nguyên liệu độ hiếm. Chi phí tăng theo độ tinh khiết và hiển thị ngay trong giao diện bàn.",
    steps: [
      "Chế tạo Bàn mài ngọc: 2 Đá nhẵn, Kéo, 3 Ván gỗ và 1 Bụi ngọc.",
      "Lấy Bụi ngọc bằng cách nghiền ngọc dư trên đe trong thế giới, hoặc dùng Bàn tháo rã (ra 1–3 bụi).",
      "Nguyên liệu độ hiếm lấy từ Bàn tháo rã: tháo đồ Thường → Kim loại Phế liệu, Ít gặp → Vải, Hiếm → Mảnh Tinh thể, Sử thi → Cát Bí thuật, Thần thoại → Ngọc Trai Thần rèn.",
    ],
    tips: [
      "Chỉ nâng viên ngọc sẽ dùng thật sự; ngọc càng tinh khiết càng tốn nhiều Bụi ngọc và nguyên liệu bậc cao.",
      "Giữ ngọc dư cùng bậc làm nguyên liệu nâng thay vì nghiền thành bụi.",
    ],
    links: [{ label: "Bàn mài ngọc", to: "item/apotheosis:gem_cutting_table" }, { label: "Bàn tháo rã", to: "item/apotheosis:salvaging_table" }],
    kw: "gem cutting table mài ngọc upgrade nâng cấp purity gem dust bụi ngọc",
  },
  {
    id: "gem-remove", cat: "gem",
    q: "Tháo ngọc ra khỏi đồ để đổi viên khác được không?",
    a: "Được. Kết hợp trang bị đã khảm với Ấn ký Thu hồi (Sigil of Withdrawal) trong bàn rèn: toàn bộ ngọc được trả lại và vật phẩm vẫn còn nguyên.",
    steps: ["Ấn ký Thu hồi gỡ tất cả ngọc cùng lúc, không chọn được từng viên.", "Khi chế tạo lại đồ bằng công thức, ngọc cũng được hoàn trả."],
    tips: ["Thử ngọc mới thoải mái trước khi chốt build, vì gỡ ngọc không làm mất ngọc."],
    links: [{ label: "Ấn ký Thu hồi", to: "item/apotheosis:sigil_of_withdrawal" }],
    kw: "withdrawal thu hồi tháo ngọc gỡ ngọc remove gem",
  },
  {
    id: "gem-rarity", cat: "gem",
    q: "Độ hiếm trang bị (Thường → Thần thoại) cho những gì? Có đáng nâng không?",
    a: "Độ hiếm quyết định số chỉ số cộng thêm, số hiệu ứng đặc biệt và ô khảm. Càng hiếm càng mạnh; chỉ từ Hiếm trở lên mới có hiệu ứng đặc biệt và thưởng độ bền.",
    steps: [
      "Thường: 1 chỉ số (có thể thêm 1).",
      "Ít gặp: 2 chỉ số (có thể thêm 1), có thể có 1 ô khảm.",
      "Hiếm: 3 chỉ số + 1 hiệu ứng đặc biệt (có thể thêm hiệu ứng thứ hai), có thể có 1 ô khảm, có thưởng độ bền.",
      "Sử thi: 3 chỉ số + 1 hiệu ứng (có thể thêm chỉ số thứ tư và hiệu ứng thứ hai), tối đa 2 ô khảm.",
      "Thần thoại: 4 chỉ số + 2 hiệu ứng (có thể thêm hiệu ứng thứ ba), có thể có 3 ô khảm, thưởng độ bền rất lớn.",
    ],
    tips: ["Dùng Bàn tháo rã đổi đồ thừa thành nguyên liệu, rồi Bàn rèn lại để làm đồ cần dùng lên độ hiếm cao."],
    links: [{ label: "Bàn rèn lại", to: "item/apotheosis:reforging_table" }],
    kw: "rarity độ hiếm common uncommon rare epic mythic thần thoại sử thi",
  },
  {
    id: "gem-reforge", cat: "gem",
    q: "Rèn lại (reforge) và Cường hóa (augment) khác nhau thế nào?",
    a: "Rèn lại thay toàn bộ phụ tố của món đồ bằng 3 lựa chọn ngẫu nhiên; Cường hóa chỉ nâng hoặc đổi một phụ tố duy nhất, giữ nguyên các dòng còn lại.",
    steps: [
      "Bàn rèn lại: đặt đồ ở giữa, Nguyên liệu độ hiếm ở ô trên-trái, Ấn ký Tái sinh ở ô dưới-phải rồi chọn 1 trong 3 phiên bản. Ô chọn thứ 2 và 3 tốn gấp đôi và gấp ba.",
      "Bàn rèn lại Đơn giản chỉ rèn tới độ hiếm Hiếm; muốn rèn Sử thi trở lên phải nâng lên Bàn rèn lại.",
      "Bàn cường hóa: đặt đồ ở ô trên, Ấn ký Cường hóa ở ô dưới, chọn phụ tố. Nâng cấp tốn 2 ấn ký và tăng sức mạnh phụ tố đó thêm 25%; đổi lại (reroll) tốn 1 ấn ký.",
    ],
    tips: [
      "Rèn lại cho tới khi có đúng các dòng cần, rồi dùng Cường hóa nâng từng dòng quan trọng nhất (Chí mạng, Hút máu…).",
      "Chỉ Cường hóa đồ từ Thần thoại (hoặc Sử thi) vì chi phí cao.",
    ],
    links: [{ label: "Bàn cường hóa", to: "item/apotheosis:augmenting_table" }, { label: "Ấn ký Tái sinh", to: "item/apotheosis:sigil_of_rebirth" }],
    kw: "reforging table rèn lại augmenting cường hóa reroll sigil of rebirth enhancement",
  },

  /* ───────── Cây kỹ năng ───────── */
  {
    id: "skill-open", cat: "skill",
    q: "Cây kỹ năng bị động mở bằng phím nào? Có những nhánh nào?",
    a: "Nhấn phím O (mặc định) để mở Cây kỹ năng. Pack có ba cây: Nhà giả kim, Đầu bếp (tay không, ăn uống, câu cá) và Thợ săn (cung, nhào lộn, chiến lợi phẩm), mỗi cây 61 kỹ năng.",
    steps: [
      "Trong màn hình cây, nút 'Mua điểm kỹ năng' đổi kinh nghiệm lấy điểm; 'Điểm còn lại' ở góc cho biết bạn còn bao nhiêu điểm chưa dùng.",
      "Tổng 183 kỹ năng nhưng điểm tối đa mặc định là 100, nên bạn phải chọn hướng đi.",
      "Đổi phím trong Điều khiển, mục 'Cây kỹ năng bị động', nếu bị trùng.",
    ],
    tips: [
      "Chọn một cây làm gốc, tránh rải điểm sang cả ba cây khi chưa đủ điểm.",
      "Thợ săn hợp cung/nỏ và chiến lợi phẩm; Đầu bếp hợp đánh tay không; Nhà giả kim hợp thuốc và hiệu ứng.",
    ],
    links: [{ label: "Cuộn giấy Trí tuệ", to: "item/skilltree:wisdom_scroll" }, { label: "Cuộn giấy Lãng quên", to: "item/skilltree:amnesia_scroll" }],
    kw: "skill tree passive cây kỹ năng bị động phím O mở alchemist cook hunter nhà giả kim đầu bếp thợ săn",
  },
  {
    id: "skill-points", cat: "skill",
    q: "Làm sao có điểm kỹ năng? Tại sao tôi lên cấp mà không có điểm?",
    a: "Lên cấp kinh nghiệm không tự cho điểm. Có ba nguồn: đổi kinh nghiệm bằng nút 'Mua điểm kỹ năng' trong màn hình cây, dùng Cuộn giấy Trí tuệ (+1 điểm), và mod Skill Tree MKP cộng điểm theo sát thương bạn gây ra.",
    steps: [
      "Đổi kinh nghiệm: điểm đầu tiên tốn 15 XP, điểm cuối (thứ 100) tốn 1400 XP, chi phí tăng dần ở giữa (mặc định của mod).",
      "Skill Tree MKP: mặc định cho 1 điểm mỗi 100 sát thương gây ra; ngưỡng tăng thêm 10 sát thương sau mỗi điểm (100, 110, 120…), không mất tiến độ khi chết.",
      "Cuộn giấy Trí tuệ: dùng để nhận ngay 1 điểm.",
    ],
    tips: [
      "Điểm MKP tính theo sát thương nên đánh quái máu cao, Boss và đi theo tổ đội là cách tích lũy nhanh.",
      "Số liệu trên là mặc định trong mod; server có thể chỉnh lại trong file cấu hình.",
    ],
    links: [{ label: "Cuộn giấy Trí tuệ", to: "item/skilltree:wisdom_scroll" }],
    kw: "skill points điểm kỹ năng mkp kill points wisdom scroll xp exchange đổi kinh nghiệm",
  },
  {
    id: "skill-reset", cat: "skill",
    q: "Chọn nhầm kỹ năng thì đặt lại thế nào? Có mất điểm không?",
    a: "Dùng Cuộn giấy Lãng quên (Amnesia Scroll) để đặt lại cả cây. Mặc định bạn mất 20% điểm kỹ năng, phần còn lại được hoàn để phân bổ lại.",
    steps: [
      "Cuộn Lãng quên có thể rơi từ Rồng Ender (mặc định bật).",
      "Cảnh báo trên chú giải cuộn cho biết đúng tỉ lệ điểm sẽ mất trên server của bạn.",
      "Nếu dữ liệu cây bị thay đổi, điểm của bạn được hoàn lại tự động kèm thông báo 'Cây kỹ năng đã thay đổi'.",
    ],
    tips: ["Lên kế hoạch cây trước khi bỏ điểm: mỗi lần đặt lại tốn một phần trăm điểm đã kiếm."],
    links: [{ label: "Cuộn giấy Lãng quên", to: "item/skilltree:amnesia_scroll" }],
    kw: "amnesia scroll reset respec lãng quên đặt lại tẩy điểm",
  },
  {
    id: "skill-workbench", cat: "skill",
    q: "Tẩm độc vũ khí và trộn thuốc bằng Bàn chế tạo nâng cao ra sao?",
    a: "Chế tạo Bàn chế tạo nâng cao (Advanced Workbench), rồi dùng nó để tẩm độc vũ khí và trộn thuốc. Cả hai công thức đều yêu cầu bạn đã học kỹ năng tương ứng trong cây.",
    steps: [
      "Công thức bàn: Bàn rèn ở giữa; hàng trên 3 Thỏi sắt, hàng giữa 2 Thỏi vàng hai bên, hàng dưới 3 Thỏi đồng.",
      "Tẩm độc: vũ khí tẩm được tối đa 20 lần dùng; chú giải hiển thị còn bao nhiêu lần.",
    ],
    tips: ["Tẩm độc hợp với vũ khí đánh nhanh vì độc tính theo số lần trúng.", "Công thức tẩm độc và trộn thuốc đánh dấu cần kỹ năng mở khóa nhưng dữ liệu mod không có kỹ năng nào mở chúng, nên có thể cần datapack của gói."],
    links: [{ label: "Bàn chế tạo nâng cao", to: "item/skilltree:workbench" }],
    kw: "workbench poison weapon tẩm độc potion mixing trộn thuốc",
  },

  /* ───────── Phù phép & Chỉ số ───────── */
  {
    id: "ench-stats", cat: "enchant",
    q: "Eterna, Quanta, Arcana là gì? Làm sao lên cấp phù phép cao?",
    a: "Eterna là chỉ số chính: mỗi điểm tăng thêm 2 cấp phù phép tối đa. Quanta điều khiển độ biến thiên; Arcana điều khiển độ hiếm và đảm bảo số phù phép (25% → luôn ít nhất 2, 75% → luôn 3).",
    steps: [
      "Cấp 30: 15 giá sách thường. Cấp 45: thêm Kệ Địa ngục hoặc Kệ Biển cả.",
      "Cấp 60: truyền năng lượng (Infusion) để nâng cấp kệ. Cấp 70: Kệ Sâu từ Đá phiến sâu; cấp 75: nâng bằng Mảnh Vang âm và Sculk.",
      "Cấp 80: hạ Warden để làm Kệ Sculk. Cấp 90: Kệ End dùng Hơi thở Rồng. Cấp 100: Kệ End Long tộc cần Đầu Rồng.",
    ],
    tips: [
      "Muốn phù phép ổn định: ưu tiên Eterna đủ cao, Quanta cao làm kết quả dao động hơn.",
      "Dùng Kệ Lọc (Filtering Shelf) với sách đơn phù phép để chặn phù phép bạn không muốn.",
    ],
    links: [{ label: "Sách Patchouli Apotheosis", to: "patchouli" }],
    kw: "eterna quanta arcana enchanting table bàn phù phép cấp 100 shelf kệ sách",
  },
  {
    id: "ench-armor", cat: "enchant",
    q: "Giáp tính thế nào trong pack này? Vì sao nhiều giáp mà vẫn đau?",
    a: "Apotheosis thay công thức giáp: sát thương nhận vào = sát thương × A / (A + giáp), với A = 10 + (sát thương − 20)/2 và tối thiểu là 10. Đòn càng nặng thì giáp càng kém hiệu quả.",
    steps: [
      "Ví dụ: đòn 20 sát thương, giáp 20 → A = 10, bạn nhận 10/30 ≈ 33%.",
      "Độ bền giáp giảm hiệu quả của Xuyên giáp/Phá giáp nhắm vào bạn: mỗi điểm giảm 2%, tối đa 60%.",
      "Bảo hộ: mỗi điểm cho 2,5% giảm sát thương, tối đa 85% (vanilla là 4%, tối đa 80%). Bảo hộ giờ dùng chung được với các bảo hộ phụ.",
    ],
    tips: [
      "Đánh Boss đòn nặng: ngoài giáp, hãy cộng Bảo hộ, Kháng cự (thuốc) và Máu tối đa thay vì chỉ tăng giáp.",
      "Phá giáp và Xuyên giáp trên vũ khí của bạn cũng hoạt động theo cách này lên quái giáp dày.",
    ],
    links: [],
    kw: "armor giáp công thức formula damage reduction giảm sát thương toughness protection bảo hộ",
  },
  {
    id: "ench-crit", cat: "enchant",
    q: "Tỉ lệ chí mạng, sát thương chí mạng, hút máu hoạt động thế nào?",
    a: "Tỉ lệ chí mạng là xác suất mỗi đòn trở thành chí mạng; trên 100% bạn có đa chí mạng. Sát thương chí mạng là hệ số nhân (đòn nhảy chí mạng cũng dùng hệ số này thay vì 1,5×). Hút máu biến một phần sát thương vật lý thành máu.",
    steps: [
      "Hồi máu vượt mức (vũ khí nặng) chuyển sát thương thành khiên hấp thụ, hoạt động cả khi đầy máu.",
      "Phá giáp và Phá Bảo hộ bỏ qua một phần trăm của mục tiêu; Xuyên giáp và Xuyên Bảo hộ bỏ qua một lượng cố định. Phá áp dụng trước Xuyên.",
      "Sát thương lửa và băng cộng thêm vào đòn cận chiến; lửa thiêu đốt, băng làm chậm.",
    ],
    tips: [
      "Xếp chí mạng theo cặp: Tỉ lệ chí mạng đủ cao rồi mới đáng đầu tư Sát thương chí mạng.",
      "Hút máu là chỉ số sống còn khi đấu Boss trong thời gian dài.",
    ],
    links: [],
    kw: "crit chance crit damage chí mạng life steal hút máu overheal armor pierce shred xuyên giáp phá giáp",
  },
  {
    id: "ench-enchants", cat: "enchant",
    q: "Phù phép Tuyệt tác, Biến dị và Tha hóa khác gì phù phép thường?",
    a: "Apotheosis thêm ba loại phù phép đặc biệt, hiện bằng màu tên khác nhau: Tuyệt tác (rất mạnh, cần ≥ 55 sức mạnh), Biến dị (một lợi một hại, cần ≥ 45) và Tha hóa (đánh đổi bằng máu, tính là lời nguyền, cần ≥ 65).",
    steps: [
      "Ví dụ Tuyệt tác: Kẻ nhặt rác (kiếm, 2,5%/cấp roll đồ rơi hai lần), Liên tiễn (nỏ, thêm phát bắn không tốn đạn), Máy cưa (rìu, chặt cả cây).",
      "Tách phù phép: Đe có Phân tách tách sách đa phù phép thành nhiều sách đơn; Đe có Hủy diệt đổi một sách thành hai sách thấp hơn một cấp.",
      "Sách Tách Phép lấy một nửa phù phép từ vật phẩm, Tách Phép Thượng hạng lấy hết, Sách Trích xuất lấy hết mà không hủy vật phẩm.",
    ],
    tips: ["Dùng Thư viện Phù phép để cất phù phép: giới hạn cấp 16 (Alexandria là 31)."],
    links: [{ label: "Thư viện Phù phép", to: "item/apotheosis:library" }],
    kw: "enchantment tuyệt tác biến dị tha hóa curse splitting obliteration scrapping tome library",
  },

  /* ───────── Chiến đấu & Boss ───────── */
  {
    id: "combat-cap", cat: "combat",
    q: "Boss Cataclysm 'Damage Cap' và 'chống bắn xa' là gì? Đánh thế nào?",
    a: "Một số Boss giới hạn sát thương mỗi đòn (khoảng 20–22 HP) và miễn nhiễm sát thương từ xa quá một khoảng cách. Dồn sát thương vào một nhát to không có tác dụng; hãy đánh nhanh, áp sát và tự hồi máu.",
    steps: [
      "Xem từng Boss: 'Giới hạn sát thương' và 'Chống bắn xa' hiện trong ô chỉ số của trang Bách khoa Boss.",
      "Khi bị chặn từ xa, tiến sát Boss hoặc dùng vũ khí cận chiến; né đòn % máu tối đa bằng lộn né (Combat Roll).",
    ],
    tips: [
      "Build cho Boss có Damage Cap: ưu tiên Tốc độ đánh, Hút máu và Tỉ lệ chí mạng vừa phải; sát thương mỗi nhát vượt quá 22 là phí.",
      "Mang thuốc Kháng lửa, Thở dưới nước và Ngọc Ender tùy đấu trường.",
    ],
    links: [{ label: "Bách khoa Boss", to: "bosses" }],
    kw: "damage cap chống bắn xa cataclysm boss anti range tối đa sát thương",
  },
  {
    id: "combat-roll", cat: "combat",
    q: "Lộn né (Combat Roll) dùng thế nào? Tăng lượt lộn ra sao?",
    a: "Nhấn phím 'Lộn né' (đặt trong Điều khiển) để lộn theo hướng đang di chuyển. Số lượt, khoảng cách và tốc độ hồi đều nâng được bằng phù phép hoặc chỉ số.",
    steps: [
      "Phù phép: Bước dài (tăng khoảng cách), Nhào lộn (giảm hồi), Đa lộn né (thêm lượt).",
      "Chỉ số: Khoảng cách lộn né, Lượt lộn né thêm, Tốc độ hồi lộn né; có thể bật âm thanh và nháy mũi tên khi hồi xong trong cài đặt.",
    ],
    tips: ["Lộn né sớm nửa nhịp, không phải khi đòn đã chạm; luôn chừa ít nhất một lượt cho đòn % máu tối đa."],
    links: [],
    kw: "combat roll lộn né né đòn dodge acrobat longfooted multi roll",
  },
  {
    id: "combat-spawn", cat: "combat",
    q: "Tiểu Trùm và Trùm Xâm lược của Apotheosis là gì, có đáng đánh không?",
    a: "Tiểu Trùm là quái mang tên riêng, được cường hóa và mọc ngẫu nhiên thay quái thường. Trùm Xâm lược xuất hiện trên mặt đất với cột sáng và thông báo. Mỗi trùm luôn rơi đúng một vật phẩm phụ tố có tỉ lệ độ hiếm cao hơn nguồn khác.",
    steps: [
      "Hầm ngục Trùm nằm dưới lòng đất: một lồng triệu hồi trùm kích hoạt khi bạn lại gần, kèm vài rương kho báu.",
      "Vật phẩm trùm mang tên trùm ở đầu tên và chắc chắn rơi khi trùm chết.",
      "Lồng Triệu hồi Hung bạo sinh quái mạnh hơn, kháng lửa; Lồng Bầy đàn sinh số lượng lớn quái yếu.",
    ],
    tips: ["Đi theo tổ đội và mở rương Lootr để mỗi người nhận phần riêng; ngọc rơi nhiều hơn từ trùm."],
    links: [],
    kw: "boss minibosses tiểu trùm invasion xâm lược dungeon hầm ngục spawner lồng triệu hồi",
  },
  {
    id: "combat-dead", cat: "combat",
    q: "Chết thì mất gì? Làm sao lấy lại đồ và được cứu?",
    a: "Mộ bia (GraveStone) giữ vật phẩm tại nơi bạn chết, kèm Cáo phó ghi tọa độ. Đồng đội có thể cứu bạn khi hấp hối nhờ PlayerRevive trước khi hết giờ.",
    steps: [
      "Khi hấp hối bạn có đếm ngược; giữ phím được ghi trên màn hình để bỏ cuộc nếu chờ lâu.",
      "Đồng đội lại gần và giữ chuột phải để hồi sinh bạn; không dùng được lệnh khi đang hấp hối.",
      "Sau khi chết mở Cáo phó, đến mộ bia lấy lại đồ.",
    ],
    tips: ["Đặt Trụ dịch chuyển gần đấu trường Boss để quay lại lấy đồ nhanh."],
    links: [],
    kw: "gravestone mộ bia obituary cáo phó revive hấp hối cứu người chết death",
  },
  {
    id: "combat-lava", cat: "combat",
    q: "Chết dưới lava, dưới nước hoặc rơi xuống hư không thì Mộ bia có giữ đồ không?",
    a: "Có trong các trường hợp thường gặp. Mod lưu toàn bộ đồ vào bản ghi cái chết ngay lúc bạn chết, rồi đặt mộ thay chỗ lava hoặc nước tại nơi chết, nên đồ không rơi ra để cháy hay trôi. Nội dung này đọc từ mã của mod GraveStone 1.0.35, chưa được thử trong game.",
    steps: [
      "Lúc chết, mod lưu túi đồ, giáp, tay phụ, đồ đang mặc, các vật phẩm rơi khác và kinh nghiệm vào một bản ghi có ID riêng.",
      "Lava và nước nằm trong danh sách khối mà mộ được thay thế, nên mộ đặt ngay tại chỗ bạn chết. Nếu khối dưới mộ trống hoặc là chất lỏng, mod đặt thêm một khối đất làm nền.",
      "Nếu bạn rơi xuống đáy thế giới, vị trí được nâng lên sát đáy rồi tìm lên trên khối thay thế được đầu tiên để đặt mộ.",
      "Nếu không tìm được chỗ đặt, mộ không xuất hiện. Đồ vẫn nằm trong bản ghi, và quản trị viên khôi phục bằng lệnh /restore hoặc /restoreinventory kèm ID cái chết ghi trong Cáo phó và log máy chủ.",
      "Khi quay lại lấy đồ: đứng cạnh mộ và ngồi xuống, hoặc đập mộ, nếu máy chủ bật hai tùy chọn nhận đồ này.",
    ],
    tips: [
      "Mang Thuốc kháng lửa trước khi đến lấy đồ giữa hồ lava.",
      "Chưa kiểm chứng: lava có chảy lại lên mộ hay không, và đồ của mod khác có vào bản ghi hay không.",
      "Luật keepInventory đang bật thì không có mộ vì đồ được giữ sẵn.",
    ],
    links: [],
    kw: "gravestone mộ bia lava dung nham nước hư không void chết đáy thế giới restore cáo phó lấy lại đồ",
  },

  /* ───────── Ma pháp ───────── */
  {
    id: "magic-start", cat: "magic",
    q: "Bắt đầu dùng phép (Iron's Spells) như thế nào? Mana và phím niệm?",
    a: "Mang Sách Phép, học phép từ Cuộn giấy phép rồi khắc vào sách tại Bàn Khắc phép. Chọn phép bằng bánh xe phép và niệm bằng phím 'Niệm Phép Đã chọn'; mỗi phép tốn Mana và có hồi chiêu.",
    steps: [
      "Phím trong Điều khiển: Niệm Phép Đã chọn, Giữ hoặc Bật/Tắt Bánh xe Phép, và các ô Niệm Nhanh.",
      "Phép Chưa học cần học trước ('Phải học phép này trước'). Cuộn quá hiếm so với sách thì không khắc được; cần sách cao cấp hơn hoặc mực phẩm chất tốt hơn.",
      "Nhẫn Mana, Nhẫn Hồi Phục và Quả cầu Nâng cấp (Mana, Hồi chiêu…) tăng sức mạnh phép.",
    ],
    tips: [
      "Ô phép của sách có thể tăng bằng Cải tiến Ô Phép; mỗi sách có số ô tối đa riêng.",
      "Một số phép không niệm được khi đang chiến đấu hoặc ở chế độ phiêu lưu.",
    ],
    links: [{ label: "Bàn Khắc phép", to: "item/irons_spellbooks:inscription_table" }, { label: "Danh mục Phép thuật", to: "items/all/spell" }],
    kw: "irons spellbooks mana spell wheel bánh xe phép cast niệm cuộn scroll inscription khắc phép",
  },
  {
    id: "magic-power", cat: "magic",
    q: "Tối ưu sức mạnh phép thuật thế nào?",
    a: "Kết hợp Mana tối đa, Giảm hồi chiêu và Cấp phép. Quả cầu Nâng cấp theo hệ gắn lên sách hoặc pháp trượng; phụ tố và nhánh Pháp sư bổ trợ thêm.",
    steps: [
      "Quả cầu Nâng cấp có nhiều hệ (Lửa, Băng, Sét, Thiên nhiên, Thánh, Huyết…) cùng loại Mana và Hồi chiêu.",
      "Giữ Shift khi rê chuột vào cuộn hoặc sách để xem chi tiết: Mana, hồi chiêu, kiểu niệm.",
    ],
    tips: [
      "Chọn một hệ chính: Quả cầu và nhẫn cùng hệ cộng dồn hiệu quả hơn rải nhiều hệ.",
      "Dùng cuộn trực tiếp cho phép hiếm, còn phép hay dùng thì khắc vào sách để tiết kiệm.",
    ],
    links: [{ label: "Phép thuật", to: "items/all/spell" }],
    kw: "spell power upgrade orb quả cầu nâng cấp mana cooldown ring nhẫn",
  },

  /* ───────── Sinh tồn & Tiện ích ───────── */
  {
    id: "survive-waystone", cat: "survive",
    q: "Dịch chuyển nhanh bằng Waystone, Cuộn dịch chuyển và Đá chia sẻ?",
    a: "Kích hoạt Trụ dịch chuyển rồi mở danh sách để đi giữa các trụ đã kích hoạt. Đá chia sẻ (Sharestone) cùng màu dịch chuyển tới nhau; Cuộn và Đá dịch chuyển mang theo người.",
    steps: [
      "Đá dịch chuyển cần sạc đầy mới dùng; Cuộn dịch chuyển có bản ràng buộc vào một nơi.",
      "Đĩa dịch chuyển liên kết hai đĩa để đi lại tức thì; một số chiều không gian không cho dịch chuyển qua lại.",
      "Giao diện hiển thị 'Đang hồi: n giây' khi còn thời gian chờ.",
    ],
    tips: ["Đặt trụ gần đấu trường Boss, nhà và hầm ngục để chạy về nhanh, kết hợp với Mộ bia."],
    links: [{ label: "Waystones", to: "mod/waystones" }],
    kw: "waystone dịch chuyển teleport warp sharestone đĩa dịch chuyển",
  },
  {
    id: "survive-backpack", cat: "survive",
    q: "Ba lô Du hành có gì đặc biệt? Kỹ năng ba lô mob dùng thế nào?",
    a: "Ba lô có nhiều ô chứa, 2 bình chất lỏng, túi ngủ và ô công cụ; các ba lô theo mob còn có khả năng riêng, bật hoặc tắt trong giao diện ba lô sau khi đeo.",
    steps: ["Nâng cấp dần theo vật liệu (Sắt, Vàng, Kim cương, Netherite) hoặc chế tạo ba lô theo mob và Boss.", "Có hơn 40 mẫu ba lô; xem chi tiết từng loại trong trang vật phẩm."],
    tips: ["Bình chất lỏng chứa nước hoặc dung nham tiện cho nấu nướng; nhớ bật khả năng đặc biệt sau khi đeo."],
    links: [{ label: "Traveler's Backpack", to: "mod/travelersbackpack" }],
    kw: "travelers backpack ba lô túi ngủ bình chất lỏng tank sleeping bag",
  },
  {
    id: "survive-quests", cat: "survive",
    q: "Nhiệm vụ FTB Quests và nhóm chơi cùng bạn bè?",
    a: "Mở Sách Nhiệm Vụ ở góc trên trái túi đồ để xem chương và phần thưởng. FTB Teams cho phép chia sẻ tiến độ nhiệm vụ với bạn bè.",
    steps: ["Tạo hoặc tham gia tổ đội trong giao diện FTB Teams.", "Rương Lootr cho mỗi người một kho riêng nên không tranh đồ trong hầm ngục."],
    tips: ["Làm nhiệm vụ chương đầu để nhận trang bị khởi đầu và hướng dẫn."],
    links: [{ label: "FTB Quests", to: "mod/ftbquests" }, { label: "Lộ trình chinh phục", to: "progression" }],
    kw: "ftb quests nhiệm vụ team tổ đội lootr rương",
  },
];

// Các bước tối ưu sức mạnh theo thứ tự ưu tiên.
export const POWER_PATH = [
  { step: "Nền tảng", text: "Đạt Eterna đủ cao (cấp phù phép 45–60) với Kệ Địa ngục hoặc Biển cả, phù phép Bảo hộ, Chậm hỏng và Sửa chữa lên giáp, vũ khí." },
  { step: "Trang bị phụ tố", text: "Thu thập đồ Hiếm hoặc Sử thi từ rương, Boss và Hầm ngục; tháo rã đồ thừa thành nguyên liệu và Bụi ngọc." },
  { step: "Ngọc khảm", text: "Khảm ngọc hợp loại đồ (xem bảng ngọc); nâng viên chính lên Không tì vết hoặc Hoàn hảo bằng Bàn mài ngọc; ngọc Độc nhất chỉ một viên mỗi món." },
  { step: "Rèn lại và Cường hóa", text: "Rèn lại đồ Thần thoại cho tới khi đủ các dòng cần, rồi Cường hóa các dòng quan trọng (+25% mỗi lần nâng)." },
  { step: "Cây kỹ năng", text: "Dồn điểm vào một nhánh: Thợ săn cho cung và chiến lợi phẩm, Đầu bếp cho tay không, Nhà giả kim cho thuốc và độc; giữ Cuộn Lãng quên nếu cần đổi hướng." },
  { step: "Chốt bộ chiêu cuối", text: "Chọn vũ khí chính (Celestisynth, Cataclysm, Simply Swords) và chuẩn bị thuốc, ba lô, phím kỹ năng hợp Boss sắp đánh." },
];

export const FAQ_CATS = [...BASE_CATS, ...MORE_CATS];
export const FAQ = [...FAQ_BASE.map((f) => ({ ...f, ...(EXTRA_LINKS[f.id] || {}) })), ...FAQ_MORE];
