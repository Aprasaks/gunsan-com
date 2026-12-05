// 공영주차장 공식 자료(공공데이터포털)를 여행 지역별로 묶습니다.
// 자료 받기: node --env-file=.env.local scripts/fetch-public-data.mjs
import raw from "./parking.json";

export type Parking = (typeof raw.items)[number] & { dong: string; area: AreaKey; label: string };
export type AreaKey = "gogunsan" | "wondosim" | "saemangeum" | "city" | "outer";

export const parkingSource = { name: raw.source, url: raw.sourceUrl, fetchedAt: raw.fetchedAt,
  referenceDate: raw.items[0]?.referenceDate ?? "" };

export const parkingAreas: { key: AreaKey; name: string; href?: string }[] = [
  { key: "gogunsan", name: "고군산군도", href: "/areas/gogunsan" },
  { key: "wondosim", name: "원도심", href: "/areas/wondosim" },
  { key: "saemangeum", name: "새만금", href: "/areas/saemangeum" },
  { key: "city", name: "은파·시내", href: "/areas/eunpa" },
  { key: "outer", name: "그 밖의 지역" },
];

// 원도심(근대역사거리 일대) 법정동
const OLD_TOWN = new Set(["월명동", "영화동", "장미동", "중앙로1가", "중앙로2가", "중앙로3가", "신창동", "해망동", "금동",
  "개복동", "창성동", "둔율동", "명산동", "송창동", "선양동", "신흥동", "신영동", "죽성동", "평화동", "대명동", "장재동"]);

function dongOf(address: string) {
  const inParen = address.match(/\(([^)]+?)\s*\)/)?.[1]?.split(",")[0].trim();
  if (inParen) return inParen;
  return address.match(/군산시\s*(\S+?(?:동|면|가))(?=\s|\d|$)/)?.[1] ?? "";
}

function areaOf(name: string, address: string, dong: string): AreaKey {
  if (address.includes("옥도면")) return "gogunsan";
  if (/비응도|오식도/.test(address)) return "saemangeum";
  if (/^(월명동|중앙동|해신동)/.test(name) || OLD_TOWN.has(dong)) return "wondosim";
  if (/[면리]$/.test(dong) || /군산시\s*\S+면\s/.test(address)) return "outer";
  return "city";
}

// 표시 이름: 자료의 이름은 "월명동 3"처럼 행정 번호라서, 도로명 주소를 앞세웁니다.
function labelOf(address: string) {
  return address.replace(/^전북특별자치도\s*군산시\s*/, "").replace(/\s*\(.*$/, "").replace(/,.*$/, "").trim();
}

export const parking: Parking[] = raw.items.map(p => {
  const dong = dongOf(p.address);
  return { ...p, dong, area: areaOf(p.name, p.address, dong), label: labelOf(p.address) };
}).sort((a, b) => (b.spaces ?? 0) - (a.spaces ?? 0));

export const parkingIn = (key: AreaKey) => parking.filter(p => p.area === key);

export function hours(p: Parking) {
  const all = [p.weekday, p.sat, p.holiday].every(([o, c]) => o === "00:00" && (c === "23:59" || c === "24:00"));
  return all ? "24시간" : `평일 ${p.weekday[0]}–${p.weekday[1]}`;
}
