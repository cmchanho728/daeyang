// 리뉴얼 화면의 언어별 문구·용어를 한곳에 모은 사전.
// 화면 틀(컴포넌트)은 한글·영어가 같이 쓰고, 글자만 여기서 바꿔 끼운다.
// 한글 문구를 고치면 같은 키의 영어도 함께 고친다.
import { site } from "../config/site";
import { baseUrl as base } from "../utils/url";
import type { Line, Material, Part } from "../data/renewal/parts";
import { descEn } from "../data/renewal/parts.en";

export type Lang = "ko" | "en";

/** 언어별 리뉴얼 첫 경로: /renewal/ 또는 /renewal/en/ */
export const rootOf = (lang: Lang) => `${base}renewal/${lang === "en" ? "en/" : ""}`;

/** 언어별 회사·연락처 정보 (값은 site.ts 한곳에서 관리) */
export function contactOf(lang: Lang) {
  if (lang === "en") {
    return { ...site.en, email: site.email, kakaoUrl: site.kakaoUrl };
  }
  return {
    companyName: site.companyName,
    shortName: site.shortName,
    formerName: site.formerName,
    address: site.address,
    phone: site.phone,
    email: site.email,
    kakaoUrl: site.kakaoUrl,
  };
}

export const lineNames: Record<Lang, Record<Line, string>> = {
  ko: { "1": "분뇨차", "3": "유조차", "5": "패킹·소모품" },
  en: { "1": "Vacuum Truck", "3": "Fuel Tanker", "5": "Gaskets & Consumables" },
};

const catEn: Record<string, string> = {
  진공펌프: "Vacuum pump", 밸브: "Valve", 맨홀: "Manhole", 오일계통: "Oil system", 기타: "Other",
  조인트: "Joint", 기어펌프: "Gear pump", "원형 패킹": "Round gasket", "사각 패킹": "Square gasket",
  "맨홀 패킹": "Manhole gasket", 밸브시트: "Valve seat", "기타 패킹": "Other gasket",
};
const specKeyEn: Record<string, string> = {
  부품번호: "Part No.", 회전수: "Speed", "크기 (L×W×H)": "Size (L×W×H)", 무게: "Weight",
  규격: "Size", 재질: "Material", "설정 압력": "Set pressure", "외경 / 내경": "OD / ID",
  "볼트 구멍": "Bolt holes", "가로 × 세로": "W × H", 내경: "ID",
};
const labelEn: Record<string, string> = { "내부 구조": "Cutaway" };

/** 재질 이름: [버튼·목록용 짧은 이름, 사양표용 긴 이름] */
const materialNames: Record<Lang, Record<Material, [string, string]>> = {
  ko: { FC: ["주물", "주물 (FC)"], SUS: ["SUS", "스테인리스 (SUS)"], STEEL: ["스틸", "스틸 (STEEL)"] },
  en: { FC: ["Cast iron", "Cast iron (FC)"], SUS: ["Stainless", "Stainless steel (SUS)"], STEEL: ["Steel", "Steel"] },
};

/** 사양 값 안의 한글 표기를 영어로 (예: 대 2½" 배관용 → L: 2½" pipe) */
function valueEn(v: string): string {
  return v
    .replace(/대 ([^ /]+) 배관용/g, "L: $1 pipe")
    .replace(/소 ([^ /]+) 배관용/g, "S: $1 pipe")
    .replace(/^대 ([^ /,]+) \/ 소 ([^ /,]+)$/, "L: $1 / S: $2")
    .replace(/^대, 중, 소$/, "L, M, S")
    .replace(/^대, 소$/, "L, S")
    .replace(/^중, 소$/, "M, S")
    .replace(/^대$/, "L")
    .replace(/주물/g, "cast iron")
    .replace(/(\d+)홀/g, "$1 holes")
    .replace(/^(\d+)개$/, "$1")
    .replace("테프론(PTFE)", "PTFE")
    .replace("비석면", "Non-asbestos")
    .replace(/kg\/㎠/g, "kg/cm²")
    .replace(/kgf\/㎠/g, "kgf/cm²");
}

export interface LocalPart extends Omit<Part, "materials"> {
  lineName: string;
  /** 보조 이름: 한글 화면은 영문명, 영어 화면은 한글명 */
  altName: string;
  materials?: { key: Material; label: string; full: string }[];
}

export function localizePart(p: Part, lang: Lang): LocalPart {
  const lineName = lineNames[lang][p.line];
  const materials = p.materials?.map((key) => ({ key, label: materialNames[lang][key][0], full: materialNames[lang][key][1] }));
  if (lang === "ko") return { ...p, materials, lineName, altName: p.en };
  return {
    ...p,
    lineName,
    name: p.en,
    altName: p.name,
    cat: catEn[p.cat] ?? p.cat,
    desc: descEn[p.no] ?? "",
    specs: p.specs.map(([k, v]) => [specKeyEn[k] ?? k, valueEn(v)] as [string, string]),
    imageInfo: p.imageInfo?.map((d) => (d.label ? { ...d, label: labelEn[d.label] ?? d.label } : d)),
    materials,
  };
}

