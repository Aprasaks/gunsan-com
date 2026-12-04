// 군산닷컴의 중심: 장소를 한 번만 등록하면 지역·먹고 자기·코스·지도에 저절로 나타납니다.
// 규칙: 직접 가서 확인한 것만 싣고, 확인한 날짜(checkedAt)를 꼭 남깁니다.

export type Area = {
  slug: string;
  name: string;
  parent?: string;      // 고군산군도 안의 섬처럼 상위 지역
  intro?: string;
  checkedAt?: string;   // YYYY-MM-DD
};

export type PlaceKind = "see" | "eat" | "cafe" | "market" | "stay";

export type Place = {
  slug: string;
  name: string;
  area: string;         // Area.slug
  kind: PlaceKind;
  intro?: string;
  lat?: number;
  lng?: number;
  way?: string;         // 가는 길·주차
  hours?: string;       // 운영시간·휴무
  price?: string;       // 요금
  facility?: string;    // 화장실·편의
  checkedAt: string;    // 필수
};

export const kindLabel: Record<PlaceKind, string> = {
  see: "볼거리", eat: "먹을 곳", cafe: "카페", market: "시장", stay: "잘 곳",
};

export const areas: Area[] = [
  { slug: "wondosim", name: "원도심" },
  { slug: "gogunsan", name: "고군산군도" },
  { slug: "sinsido", name: "신시도", parent: "gogunsan" },
  { slug: "munyeodo", name: "무녀도", parent: "gogunsan" },
  { slug: "seonyudo", name: "선유도", parent: "gogunsan" },
  { slug: "jangjado", name: "장자도", parent: "gogunsan" },
  { slug: "daejangdo", name: "대장도", parent: "gogunsan" },
  { slug: "eunpa", name: "은파·시내" },
  { slug: "saemangeum", name: "새만금" },
];

// 직접 다녀와 확인한 장소만 여기에 추가합니다.
export const places: Place[] = [];

// 6개월이 지난 정보는 "다시 확인 필요"로 표시합니다.
export const STALE_DAYS = 183;
export function isStale(checkedAt?: string, now = new Date()) {
  if (!checkedAt) return true;
  return (now.getTime() - new Date(checkedAt).getTime()) / 86400000 > STALE_DAYS;
}

export const topAreas = () => areas.filter(a => !a.parent);
export const childAreas = (slug: string) => areas.filter(a => a.parent === slug);
export const placesIn = (slug: string) => {
  const ids = [slug, ...childAreas(slug).map(a => a.slug)];
  return places.filter(p => ids.includes(p.area));
};

// 여행 준비: 여행자가 실제로 찾는 실용 정보 칸
export const guideTopics = [
  { id: "getting-here", title: "군산 가는 길", desc: "자가용 · 고속버스 · 기차" },
  { id: "getting-around", title: "시내 이동", desc: "시내버스 · 택시 · 자전거" },
  { id: "parking", title: "주차", desc: "지역별 공영주차장" },
  { id: "ferry", title: "여객선", desc: "배로 가는 섬 · 시간표" },
  { id: "tide-weather", title: "물때 · 날씨", desc: "갯벌 · 해변 갈 때" },
  { id: "facility", title: "화장실 · 짐보관", desc: "관광안내소 포함" },
] as const;

// 현장 보고: 직접 가서 본 그날의 상황. 날짜가 곧 신뢰입니다. (Japan Guide의 현장 보고 방식)
export type Report = {
  date: string;         // YYYY-MM-DD, 다녀온 날
  area: string;         // Area.slug
  title: string;        // 예: "장자도 낙조 — 맑음, 주차 여유"
  photo?: string;       // /photos/... 직접 찍은 사진
  body?: string;
};

export const reports: Report[] = [];

export function reportsIn(slug?: string) {
  const list = slug
    ? reports.filter(r => r.area === slug || childAreas(slug).some(c => c.slug === r.area))
    : reports;
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

export function relativeDay(date: string, now = new Date()) {
  const days = Math.floor((now.getTime() - new Date(date).getTime()) / 86400000);
  if (days <= 0) return "오늘";
  if (days === 1) return "어제";
  if (days < 7) return `${days}일 전`;
  if (days < 14) return "지난주";
  return date.replaceAll("-", ".");
}
