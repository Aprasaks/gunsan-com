// 공식 자료에서 옮긴 장소. 원문 문장을 베끼지 않고 사실만 우리 말로 다시 씁니다.
// (군산시 문화관광 저작물은 공공누리 출처표시·비상업·변경금지 조건이라, 문장 대신 사실만 씁니다.)
// 직접 다녀와 확인하면 data.ts 의 verifiedPlaces 로 옮기고 checkedAt 을 남깁니다.
import type { Place, Source } from "../data";

const SEEN = "2026-12-05";
const gogunsan: Source = { name: "군산시 문화관광 · 명품고군산군도", url: "https://tour.gunsan.go.kr/tour/m2353", seenAt: SEEN };
const skywalk: Source = { name: "군산시 문화관광 · 장자교 스카이워크", url: "https://tour.gunsan.go.kr/tour/m2805", seenAt: SEEN };
const gubul8: Source = { name: "군산시 문화관광 · 구불8길 고군산길", url: "https://tour.gunsan.go.kr/tour/m2123", seenAt: SEEN };
const islandTrail: Source = { name: "군산시 발표 (전북일보 보도)", url: "https://jjan.kr/article/20260526500603", seenAt: SEEN };

export const officialPlaces: Place[] = [
  {
    slug: "seomitgil", name: "고군산 섬잇길", area: "gogunsan", kind: "see",
    intro: "다섯 섬을 바다 위 다리로 잇는 걷기 길",
    about: [
      "방축도, 광대도, 명도, 보농도, 말도 다섯 섬을 보행 다리 네 개로 이어 걷습니다.",
      "섬 전체를 잇는 종주 길과, 섬 하나를 돌아 나오는 짧은 길이 있습니다.",
      "차로 갈 수 없고 장자도 선착장에서 여객선(고군산 카훼리호)을 타고 들어갑니다.",
      "날씨에 따라 다리 통행이 막힐 수 있습니다.",
    ],
    way: "장자도 선착장에서 여객선. 주말 배표는 일찍 매진되는 편이라 한국해운조합 누리집에서 미리 예매합니다.",
    price: "여객선 요금 별도",
    source: islandTrail,
  },
  {
    slug: "gubul-8gil", name: "구불8길 고군산길", area: "gogunsan", kind: "see",
    intro: "선유도·장자도·대장도·무녀도를 걷는 22.4km",
    about: [
      "전체 22.4km, 다 걸으면 9시간 가까이 걸립니다(533분).",
      "A코스는 선유도에서 장자도를 지나 대장도까지, B코스는 선유도에서 무녀도를 한 바퀴 돕니다.",
      "두 코스 모두 고군산탐방지원센터에서 출발합니다.",
    ],
    source: gubul8,
  },
  {
    slug: "seonyudo-beach", name: "선유도해수욕장", area: "seonyudo", kind: "see",
    intro: "명사십리로 불리는 고운 모래 해변",
    about: [
      "선유3구에 있는 천연 모래언덕 해변으로, '명사십리'라고도 부릅니다. 실제 길이는 2km가 안 됩니다.",
      "물이 빠지면 폭 50m쯤의 모래밭이 드러나고, 100m를 들어가도 물이 허리를 넘지 않습니다.",
      "파도가 높지 않아 비교적 안전하게 물놀이할 수 있다고 안내합니다.",
    ],
    source: gogunsan,
  },
  {
    slug: "mangjubong", name: "망주봉", area: "seonyudo", kind: "see",
    intro: "선유도의 상징, 두 개의 바위산",
    about: [
      "해발 152m. 큰 바위(남편 바위)와 작은 바위(아내 바위) 두 봉우리로 되어 있습니다.",
      "오를 수는 있지만 절벽과 가파른 길이 있어 군산시는 산행을 되도록 삼가 달라고 안내합니다.",
      "늦여름 큰비가 오면 바위에서 물줄기 여러 갈래가 쏟아지는 '망주폭포'가 생깁니다.",
    ],
    source: gogunsan,
  },
  {
    slug: "okdol-beach", name: "옥돌해변", area: "seonyudo", kind: "see",
    intro: "모래 대신 고운 자갈이 깔린 해변",
    about: ["선유1구 통계마을에 있습니다.", "모래사장이 아니라 매끈한 자갈 해변이고, 둘레에 기암괴석이 있습니다."],
    source: gogunsan,
  },
  {
    slug: "seonyu-deck", name: "선유1구 해변 데크길", area: "seonyudo", kind: "see",
    intro: "주상절리를 따라 걷는 짧은 나무길",
    about: ["선유1구 마을 안 해양파출소를 지나 주차장에 차를 두고 3분쯤 걸으면 나옵니다.", "주상절리와 기암괴석을 가까이서 볼 수 있습니다."],
    way: "선유1구 주차장 (자리가 적음)",
    source: gogunsan,
  },
  {
    slug: "seonyubong", name: "선유봉", area: "seonyudo", kind: "see",
    intro: "선유팔경 '삼도귀범'이 보이는 봉우리",
    about: ["정상에서 둘레 섬들을 내려다볼 수 있습니다.", "선유도와 무녀도 사이 다리 서쪽 무인도 세 개가 돛단배처럼 보이는 '삼도귀범'이 선유팔경 가운데 하나입니다."],
    source: gogunsan,
  },
  {
    slug: "sky-sunline", name: "선유스카이SUN라인", area: "seonyudo", kind: "see",
    intro: "45m 타워에서 바다 건너 솔섬까지 하강",
    about: ["선유도해수욕장에 선 45m 타워에서 줄을 타고 건너편 솔섬까지 내려가는 체험 시설입니다."],
    source: gogunsan,
  },
  {
    slug: "jangja-skywalk", name: "장자교 스카이워크", area: "jangjado", kind: "see",
    intro: "선유도와 장자도를 잇는 268m 보행 다리",
    about: ["1986년에 놓인 268m 다리를 넓히고 바닥을 바꿔 걷는 다리로 만들었습니다.", "밤에는 LED 조명이 켜집니다."],
    source: skywalk,
  },
  {
    slug: "daejangbong", name: "대장봉", area: "daejangdo", kind: "see",
    intro: "장자도에서 걸어 건너는 대장도의 봉우리",
    about: ["구불8길 A코스는 장자도에서 대장도까지 이어집니다.", "장자도 관광안내소에서 대장도까지는 1km, 걸어서 30분쯤입니다(구불8길 A코스 기준)."],
    source: gubul8,
  },
  {
    slug: "halmae-rock", name: "장자할매바위", area: "daejangdo", kind: "see",
    intro: "대장도의 전설 바위",
    about: ["과거에 합격해 돌아온 남편이 데려온 첩을 보고 아내가 굳어 바위가 되었다는 전설이 있습니다.", "연인들이 사랑을 약속하러 찾는 곳으로 알려져 있습니다."],
    source: gogunsan,
  },
  {
    slug: "jwittongseom", name: "쥐똥섬", area: "munyeodo", kind: "see",
    intro: "물때에 따라 걸어 들어가는 작은 섬",
    about: ["밀물 때는 섬이지만 썰물 때는 바닷길이 열려 걸어 들어갈 수 있습니다.", "해 뜨는 모습이 좋은 곳으로 꼽힙니다.", "들어가기 전에 물때(만조·간조 시각)를 꼭 확인하세요."],
    source: gogunsan,
  },
];
