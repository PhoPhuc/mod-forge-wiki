// Hướng dẫn chi tiết Passive Skill Tree và Skill Tree MKP.
// Mọi con số đối chiếu với data/skilltree trong jar và file cấu hình của mod; danh sách 183 kỹ năng nằm ở skilltree.json.

export const INTRO = "Passive Skill Tree thêm một cây kỹ năng bị động vào túi đồ. Bạn kiếm điểm, bỏ điểm vào các nút để nhận chỉ số vĩnh viễn như máu, sát thương, tốc độ đạn hay hồi máu. Có ba cây là Nhà giả kim, Đầu bếp và Thợ săn, mỗi cây 61 kỹ năng, nhưng điểm tối đa mặc định chỉ 100 nên bạn phải chọn hướng đi.";

export const START_STEPS = [
  { t: "Nhấn phím O (mặc định) để mở Cây kỹ năng. Đổi phím trong Điều khiển, mục Cây kỹ năng bị động." },
  { t: "Kiếm điểm: bấm nút Mua điểm kỹ năng để đổi kinh nghiệm, dùng Cuộn giấy Trí tuệ, hoặc nhận từ Skill Tree MKP khi gây sát thương lên quái." },
  { t: "Mở nút gốc của cây bạn chọn: Nhà giả kim chế Giá nấu thuốc, Đầu bếp chế Lò nung, Thợ săn chế Cung, mỗi thứ ít nhất một lần." },
  { t: "Rê chuột vào nút để đọc chú giải. Dòng Yêu cầu cho biết thống kê bạn cần đạt; dòng Giới hạn cho biết điều kiện dùng." },
  { t: "Chọn nút bắt đầu rồi đi theo đường nối tới nút đích. Muốn học nút xa phải học các nút nằm trên đường." },
  { t: "Bấm Xác nhận để chốt, hoặc Hủy để bỏ các nút vừa chọn. Chọn nhầm thì dùng Cuộn giấy Lãng quên để đặt lại." },
];

export const POINTS = [
  { t: "Đổi kinh nghiệm", d: "Điểm đầu 15 XP, điểm cuối 1400 XP, chi phí tăng dần ở giữa. Server có thể tắt hoặc đổi." },
  { t: "Cuộn giấy Trí tuệ", d: "Dùng một lần để nhận ngay 1 điểm kỹ năng. Mod không có công thức chế tạo cuộn này." },
  { t: "Skill Tree MKP", d: "Mod phụ cộng 1 điểm mỗi khi tích đủ sát thương gây ra: 100 cho điểm đầu và thêm 10 sau mỗi điểm." },
  { t: "Lệnh quản trị", d: "Quản trị viên có thể cấp điểm hoặc đặt lại bằng lệnh /skilltree." },
];

