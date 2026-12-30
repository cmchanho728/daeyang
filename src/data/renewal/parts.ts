// 리뉴얼 샘플(/renewal/)용 부품 데이터.
// 카탈로그 부품번호(101, 301 …)를 그대로 키로 쓴다. 같은 데이터로 홈페이지 팝업과
// 새 카탈로그 페이지를 함께 만드는 것을 목표로 한 단일 원본(single source)이다.
// 사양 값은 현재 종이 카탈로그(대양상사 판) 기준이다. 기존 사이트 데이터와 다른 값이 있으면
// 확인 후 이 파일 한 곳만 고친다.
import { baseUrl } from "../products/base";

export type Line = "1" | "3" | "5";

/** 재질. 부품번호가 같고 재질만 다른 제품은 한 창 안에서 고른다 (FC=주물) */
export type Material = "FC" | "SUS" | "STEEL";

export interface Part {
  no: string;
  line: Line;
  cat: string;
  name: string;
  en: string;
  desc: string;
  /** 첫 장이 목록 카드에 쓰이는 대표 사진 */
  images: string[];
  /** images와 같은 순서의 설명. label은 구경 등, mat은 사진 속 제품의 재질 */
  imageInfo?: { label?: string; mat?: Material }[];
  /** 고를 수 있는 재질. 부품번호가 다르면 옵션으로 묶지 않고 별도 제품으로 둔다. */
  materials?: Material[];
  specs: [string, string][];
  /** 외관도(치수 도면). label은 크기 표기 등 */
  drawings?: { src: string; label?: string }[];
  /** 분뇨차 배관도 번호 */
  diagram?: number;
  /** 현재 카탈로그 쪽 번호 */
  page: number;
  related?: string[];
  popular?: boolean;
}

export const lines: Record<Line, { name: string; en: string; code: string; color: string }> = {
  "1": { name: "분뇨차", en: "Vacuum Lorry", code: "1xx", color: "var(--line-1)" },
  "3": { name: "유조차", en: "Tank Lorry", code: "3xx", color: "var(--line-3)" },
  "5": { name: "패킹·소모품", en: "Packing", code: "5xx", color: "var(--line-5)" },
};

const img = (file: string) => `${baseUrl}renewal/parts/${file}`;
// 외관도는 기존 홈페이지 이미지(public/products/...)를 그대로 쓴다
const dwg = (path: string, label?: string) => ({ src: `${baseUrl}products/${path}`, label });