export const ui = {
  ko: {
    htmlLang: "ko",
    previewNote: "리뉴얼 디자인 시안입니다. 운영 중인 홈페이지에는 아직 반영되지 않았습니다.",
    topLine: "분뇨차 · 유조차 펌프와 밸브 · 2000년부터 직접 생산",
    kakao: "카카오톡 상담",
    formerPrefix: "구",
    nav: { products: "제품", diagram: "배관도로 찾기", about: "회사소개", location: "오시는 길" },
    navLabel: "주요 메뉴",
    catalogPdf: "카탈로그 PDF",
    catalogFile: "대양특장_카탈로그.pdf",
    basket: "견적 바구니",
    langSwitch: { label: "English", short: "EN", aria: "영어 페이지로" },
    defaultDescription: `${site.shortName}(구 ${site.formerName})은 2000년부터 분뇨차·유조차용 펌프·밸브를 생산·공급해온 전문 기업입니다. 카탈로그 부품번호로 제품을 찾아보세요.`,
    titleSuffix: `${site.shortName}(구 ${site.formerName})`,
    foot: { phone: "전화", email: "이메일", call: "전화 걸기" },
    dlg: {
      close: "닫기", options: "재질", qtyDown: "수량 줄이기", qtyUp: "수량 늘리기",
      add: "견적 바구니에 담기", ask: "카톡 문의", related: "함께 쓰는 부품·패킹",
      galLabel: "사진과 외관도", tabPhoto: "사진", tabDwg: "외관도", openFull: "크게 보기",
    },
    bsk: {
      empty: '담은 부품이 없습니다. 제품 창에서 "견적 바구니에 담기"를 눌러 주세요.',
      sendKakao: "목록 복사하고 카카오톡 상담 열기", sendMail: "이메일로 보내기",
      hint: "카카오톡은 목록을 복사한 뒤 상담창에 붙여넣기 해 주세요.",
    },
  },
  en: {
    htmlLang: "en",
    previewNote: "Design preview of the new website. Not yet live.",
    topLine: "Pumps & valves for vacuum trucks and fuel tankers · Made in Korea since 2000",
    kakao: "KakaoTalk",
    formerPrefix: "formerly",
    nav: { products: "Products", diagram: "Find by Diagram", about: "About Us", location: "Location" },
    navLabel: "Main menu",
    catalogPdf: "Catalog PDF",
    catalogFile: "DAEYANG_Catalog.pdf",
    basket: "Quote List",
    langSwitch: { label: "한국어", short: "KO", aria: "Korean page" },
    defaultDescription: `${site.en.shortName} (${site.en.formerName}) has made pumps and valves for vacuum trucks and fuel tankers in Korea since 2000. Find parts by catalog number.`,
    titleSuffix: `${site.en.shortName} – Vacuum Truck & Fuel Tanker Parts`,
    foot: { phone: "Phone", email: "Email", call: "Call us" },
    dlg: {
      close: "Close", options: "Material", qtyDown: "Decrease quantity", qtyUp: "Increase quantity",
      add: "Add to quote list", ask: "Ask on KakaoTalk", related: "Used with",
      galLabel: "Photos and drawings", tabPhoto: "Photos", tabDwg: "Drawings", openFull: "Full size",
    },
    bsk: {
      empty: 'Your quote list is empty. Open a product and press "Add to quote list".',
      sendKakao: "Copy list and open KakaoTalk", sendMail: "Send by email",
      hint: "For KakaoTalk, copy the list and paste it into the chat.",
    },
  },
} as const;

/** 브라우저 스크립트(팝업·견적 바구니)에서 쓰는 문구 */
export const clientText = {
  ko: {
    mailHeader: "[대양특장 견적 문의]", mailSubject: "[홈페이지] 견적 문의", mailTail: "회사명/연락처: ",
    unit: "개", remove: "빼기", copied: "목록을 복사했습니다. 카카오톡 상담창에 붙여넣기 해 주세요.",
    copyFail: "복사가 막혀 있어요. 아래 목록을 직접 적어 보내 주세요.",
    partNo: "부품번호", material: "재질", photoOther: "사진은 {label} 제품입니다. {want} 사진은 준비 중입니다.", crumb: "제품", photo: "사진", drawing: "외관도",
    diagramLink: "{line} 배관도 {n}번 위치 보기", page: "카탈로그 p.{p}", added: "{no} {name} {qty}개를 견적 바구니에 담았습니다.",
  },
  en: {
    mailHeader: "[DAEYANG quote request]", mailSubject: "[Website] Quote request", mailTail: "Company / contact: ",
    unit: " pcs", remove: "Remove", copied: "List copied. Paste it into the KakaoTalk chat.",
    copyFail: "Copy was blocked. Please type the list below into your message.",
    partNo: "Part No.", material: "Material", photoOther: "Photo shows the {label} version. A {want} photo is coming soon.", crumb: "Products", photo: "Photo", drawing: "Drawing",
    diagramLink: "See position {n} on the {line} diagram", page: "Catalog p.{p}", added: "Added {qty} × {no} {name} to your quote list.",
  },
};
