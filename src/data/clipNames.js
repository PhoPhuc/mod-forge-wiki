const SKIP = new Set(["leviathan","guardian","ignis","crab","coral","golem","deepling","brute","baby","coboleton","lionfish","modern","remnant","watcher","ender","animation","aniamation","aniamtion","the","re","me","from","effect","mine"]);
const HEAD = {
  idle:"đứng yên", walk:"đi bộ", attack:"tấn công", smash:"đập", swing:"vung", death:"chết", sleep:"ngủ", awake:"thức giấc", awaken:"thức tỉnh",
  phase:"chuyển pha", fire:"bắn lửa", shoot:"bắn", shot:"bắn", stun:"choáng", stunned:"choáng", roar:"gầm", bite:"cắn", charge:"lao tới",
  rush:"xông tới", rushing:"xông tới", jump:"nhảy", leap:"nhảy vồ", stomp:"giậm", melee:"cận chiến", magic:"phép thuật", laser:"tia laser",
  deathlaser:"tia tử thần", blast:"nổ", blackhole:"hố đen", blade:"lưỡi kiếm", blind:"làm mù", bone:"xương", breath:"hơi thở", break:"phá vỡ",
  bullet:"đạn", burrow:"chui đất", burst:"bùng nổ", cast:"niệm phép", check:"húc", shoulder:"vai", chest:"rương", open:"mở", close:"đóng",
  combo:"liên hoàn", counter:"phản đòn", cross:"chéo", dance:"múa", desent:"hạ xuống", destruction:"hủy diệt", dimension:"không gian",
  drain:"hút", earth:"đất", earthquake:"động đất", emerge:"trồi lên", end:"kết thúc", fall:"rơi", fallen:"gục", fang:"nanh", finish:"kết liễu",
  flare:"pháo sáng", grab:"tóm", grapple:"móc", ground:"mặt đất", guard:"đỡ đòn", headbutt:"húc đầu", hit:"đánh", hold:"giữ", hug:"ôm",
  ink:"phun mực", jaw:"hàm", kick:"đá", launch:"phóng", load:"nạp", reload:"nạp đạn", loop:"lặp", missile:"tên lửa", mixer:"máy xay",
  off:"tắt", operation:"vận hành", overpower:"áp đảo", parrying:"gạt đòn", pierce:"đâm xuyên", poked:"chọc", portal:"cổng", pounce:"vồ",
  prepare:"chuẩn bị", rage:"cuồng nộ", rocketpunch:"đấm tên lửa", roll:"lăn", rune:"phù văn", sand:"cát", serpent:"rắn", shield:"khiên",
  shudders:"rùng mình", sit:"ngồi", slash:"chém", spawn:"triệu hồi", spike:"gai", spin:"xoay", stab:"đâm", start:"bắt đầu", storm:"bão",
  strike:"giáng", swipe:"quét", sword:"kiếm", tail:"đuôi", take:"hạ", throw:"ném", trident:"đinh ba", ultimate:"tối thượng", uppercut:"móc ngược",
  upperslash:"chém ngược", void:"hư không", whips:"quất", x:"chữ X", anchor:"neo", ash:"tro", back:"lùi", backstep:"lùi bước", abyss:"vực thẳm",
  tentacle:"xúc tu", air:"trên không", and:"và", in:"vào", dance2:"múa",
};
const MOD = { left:"trái", right:"phải", l:"trái", r:"phải", upper:"trên", lower:"dưới", horizontal:"ngang", small:"nhỏ", strong:"mạnh", fast:"nhanh", double:"đôi", long:"dài", three:"ba", reinforced:"tăng cường", soul:"hồn", berserk:"cuồng chiến", basic:"cơ bản", extra:"thêm", alt:"phụ", mass:"hàng loạt", flying:"bay", down:"xuống" };

export function clipLabel(key) {
  const heads = [], mods = [];
  for (const raw of key.split("_")) {
    const m = raw.match(/^([a-z]+)(\d+)$/);
    const w = m ? m[1] : raw, n = m ? m[2] : "";
    if (/^\d+$/.test(raw)) { mods.push(raw); continue; }
    if (SKIP.has(w)) { if (n) mods.push(n); continue; }
    if (MOD[w]) mods.push(MOD[w]); else heads.push(HEAD[w] || w);
    if (n) mods.push(n);
  }
  const s = [...heads, ...mods].join(" ").trim() || key;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