export const parts: Part[] = [
  {
    no: "101", line: "1", cat: "진공펌프", name: "10L 대용량 진공펌프 (정회전)", en: "10L High Capacity Vacuum Pump (standard rotation)",
    desc: "좁은 공간에 2대 달던 펌프를 1대로 대체해 같은 성능을 냅니다. 분뇨·오수 처리 차량용 고진공 펌프.",
    images: [img("101-n.webp"), img("101-b.jpg")], imageInfo: [{}, { label: "내부 구조" }],
    drawings: [dwg("pump/pump-vacuum-10l-outer.jpg")],
    specs: [["회전수", "400–500 rpm"], ["크기 (L×W×H)", "817 × 276 × 283 mm"], ["무게", "141 kg"]],
    diagram: 11, page: 6, related: ["121", "140", "143"], popular: true,
  },
  {
    no: "102", line: "1", cat: "진공펌프", name: "10L 대용량 진공펌프 (역회전)", en: "10L High Capacity Vacuum Pump (reverse rotation)",
    desc: "좁은 공간에 2대 달던 펌프를 1대로 대체해 같은 성능을 냅니다. 분뇨·오수 처리 차량용 고진공 펌프.",
    images: [img("101-n.webp"), img("101-b.jpg")], imageInfo: [{}, { label: "내부 구조" }],
    drawings: [dwg("pump/pump-vacuum-10l-outer.jpg")],
    specs: [["회전수", "400–500 rpm"], ["크기 (L×W×H)", "817 × 276 × 283 mm"], ["무게", "141 kg"]],
    diagram: 11, page: 6, related: ["121", "140", "143"],
  },
  {
    no: "103", line: "1", cat: "진공펌프", name: "8L 대용량 진공펌프 (정회전)", en: "8L High Capacity Vacuum Pump (standard rotation)",
    desc: "10L보다 짧은 차체에 맞춘 대용량 진공펌프.",
    images: [img("103-n.webp")],
    drawings: [dwg("pump/pump-vacuum-8l-outer.jpg")],
    specs: [["회전수", "400–500 rpm"], ["크기 (L×W×H)", "678 × 276 × 283 mm"], ["무게", "111 kg"]],
    diagram: 11, page: 6, related: ["121", "140"],
  },
  {
    no: "104", line: "1", cat: "진공펌프", name: "8L 대용량 진공펌프 (역회전)", en: "8L High Capacity Vacuum Pump (reverse rotation)",
    desc: "10L보다 짧은 차체에 맞춘 대용량 진공펌프.",
    images: [img("103-n.webp")],
    drawings: [dwg("pump/pump-vacuum-8l-outer.jpg")],
    specs: [["회전수", "400–500 rpm"], ["크기 (L×W×H)", "678 × 276 × 283 mm"], ["무게", "111 kg"]],
    diagram: 11, page: 6, related: ["121", "140"],
  },
  {
    no: "110", line: "1", cat: "진공펌프", name: "5L 진공펌프 (장축)", en: "Vacuum Pump 5L/rev (long shaft)",
    desc: "인분·폐수 처리 차량용 고진공 정밀 펌프.",
    images: [img("110-n.webp")],
    drawings: [dwg("vc/pump/5l-long-outer.jpg")],
    specs: [["회전수", "400–500 rpm"], ["크기 (L×W×H)", "537 × 285 × 265 mm"], ["무게", "76 kg"]],
    diagram: 11, page: 6, related: ["122", "140"],
  },
  {
    no: "111", line: "1", cat: "진공펌프", name: "5L 진공펌프 (단축)", en: "Vacuum Pump 5L/rev (short shaft)",
    desc: "인분·폐수 처리 차량용 고진공 정밀 펌프.",
    images: [img("111-n.webp")],
    specs: [["회전수", "400–500 rpm"], ["크기 (L×W×H)", "485 × 285 × 265 mm"], ["무게", "76 kg"]],
    diagram: 11, page: 6, related: ["122", "140"],
  },
  {
    no: "112", line: "1", cat: "진공펌프", name: "5L 진공펌프 (단축 역회전)", en: "Vacuum Pump 5L/rev (short shaft, reverse)",
    desc: "인분·폐수 처리 차량용 고진공 정밀 펌프.",
    images: [img("112-n.webp")],
    drawings: [dwg("vc/pump/5l-ccw-outer.jpg")],
    specs: [["회전수", "400–500 rpm"], ["크기 (L×W×H)", "485 × 285 × 265 mm"], ["무게", "76 kg"]],
    diagram: 11, page: 6, related: ["122", "140"],
  },
  {
    no: "113", line: "1", cat: "진공펌프", name: "3L 진공펌프 (장축)", en: "Vacuum Pump 3L/rev (long shaft)",
    desc: "소형 차량용 고진공 정밀 펌프.",
    images: [img("113-n.webp")],
    drawings: [dwg("pump/pump-vacuum-3l-outer.jpg")],
    specs: [["회전수", "500–600 rpm"], ["크기 (L×W×H)", "500 × 280 × 245 mm"], ["무게", "56 kg"]],
    diagram: 11, page: 6, related: ["122"],
  },
  {
    no: "114", line: "1", cat: "진공펌프", name: "3L 진공펌프 (단축)", en: "Vacuum Pump 3L/rev (short shaft)",
    desc: "소형 차량용 고진공 정밀 펌프.",
    images: [img("113-n.webp")],
    drawings: [dwg("vc/pump/5l-cw-outer.jpg"), dwg("pump/pump-vacuum-3l-outer.jpg")],
    specs: [["회전수", "500–600 rpm"], ["크기 (L×W×H)", "478 × 280 × 245 mm"], ["무게", "56 kg"]],
    diagram: 11, page: 6, related: ["122"],
  },
  {
    no: "115", line: "1", cat: "진공펌프", name: "3L 진공펌프 (단축 역회전)", en: "Vacuum Pump 3L/rev (short shaft, reverse)",
    desc: "소형 차량용 고진공 정밀 펌프.",
    images: [img("113-n.webp")],
    drawings: [dwg("pump/pump-vacuum-3l-outer.jpg")],
    specs: [["회전수", "500–600 rpm"], ["크기 (L×W×H)", "478 × 280 × 245 mm"], ["무게", "56 kg"]],
    diagram: 11, page: 6, related: ["122"],
  },
  {
    no: "121", line: "1", cat: "밸브", name: '2½" 사방밸브 (원형)', en: '2½" Four-way Valve (round)',
    desc: "탱크 내부 공기를 흡입·배출·대기압 모드로 전환합니다.",
    images: [img("121-n.webp"), img("121-a.jpg")], imageInfo: [{ mat: "SUS" }, { mat: "FC" }], materials: ["FC", "SUS"],
    drawings: [dwg("vc/valve/4way-65a-outer.jpg", '65A (2½")')],
    specs: [["규격", '2½"'], ["크기 (L×W×H)", "200 × 187 × 350 mm"], ["무게", "17 kg"], ["재질", "FC, SUS"]],
    diagram: 6, page: 7, related: ["101", "102", "140"], popular: true,
  },
  {
    no: "122", line: "1", cat: "밸브", name: '2" 사방밸브 (사각)', en: '2" Four-way Valve (square)',
    desc: "탱크 내부 공기를 흡입·배출·대기압 모드로 전환합니다.",
    images: [img("122-n.webp")],
    drawings: [dwg("vc/valve/4way-50a-outer.jpg", '50A (2")')],
    specs: [["규격", '2"'], ["크기 (L×W×H)", "166 × 140 × 247 mm"], ["무게", "8.9 kg"], ["재질", "FC"]],
    diagram: 6, page: 7, related: ["110", "111", "113", "114"],
  },
  {
    no: "125", line: "1", cat: "맨홀", name: "메인맨홀", en: "Main Manhole",
    desc: "탱크 안 액체가 오일 순환 배관으로 넘어오는 것을 막습니다.",
    images: [img("125-n.webp"), img("125-sus.webp")], imageInfo: [{ mat: "FC" }, { mat: "SUS" }], materials: ["FC", "SUS"],
    drawings: [dwg("vc/etc/manhole-outer.jpg")],
    specs: [["재질", "FC, SUS"]],
    diagram: 3, page: 7, related: ["159", "161", "155", "550", "585", "587"],
  },
  {
    no: "130", line: "1", cat: "밸브", name: "이방밸브 호스꽂이 타입", en: "Two-way Valve (hose type)",
    desc: "탱크 안팎 물질의 통로이자 차단 밸브. 볼을 스테인리스로 해 마모와 부식을 줄였습니다.",
    images: [img("130-80a.webp"), img("130-65a.webp")], imageInfo: [{ label: '80A (3")' }, { label: '65A (2½")' }],
    drawings: [dwg("vc/valve/2way-65-outer.jpg", '65A (2½")'), dwg("vc/valve/2way-80-outer.jpg", '80A (3")')],
    specs: [["규격", '3", 2½"']],
    diagram: 15, page: 8,
  },
  {
    no: "140", line: "1", cat: "밸브", name: "체크밸브", en: "Check Valve",
    desc: "펌프가 돌 때 오일과 공기의 역류를 막습니다.",
    images: [img("140.jpg")],
    drawings: [dwg("vc/valve/check-50-outer.jpg")],
    specs: [["36M", "Ø130 × 69L, 4홀"], ["50M", "Ø140 × 69L, 4홀"], ["80M", "Ø160 × 82L, 6홀"]],
    diagram: 10, page: 8, related: ["101", "150", "590"],
  },
  {
    no: "143", line: "1", cat: "오일계통", name: "오일통", en: "Oil Sump",
    desc: "펌프에 공급할 적정 오일량을 저장합니다.",
    images: [img("143-65a.webp"), img("143-50a.webp"), img("143-sus.webp")], imageInfo: [{ label: '65A (2½")', mat: "FC" }, { label: '50A (2")', mat: "FC" }, { label: '65A (2½")', mat: "SUS" }], materials: ["FC", "SUS"],
    drawings: [dwg("vc/etc/oiltank-65a-outer.jpg", '65A (2½")'), dwg("vc/etc/oiltank-50a-outer.jpg", '50A (2")')],
    specs: [["규격", '대 2½" 배관용 / 소 2" 배관용'], ["재질", "FC, SUS"]],
    diagram: 13, page: 9, related: ["147", "101", "580"],
  },
  {
    no: "147", line: "1", cat: "오일계통", name: "오일여과기", en: "Oil Filter",
    desc: "펌프에서 나온 공기와 오일을 분리해 오일만 오일통으로 보냅니다.",
    images: [img("147.jpg"), img("147-50a.webp")], imageInfo: [{ label: '65A (2½")', mat: "FC" }, { label: '50A (2")', mat: "FC" }], materials: ["FC", "SUS"],
    drawings: [dwg("vc/etc/oilfilter-65a-outer.jpg", '65A (2½")'), dwg("vc/etc/oilfilter-50a-outer.jpg", '50A (2")')],
    specs: [["규격", '대 2½" 배관용 / 소 2" 배관용'], ["재질", "FC, SUS"]],
    diagram: 12, page: 9, related: ["143"],
  },
  {
    no: "150", line: "1", cat: "오일계통", name: "에어크리너", en: "Air Cleaner",
    desc: "탱크 액체나 펌프 오일이 넘칠 때 눈으로 확인하는 장치.",
    images: [img("150-65a.webp"), img("150-50a.webp"), img("150-sus.webp")], imageInfo: [{ label: '65A (2½")', mat: "FC" }, { label: '50A (2")', mat: "FC" }, { label: '65A (2½")', mat: "SUS" }], materials: ["FC", "SUS"],
    drawings: [dwg("vc/etc/airclean-65a-outer.jpg", '65A (2½")'), dwg("vc/etc/airclean-50a-outer.jpg", '50A (2")')],
    specs: [["규격", '대 2½" 배관용 / 소 2" 배관용'], ["재질", "FC, SUS"]],
    diagram: 9, page: 9, related: ["140", "581"],
  },
  {
    no: "152", line: "1", cat: "맨홀", name: "뒷맨홀", en: "Rear Manhole",
    desc: "탱크 내부 수리·검사용 뚜껑.",
    images: [img("152.jpg")],
    drawings: [dwg("vc/etc/backmanhole-outer.jpg")],
    specs: [["규격", "Ø500"]],
    diagram: 18, page: 10,
  },
  {
    no: "155", line: "1", cat: "밸브", name: "분뇨차 안전밸브", en: "Safety Valve",
    desc: "탱크 압력이 0.9–1.2 kg/㎠ 이상 올라가지 않게 유지합니다.",
    images: [img("155.jpg")],
    drawings: [dwg("vc/valve/safety-outer.jpg")],
    specs: [["설정 압력", "0.9–1.2 kg/㎠"]],
    diagram: 2, page: 10, related: ["125"], popular: true,
  },
  {
    no: "157", line: "1", cat: "기타", name: "탈취기", en: "Deodorizer",
    desc: "흡입할 때 탱크 내부 냄새를 제거합니다.",
    images: [img("157-n.webp")],
    specs: [["규격", '대 2½" / 소 2"']],
    diagram: 8, page: 10,
  },
  { no: "159", line: "1", cat: "맨홀", name: "맨홀 볼", en: "Manhole Ball", desc: "액체가 차오르면 떠올라 흡입구를 막는 볼.", images: [img("159.jpg")], specs: [], diagram: 5, page: 11, related: ["161", "125", "586"] },
  { no: "161", line: "1", cat: "맨홀", name: "맨홀 볼통", en: "Manhole Ball Cage", desc: "메인맨홀 아래 볼이 들어가는 통.", images: [img("161.jpg")], specs: [], diagram: 4, page: 11, related: ["159", "125"] },
  { no: "165", line: "1", cat: "기타", name: "진공 압력게이지", en: "Compound Gauge", desc: "탱크 진공·압력 상태를 표시합니다.", images: [img("165.jpg")], specs: [], diagram: 14, page: 11 },
  { no: "182", line: "1", cat: "조인트", name: "78mm 등속조인트", en: "78mm CV Joint", desc: "PTO와 펌프를 잇는 드라이브 샤프트용 조인트.", images: [img("182.jpg")], specs: [], diagram: 19, page: 11, related: ["183"] },
  { no: "183", line: "1", cat: "조인트", name: "일반 등속조인트", en: "CV Joint", desc: "PTO와 펌프를 잇는 드라이브 샤프트용 조인트.", images: [img("183.jpg")], specs: [], diagram: 19, page: 11, related: ["182"] },

  {
    no: "301", line: "3", cat: "기어펌프", name: '4" 기어펌프 1000 (바이패스 내장)', en: 'Gear Pump 1000 (4") with Built-in Bypass',
    desc: "한 쌍의 헬리컬 기어가 돌며 유체를 흡입·배출합니다. 바이패스(안전밸브) 내장형입니다.",
    images: [img("301-a.jpg")],
    drawings: [dwg("tl/pump/1000-bypass-outer.jpg")],
    specs: [["회전수", "600 rpm"], ["크기 (L×W×H)", "278 × 338 × 614 mm"], ["무게", "103 kg"]],
    diagram: 1, page: 14, related: ["310", "334", "340"],
  },
  {
    no: "302", line: "3", cat: "기어펌프", name: '4" 기어펌프 1000 (일반)', en: 'Gear Pump 1000 (4")',
    desc: "한 쌍의 헬리컬 기어가 돌며 유체를 흡입·배출합니다.",
    images: [img("302-n.webp"), img("302.jpg")], imageInfo: [{ mat: "SUS" }, { mat: "FC" }], materials: ["FC", "SUS"],
    drawings: [dwg("tl/pump/1000-outer.jpg")],
    specs: [["회전수", "600 rpm"], ["크기 (L×W×H)", "278 × 338 × 520 mm"], ["무게", "99 kg"], ["재질", "FC, SUS"]],
    diagram: 1, page: 14, related: ["310", "334", "340"], popular: true,
  },
  {
    no: "303", line: "3", cat: "기어펌프", name: '3" 기어펌프 600', en: 'Gear Pump 600 (3")',
    desc: "한 쌍의 헬리컬 기어가 돌며 유체를 흡입·배출합니다.",
    images: [img("303-n.webp")], imageInfo: [{ mat: "FC" }], materials: ["FC", "SUS"],
    drawings: [dwg("tl/pump/600-outer.jpg")],
    specs: [["회전수", "600 rpm"], ["크기 (L×W×H)", "250 × 284 × 378 mm"], ["무게", "50 kg"], ["재질", "FC, SUS"]],
    diagram: 1, page: 14, related: ["312"],
  },
  {
    no: "305", line: "3", cat: "기어펌프", name: '2" 기어펌프 300 (바이패스 내장)', en: 'Gear Pump 300 (2") with Built-in Bypass',
    desc: "한 쌍의 헬리컬 기어가 돌며 유체를 흡입·배출합니다. 바이패스(안전밸브) 내장형입니다.",
    images: [img("305-n.webp")],
    drawings: [dwg("tl/pump/300-bypass-outer.jpg")],
    specs: [["회전수", "600 rpm"], ["크기 (L×W×H)", "230 × 276 × 390 mm"], ["무게", "41 kg"]],
    diagram: 1, page: 14, related: ["314"],
  },
  {
    no: "306", line: "3", cat: "기어펌프", name: '2" 기어펌프 300 (일반)', en: 'Gear Pump 300 (2")',
    desc: "한 쌍의 헬리컬 기어가 돌며 유체를 흡입·배출합니다.",
    images: [img("306-n.webp")],
    drawings: [dwg("tl/pump/300-outer.jpg")],
    specs: [["회전수", "600 rpm"], ["크기 (L×W×H)", "230 × 276 × 283 mm"], ["무게", "34 kg"]],
    diagram: 1, page: 14, related: ["314"],
  },
  {
    no: "308", line: "3", cat: "기어펌프", name: '1½" 기어펌프 200', en: 'Gear Pump 200 (1½")',
    desc: "바이패스 내장형 소형 기어펌프.",
    images: [img("308-n.webp")],
    drawings: [dwg("tl/pump/200-outer.jpg")],
    specs: [["회전수", "600 rpm"], ["크기 (L×W×H)", "200 × 230 × 334 mm"], ["무게", "25 kg"]],
    diagram: 1, page: 14,
  },
  { no: "310", line: "3", cat: "밸브", name: '3" 사방밸브', en: '3" Four-way Valve', desc: "흡입·배출·정지·중력 모드로 유체를 조작합니다.", images: [img("310-n.webp"), img("310.jpg")], imageInfo: [{ mat: "SUS" }, { mat: "FC" }], materials: ["FC", "SUS"], drawings: [dwg("tl/valve/4way-80-outer.jpg", '80A (3")')], specs: [["규격", '3"'], ["재질", "SUS, FC"]], diagram: 2, page: 15, related: ["301", "302"] },
  { no: "312", line: "3", cat: "밸브", name: '2½" 사방밸브', en: '2½" Four-way Valve', desc: "흡입·배출·정지·중력 모드로 유체를 조작합니다.", images: [img("312-n.webp"), img("312.jpg")], imageInfo: [{ mat: "SUS" }, { mat: "FC" }], materials: ["FC", "SUS"], drawings: [dwg("tl/valve/4way-65-outer.jpg", '65A (2½")')], specs: [["규격", '2½"'], ["재질", "SUS, FC"]], diagram: 2, page: 15, related: ["303"] },
  { no: "314", line: "3", cat: "밸브", name: '2" 사방밸브', en: '2" Four-way Valve', desc: "흡입·배출·정지·중력 모드로 유체를 조작합니다.", images: [img("314-n.webp")], drawings: [dwg("tl/valve/4way-50-outer.jpg", '50A (2")')], specs: [["규격", '2"'], ["재질", "FC"]], diagram: 2, page: 15, related: ["305", "306"] },
  { no: "320", line: "3", cat: "밸브", name: "이방밸브", en: "Two-way Valve", desc: "탱크 안팎 물질의 통로이자 배출·차단 밸브.", images: [img("320-n.webp"), img("320.jpg")], imageInfo: [{ mat: "SUS" }, { mat: "FC" }], materials: ["FC", "SUS"], drawings: [dwg("tl/valve/2way-80-outer.jpg", '80A (3")'), dwg("tl/valve/2way-50-outer.jpg", '50A (2")')], specs: [["규격", '3" (주물, SUS), 2" (주물)'], ["재질", "FC, SUS"]], diagram: 3, page: 15 },
  { no: "325", line: "3", cat: "밸브", name: "보텀밸브", en: "Bottom Valve", desc: "탱크 안팎 물질을 흡입·배출·차단합니다. 비상시 여러 칸을 한 번에 차단합니다.", images: [img("325-n.webp")], imageInfo: [{ mat: "FC" }], materials: ["FC", "SUS"], drawings: [dwg("tl/valve/bottom-80-outer.jpg", '80A (3")')], specs: [["규격", '2", 3"'], ["재질", "FC, SUS"]], diagram: 4, page: 16, related: ["344"], popular: true },
  { no: "330", line: "3", cat: "밸브", name: "레버식 보텀밸브", en: "Lever Type Bottom Valve", desc: "탱크 밑면에 달고 와이어로 이어 레버로 여닫습니다.", images: [img("330.jpg")], specs: [["규격", '2", 2½"'], ["재질", "FC"]], diagram: 4, page: 16 },
  { no: "332", line: "3", cat: "밸브", name: "메인밸브", en: "Main Valve", desc: "탱크 안팎 물질을 흡입·배출·차단합니다.", images: [img("332.jpg")], imageInfo: [{ mat: "FC" }], materials: ["FC", "SUS"], specs: [["규격", '3"'], ["재질", "FC, SUS"]], page: 16, related: ["344"] },
  { no: "334", line: "3", cat: "기타", name: "Y-스트레이너", en: "Y-Strainer", desc: "펌프로 들어가는 이물질을 걸러 줍니다.", images: [img("334-80a.webp"), img("334-65a.webp")], imageInfo: [{ label: '80A (3")' }, { label: '65A (2½")' }], specs: [["규격", '3", 2½"'], ["재질", "FC"]], diagram: 5, page: 16, related: ["301", "302"] },
  { no: "340", line: "3", cat: "밸브", name: "유조차 안전밸브", en: 'Safety Valve 2½"', desc: "배관 압력이 2–2.5 kgf/㎠를 넘지 않게 유지합니다.", images: [img("340-n.webp"), img("340.jpg")], imageInfo: [{ mat: "SUS" }, { mat: "FC" }], materials: ["FC", "SUS"], specs: [["규격", '2½"'], ["재질", "FC, SUS"]], diagram: 6, page: 17 },
  { no: "342", line: "3", cat: "맨홀", name: "맨홀 앗세이", en: "Manhole Assy", desc: "한 번에 여닫는 점검 뚜껑. 탱크 압력이 0.2 kgf/㎠가 되면 안전밸브가 열려 압력을 뺍니다.", images: [img("342.jpg")], materials: ["STEEL", "SUS"], specs: [["재질", "STEEL, SUS"]], diagram: 7, page: 17 },
  { no: "344", line: "3", cat: "기타", name: "보텀핸들", en: "Bottom Handle", desc: "탱크 위에서 메인밸브와 보텀밸브를 조작합니다.", images: [img("344.jpg")], specs: [], diagram: 8, page: 17, related: ["325", "332"] },

  // ---- 5xx 패킹·소모품 (카탈로그 19쪽). 본 제품과의 연결(related)은 이름 기준이라 확인이 필요하다 ----
  { no: "501", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø225 (비석면)", en: "Round Flange Gasket Ø225", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("501.jpg")], specs: [["규격", "D225-D150-8홀"], ["외경 / 내경", "Ø225 / Ø150 mm"], ["볼트 구멍", "8개"], ["재질", "비석면"]], page: 19 },
  { no: "502", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø200 (비석면)", en: "Round Flange Gasket Ø200", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("502.jpg")], specs: [["규격", "D200-D140-8홀"], ["외경 / 내경", "Ø200 / Ø140 mm"], ["볼트 구멍", "8개"], ["재질", "비석면"]], page: 19 },
  { no: "503", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø160 (비석면)", en: "Round Flange Gasket Ø160", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("503.jpg")], specs: [["규격", "D160-D91-6홀"], ["외경 / 내경", "Ø160 / Ø91 mm"], ["볼트 구멍", "6개"], ["재질", "비석면"]], page: 19 },
  { no: "504", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø150 (비석면)", en: "Round Flange Gasket Ø150", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("504.jpg")], specs: [["규격", "D150-D78-6홀"], ["외경 / 내경", "Ø150 / Ø78 mm"], ["볼트 구멍", "6개"], ["재질", "비석면"]], page: 19 },
  { no: "505", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø140 (비석면)", en: "Round Flange Gasket Ø140", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("505.jpg")], specs: [["규격", "D140-D78-4홀"], ["외경 / 내경", "Ø140 / Ø78 mm"], ["볼트 구멍", "4개"], ["재질", "비석면"]], page: 19 },
  { no: "506", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø130 (비석면)", en: "Round Flange Gasket Ø130", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("506.jpg")], specs: [["규격", "D130-D62-4홀"], ["외경 / 내경", "Ø130 / Ø62 mm"], ["볼트 구멍", "4개"], ["재질", "비석면"]], page: 19 },
  { no: "507", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø120 (비석면)", en: "Round Flange Gasket Ø120", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("507.jpg")], specs: [["규격", "D120-D62-4홀"], ["외경 / 내경", "Ø120 / Ø62 mm"], ["볼트 구멍", "4개"], ["재질", "비석면"]], page: 19 },
  { no: "520", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 120×120 (비석면)", en: "Square Flange Gasket 120×120", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("520.jpg")], specs: [["규격", "120-120-D85"], ["가로 × 세로", "120 × 120 mm"], ["내경", "Ø85 mm"], ["재질", "비석면"]], page: 19 },
  { no: "521", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 105×105 (비석면)", en: "Square Flange Gasket 105×105", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("521.jpg")], specs: [["규격", "105-105-D62"], ["가로 × 세로", "105 × 105 mm"], ["내경", "Ø62 mm"], ["재질", "비석면"]], page: 19 },
  { no: "522", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 105×105 (비석면)", en: "Square Flange Gasket 105×105", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("522.jpg")], specs: [["규격", "105-105-D75"], ["가로 × 세로", "105 × 105 mm"], ["내경", "Ø75 mm"], ["재질", "비석면"]], page: 19 },
  { no: "523", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 194×96 (비석면)", en: "Square Flange Gasket 194×96", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("523.jpg")], specs: [["규격", "194-96-D60"], ["가로 × 세로", "194 × 96 mm"], ["내경", "Ø60 mm"], ["재질", "비석면"]], page: 19 },
  { no: "524", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 90×90 (비석면)", en: "Square Flange Gasket 90×90", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("524.jpg")], specs: [["규격", "90-90-D62"], ["가로 × 세로", "90 × 90 mm"], ["내경", "Ø62 mm"], ["재질", "비석면"]], page: 19 },
  { no: "550", line: "5", cat: "맨홀 패킹", name: "진공 메인맨홀 패킹 (대)", en: "Main Manhole Gasket (L)", desc: "분뇨차 메인맨홀 뚜껑용 패킹.", images: [img("550.jpg")], specs: [["규격", "대"]], page: 19, related: ["125"] },
  { no: "551", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø160", en: "Round Flange Gasket Ø160", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("551.jpg")], specs: [["규격", "D160-D91-6홀"], ["외경 / 내경", "Ø160 / Ø91 mm"], ["볼트 구멍", "6개"]], page: 19 },
  { no: "552", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø150", en: "Round Flange Gasket Ø150", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("552.jpg")], specs: [["규격", "D150-D78-6홀"], ["외경 / 내경", "Ø150 / Ø78 mm"], ["볼트 구멍", "6개"]], page: 19 },
  { no: "553", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø140", en: "Round Flange Gasket Ø140", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("553.jpg")], specs: [["규격", "D140-D78-4홀"], ["외경 / 내경", "Ø140 / Ø78 mm"], ["볼트 구멍", "4개"]], page: 19 },
  { no: "554", line: "5", cat: "원형 패킹", name: "원형 플랜지 패킹 Ø120", en: "Round Flange Gasket Ø120", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("554.jpg")], specs: [["규격", "D120-D62-4홀"], ["외경 / 내경", "Ø120 / Ø62 mm"], ["볼트 구멍", "4개"]], page: 19 },
  { no: "560", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 218×104 (8홀)", en: "Square Flange Gasket 218×104", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("560.jpg")], specs: [["규격", "218-104-8홀"], ["가로 × 세로", "218 × 104 mm"], ["볼트 구멍", "8개"]], page: 19 },
  { no: "561", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 120×120", en: "Square Flange Gasket 120×120", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("561.jpg")], specs: [["규격", "120-120-D80"], ["가로 × 세로", "120 × 120 mm"], ["내경", "Ø80 mm"]], page: 19 },
  { no: "562", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 105×105", en: "Square Flange Gasket 105×105", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("562.jpg")], specs: [["규격", "105-105-D78"], ["가로 × 세로", "105 × 105 mm"], ["내경", "Ø78 mm"]], page: 19 },
  { no: "563", line: "5", cat: "사각 패킹", name: "사각 플랜지 패킹 90×90", en: "Square Flange Gasket 90×90", desc: "플랜지 사이에 끼워 새는 것을 막는 패킹입니다.", images: [img("563.jpg")], specs: [["규격", "90-90-D62"], ["가로 × 세로", "90 × 90 mm"], ["내경", "Ø62 mm"]], page: 19 },
  { no: "570", line: "5", cat: "밸브시트", name: "테프론 밸브시트", en: "PTFE Valve Seat", desc: "밸브 볼이 닿는 테프론 시트.", images: [img("570.jpg")], specs: [["재질", "테프론(PTFE)"]], page: 19 },
  { no: "575", line: "5", cat: "밸브시트", name: "NBR 밸브시트", en: "NBR Valve Seat", desc: "밸브 볼이 닿는 NBR 고무 시트.", images: [img("575.jpg")], specs: [["재질", "NBR"]], page: 19 },
  { no: "580", line: "5", cat: "기타 패킹", name: "오일통 유량계 패킹", en: "Oil Sump Level Gauge Gasket", desc: "분뇨차 오일통 유량계(창)용 패킹.", images: [img("580.jpg")], specs: [], page: 19, related: ["143"] },
  { no: "581", line: "5", cat: "기타 패킹", name: "에어크리너 패킹 (대·소)", en: "Air Cleaner Gasket (L, S)", desc: "에어크리너용 패킹.", images: [img("581.jpg")], specs: [["규격", "대, 소"]], page: 19, related: ["150"] },
  { no: "585", line: "5", cat: "맨홀 패킹", name: "진공 맨홀 패킹 (중·소)", en: "Manhole Gasket (M, S)", desc: "분뇨차 맨홀용 패킹.", images: [img("585.jpg")], specs: [["규격", "중, 소"]], page: 19, related: ["125"] },
  { no: "586", line: "5", cat: "맨홀 패킹", name: "진공 맨홀 볼시트", en: "Manhole Ball Seat", desc: "메인맨홀 볼이 닿는 시트.", images: [img("586.jpg")], specs: [], page: 19, related: ["159", "161"] },
  { no: "587", line: "5", cat: "맨홀 패킹", name: "진공 맨홀 심보 패킹", en: "Manhole Stem Gasket", desc: "메인맨홀 심보(축)용 패킹.", images: [img("587.jpg")], specs: [], page: 19, related: ["125"] },
  { no: "590", line: "5", cat: "기타 패킹", name: "체크밸브 패킹 (대·중·소)", en: "Check Valve Gasket (L, M, S)", desc: "체크밸브용 패킹.", images: [img("590.jpg")], specs: [["규격", "대, 중, 소"]], page: 19, related: ["140"] },
  { no: "592", line: "5", cat: "기타 패킹", name: "맨발브 패킹", en: "Gasket", desc: "카탈로그 표기 그대로 옮긴 이름입니다.", images: [img("592.jpg")], specs: [], page: 19 },
  { no: "594", line: "5", cat: "기타", name: "150L·200L 부랏켓", en: "Bracket for 150L/200L", desc: "카탈로그 패킹 쪽에 함께 실린 부품입니다.", images: [img("594.jpg")], specs: [["규격", "150L, 200L"]], page: 19 },
];

export const partByNo = Object.fromEntries(parts.map((p) => [p.no, p]));

/** 배관도 번호 → 부품. x, y는 도면 이미지 안의 위치(%). 부품의 diagram 값은 해당 차량(line)의 도면 번호다. */
/** 도면 번호 자리. 그 자리에 들어가는 제품은 Part.diagram 값으로 찾는다(사양별로 여러 개일 수 있음). */
export interface DiagramSpot { n: number; x: number; y: number; label: string; labelEn: string; note?: string }

/** 분뇨차 배관도. 판매 중단 부품(7 보조세퍼레이터, 16 사방밸브 핸들)은 도면에서 지웠다. */
export const vacuumDiagram: DiagramSpot[] = [
  { n: 1, x: 37.3, y: 5.7, label: "탱크", labelEn: "Tank" },
  { n: 2, x: 31.8, y: 5.7, label: "세이프티(안전)밸브", labelEn: "Safety valve" },
  { n: 3, x: 26.4, y: 5.7, label: "메인맨홀", labelEn: "Main manhole" },
  { n: 4, x: 3.1, y: 15.9, label: "맨홀 볼통", labelEn: "Manhole ball cage" },
  { n: 5, x: 3.1, y: 21.9, label: "맨홀 볼", labelEn: "Manhole ball" },
  { n: 6, x: 3.1, y: 34.1, label: "사방밸브", labelEn: "Four-way valve" },
  { n: 8, x: 3.1, y: 48.3, label: "탈취기", labelEn: "Deodorizer" },
  { n: 9, x: 22.2, y: 91.4, label: "에어크리너", labelEn: "Air cleaner" },
  { n: 10, x: 26.1, y: 91.4, label: "체크밸브", labelEn: "Check valve" },
  { n: 11, x: 31.2, y: 91.4, label: "진공펌프", labelEn: "Vacuum pump" },
  { n: 12, x: 37.4, y: 91.4, label: "오일여과기", labelEn: "Oil filter" },
  { n: 13, x: 43.3, y: 91.4, label: "오일탱크(오일통)", labelEn: "Oil sump" },
  { n: 14, x: 92.7, y: 67.9, label: "진공 압력게이지", labelEn: "Compound gauge" },
  { n: 15, x: 68.1, y: 67.9, label: "이방밸브", labelEn: "Two-way valve" },
  { n: 17, x: 82.8, y: 67.9, label: "수면게이지", labelEn: "Level gauge", note: "제품 추가 예정" },
  { n: 18, x: 62.1, y: 9.2, label: "뒷맨홀", labelEn: "Rear manhole" },
  { n: 19, x: 74.5, y: 74.5, label: "드라이브 샤프트(등속조인트)", labelEn: "Drive shaft (CV joint)" },
];

/** 유조차 배관도. 9번은 어떤 부품인지 확인 전이다. */
export const tankDiagram: DiagramSpot[] = [
  { n: 1, x: 13.6, y: 95.0, label: "기어펌프", labelEn: "Gear pump" },
  { n: 2, x: 12.7, y: 73.6, label: "사방밸브", labelEn: "Four-way valve" },
  { n: 3, x: 46.7, y: 95.0, label: "이방밸브", labelEn: "Two-way valve" },
  { n: 4, x: 5.6, y: 73.6, label: "보텀밸브", labelEn: "Bottom valve" },
  { n: 5, x: 40.1, y: 95.0, label: "Y-스트레이너", labelEn: "Y-strainer" },
  { n: 6, x: 35.3, y: 95.0, label: "안전밸브", labelEn: "Safety valve" },
  { n: 7, x: 93.7, y: 3.8, label: "맨홀 앗세이", labelEn: "Manhole assy" },
  { n: 8, x: 77.9, y: 3.8, label: "보텀핸들", labelEn: "Bottom handle" },
  { n: 9, x: 85.1, y: 3.8, label: "부품 확인 필요", labelEn: "To be confirmed", note: "확인 중" },
];

export const diagrams = {
  vacuum: { line: "1" as Line, title: "분뇨차", titleEn: "Vacuum truck", image: `${baseUrl}renewal/diagram-vacuum.webp`, alt: "분뇨차 탱크 배관도", altEn: "Vacuum truck tank piping diagram", spots: vacuumDiagram },
  tank: { line: "3" as Line, title: "유조차", titleEn: "Fuel tanker", image: `${baseUrl}renewal/diagram-tank.webp`, alt: "유조차(탱크로리) 4칸 탱크 배관도", altEn: "Fuel tanker 4-compartment tank piping diagram", spots: tankDiagram },
};
export type DiagramKey = keyof typeof diagrams;

/** 도면 번호 자리에 들어가는 제품들 (사양별 여러 개) */
export function partsAt(line: Line, n: number): Part[] {
  return parts.filter((p) => p.line === line && p.diagram === n);
}
