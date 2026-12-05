// 군산닷컴의 중심: 장소를 한 번만 등록하면 지역·먹고 자기·코스·지도에 저절로 나타납니다.
// 규칙: 직접 가서 확인한 것은 확인한 날짜(checkedAt)를, 공식 자료에서 옮긴 것은 출처(source)를 꼭 남깁니다.
// 둘 중 하나는 반드시 있어야 하고, 화면에서도 둘을 구분해 보여 줍니다.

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
  about?: string[];     // 알아 둘 점 (사실만, 우리 말로 다시 씀)
  checkedAt?: string;   // 직접 확인한 날
  source?: Source;      // 공식 자료 출처
};

// 공식 자료 출처: 기관 이름, 원문 주소, 우리가 원문을 본 날
export type Source = { name: string; url: string; seenAt: string };

export const kindLabel: Record<PlaceKind, string> = {
  see: "볼거리", eat: "먹을 곳", cafe: "카페", market: "시장", stay: "잘 곳",
};

export const areas: Area[] = [
  { slug: "wondosim", name: "원도심" },
  { slug: "gogunsan", name: "고군산군도", intro: "유인도 16개와 무인도 47개가 모인 섬 무리입니다. 신시도에서 무녀도, 선유도, 장자도까지는 다리로 이어져 차로 들어갈 수 있고, 그 바깥 섬들은 장자도 선착장에서 배를 탑니다." },
  { slug: "sinsido", name: "신시도", parent: "gogunsan" },
  { slug: "munyeodo", name: "무녀도", parent: "gogunsan" },
  { slug: "seonyudo", name: "선유도", parent: "gogunsan" },
  { slug: "jangjado", name: "장자도", parent: "gogunsan" },
  { slug: "daejangdo", name: "대장도", parent: "gogunsan" },
  { slug: "eunpa", name: "은파·시내" },
  { slug: "saemangeum", name: "새만금" },
];

// 직접 다녀와 확인한 장소는 verifiedPlaces 에, 공식 자료 장소는 lib/public-data/places.ts 에 둡니다.
import { officialPlaces } from "./public-data/places";
const verifiedPlaces: Place[] = [];
export const places: Place[] = [...verifiedPlaces, ...officialPlaces];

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