export const TREES = {
  alchemist: {
    tagline: "Thuốc, độc, hiệu ứng và phép thuật",
    play: "Hợp người ném thuốc, dùng độc và phép. Kỹ năng thưởng hồi máu theo giây, bắn thêm đạn khi cầm thuốc ném, và tăng sát thương theo số hiệu ứng xấu trên kẻ địch.",
    milestones: [
      { label: "Giết nhện", list: "1, 3, 9, 27 con" },
      { label: "Uống thuốc", list: "3, 15, 45, 90 lần" },
      { label: "Ném thuốc", list: "1, 9, 30, 60 lần" },
      { label: "Chịu sát thương", list: "200, 400, 600, 1000 điểm" },
    ],
    picks: [
      { n: 15, why: "Hồi 2% máu tối đa mỗi giây, nền sống sót của cả cây." },
      { n: 14, why: "Cho độc giết được mục tiêu." },
      { n: 32, why: "Độc tác động cả lên quái miễn nhiễm độc." },
      { n: 56, why: "Hồi 10 điểm máu mỗi 10 giây khi đang có ít nhất 3 hiệu ứng có lợi." },
      { n: 58, why: "Tăng sát thương theo số hiệu ứng có hại trên kẻ địch." },
      { n: 60, why: "Sát thương độc +70%, nút cuối của nhánh độc." },
    ],
    note: "Bắn thêm đạn khi cầm thuốc đi kèm giảm 15 đến 20% sát thương đạn, và Quá liều đổi thời gian hiệu ứng có lợi gấp đôi lấy tốc độ uống thuốc giảm một nửa.",
  },
  cook: {
    tagline: "Tay không, ăn uống và câu cá",
    play: "Hợp người đánh tay không. Kỹ năng biến đồ ăn thành hồi máu, Sức mạnh và Tăng máu, thưởng sát thương, chí mạng và tốc độ cho đòn tay không, cộng kinh nghiệm và chiến lợi phẩm câu cá.",
    milestones: [
      { label: "Nấu Bò nướng", list: "5, 15, 45, 150 lần" },
      { label: "Nấu Cá tuyết nướng", list: "5, 15, 45, 150 lần" },
      { label: "Làm Bánh mì", list: "5, 15, 45, 150 lần" },
    ],
    picks: [
      { n: 19, why: "Máu tối đa +10, cần làm Bánh mì 150 lần." },
      { n: 32, why: "Sát thương tay không +5, đổi lấy tốc độ đánh -75%." },
      { n: 36, why: "Hồi 5 điểm máu khi hạ mục tiêu." },
      { n: 57, why: "Nhận Tăng máu 180 giây mỗi khi ăn." },
      { n: 59, why: "Hồi máu nhận vào +20% khi có hiệu ứng No bụng." },
      { n: 60, why: "Sát thương chí mạng +50% khi đánh tay không." },
    ],
    note: "Điều kiện tay không nghĩa là không cầm vật phẩm. Nhiều nút của cây giảm tốc độ đi khi ăn; các nút đó là cầu nối tới nút mạnh phía sau.",
  },
  hunter: {
    tagline: "Cung, giáp da và chiến lợi phẩm",
    play: "Hợp cung thủ mặc đủ giáp da. Kỹ năng thưởng Giáp, thu hồi mũi tên, tốc độ đạn, né đòn bắn và nhân đôi đồ rơi từ quái hoặc rương.",
    milestones: [
      { label: "Chế Cung", list: "10, 25, 75, 250 lần" },
      { label: "Chế Áo giáp da", list: "1, 2, 3, 4 lần" },
      { label: "Hạ quái", list: "10, 50, 100, 400 con" },
    ],
    picks: [
      { n: 15, why: "Thu hồi mũi tên +80%." },
      { n: 19, why: "Tốc độ đạn +25%, đổi lấy sát thương đạn -5%." },
      { n: 35, why: "Kinh nghiệm giết quái +35%." },
      { n: 56, why: "Nhận thêm 10% vật phẩm từ rương." },
      { n: 60, why: "Giảm 15% sát thương đạn nhận vào khi mặc đủ giáp da." },
      { n: 58, why: "Giảm 95% sát thương rơi khi mặc đủ giáp da." },
    ],
    note: "Hầu hết bonus phòng thủ chỉ hoạt động khi bạn mặc đủ bộ 4 món giáp da, nên cây này không đi cùng giáp Kim cương hay Netherite.",
  },
};

export const ITEMS = [
  {
    id: "skilltree:workbench", role: "Khối chế tạo",
    use: "Bàn chế tạo nâng cao dùng cho ba loại công thức: tẩm độc vũ khí (tối đa 20 lần dùng), trộn thuốc và nâng cấp chỉ số vật phẩm. Các công thức tẩm độc và trộn thuốc đánh dấu cần kỹ năng mở khóa; dữ liệu mod đi kèm không có kỹ năng nào mở chúng, nên chúng chỉ dùng được nếu gói có datapack bổ sung.",
    how: "Chế tạo: hàng trên 3 Thỏi sắt, hàng giữa Thỏi vàng, Bàn rèn, Thỏi vàng, hàng dưới 3 Thỏi đồng.",
  },
  {
    id: "skilltree:wisdom_scroll", role: "Vật phẩm dùng một lần",
    use: "Cuộn giấy Trí tuệ ban cho bạn một điểm kỹ năng bị động ngay khi dùng.",
    how: "Mod không có công thức chế tạo. Nhận từ phần thưởng của gói hoặc do quản trị viên cấp.",
  },
  {
    id: "skilltree:amnesia_scroll", role: "Vật phẩm đặt lại",
    use: "Cuộn giấy Lãng quên đặt lại cây kỹ năng bị động. Chú giải cho biết đúng phần trăm điểm bạn sẽ mất; mặc định là 20%, phần còn lại được hoàn để phân bổ lại.",
    how: "Mặc định Rồng Ender có thể rơi cuộn này. Server có thể tắt tùy chọn rơi hoặc đổi tỉ lệ mất điểm.",
  },
  {
    id: "skilltree:effect/liquid_fire", role: "Hiệu ứng",
    use: "Lửa lỏng là hiệu ứng trạng thái do mod đăng ký. Tác dụng chi tiết không có trong dữ liệu mod đi kèm.",
    how: "Chưa có nguồn gây hiệu ứng này trong các cây kỹ năng hiện tại.",
  },
];

export const CONFIG = [
  { k: "Maximum skill points", d: "Điểm kỹ năng tối đa", v: "100" },
  { k: "First skill point cost", d: "Kinh nghiệm cho điểm đầu", v: "15 XP" },
  { k: "Last skill point cost", d: "Kinh nghiệm cho điểm cuối", v: "1400 XP" },
  { k: "Use skill points costs array", d: "Đặt chi phí riêng cho từng điểm", v: "Tắt" },
  { k: "Enable experience exchange", d: "Cho phép đổi XP lấy điểm", v: "Bật" },
  { k: "Amnesia scroll penalty", d: "Phần trăm điểm mất khi đặt lại", v: "20%" },
  { k: "Drop amnesia scrolls from the Ender Dragon", d: "Rồng Ender rơi Cuộn Lãng quên", v: "Bật" },
  { k: "Show chat messages", d: "Thông báo chat khi nhận điểm", v: "Bật" },
];

export const MKP = {
  intro: "Skill Tree MKP (Mob Kill Points) cộng điểm kỹ năng cho Passive Skill Tree dựa trên tổng sát thương bạn gây ra lên quái. Mod không thêm vật phẩm hay khối nào, chỉ thêm thuộc tính và file cấu hình.",
  rules: [
    { k: "Ngưỡng đầu", v: "100 sát thương cho 1 điểm (MinRampUpValue)." },
    { k: "Tăng dần", v: "Mỗi điểm sau cần thêm 10 sát thương (RampUpDamage), dừng ở 1 tỉ." },
    { k: "Điểm mỗi lần", v: "1 điểm mỗi lần đủ ngưỡng." },
    { k: "Chết", v: "Không mất tiến độ (ResetOnDeath tắt mặc định)." },
    { k: "Điểm tặng ban đầu", v: "0 (DefaultPoints)." },
    { k: "Hệ số quái", v: "MobMultipliers cho phép đặt hệ số riêng cho từng loại quái." },
  ],
  attrs: ["Sát thương gây ra", "Điểm", "Hệ số nhân", "Tăng dần", "Sát thương tăng dần"],
};

export const MISTAKES = [
  { t: "Rải điểm khắp ba cây", d: "100 điểm không đủ để hoàn thiện nhiều cây. Chọn một cây gốc rồi chỉ lấy vài nút mạnh ở cây thứ hai." },
  { t: "Quên mặc đủ giáp da", d: "Cây Thợ săn chỉ cho Giáp, né và giảm sát thương khi bạn mặc đủ giáp da. Mặc lẫn món khác là mất bonus." },
  { t: "Đổi XP vội", d: "Chi phí mỗi điểm tăng dần. Lên kế hoạch trước, vì đặt lại cây mất một phần điểm." },
  { t: "Bỏ qua dòng Yêu cầu", d: "Nút bị khóa là do thống kê, không phải do thiếu điểm. Xem Yêu cầu của nút để biết cần chế hay giết bao nhiêu." },
  { t: "Không đọc đánh đổi", d: "Vài nút giảm tốc độ hoặc sát thương để lấy bonus lớn. Đọc đủ các dòng hiệu ứng trước khi chốt." },
];
