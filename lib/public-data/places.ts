// 공식 자료에서 옮긴 장소. 원문 문장을 베끼지 않고 사실만 우리 말로 다시 씁니다.
// (군산시 문화관광 저작물은 공공누리 출처표시·비상업·변경금지 조건이라, 문장 대신 사실만 씁니다.)
// 직접 다녀와 확인하면 data.ts 의 verifiedPlaces 로 옮기고 checkedAt 을 남깁니다.
import type { Place, Source } from "../data";

const SEEN = "2026-12-05";
const gogunsan: Source = { name: "군산시 문화관광 · 명품고군산군도", url: "https://tour.gunsan.go.kr/tour/m2353", seenAt: SEEN };
const skywalk: Source = { name: "군산시 문화관광 · 장자교 스카이워크", url: "https://tour.gunsan.go.kr/tour/m2805", seenAt: SEEN };
const gubul8: Source = { name: "군산시 문화관광 · 구불8길 고군산길", url: "https://tour.gunsan.go.kr/tour/m2123", seenAt: SEEN };
const islandTrail: Source = { name: "군산시 발표 (전북일보 보도)", url: "https://jjan.kr/article/20260526500603", seenAt: SEEN };
const tour = (name: string, path: string): Source => ({ name: `군산시 문화관광 · ${name}`, url: `https://tour.gunsan.go.kr/tour/${path}`, seenAt: "2026-12-06" });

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

  // ── 원도심 ──
  {
    slug: "modern-history-museum", name: "군산근대역사박물관", area: "wondosim", kind: "see",
    intro: "군산의 근대사와 바다 교역을 다루는 박물관",
    about: [
      "2011년 9월에 문을 열었고, 지하 1층·지상 3층 건물입니다.",
      "1층은 해양물류역사관과 어린이박물관, 3층은 근대생활관과 기획전시실입니다.",
      "박물관·근대미술관·근대건축관·위봉함을 함께 보는 통합권을 여기서 살 수 있습니다.",
    ],
    way: "군산시 해망로 240 · 063-454-7870",
    hours: "3~10월 09:00–18:00, 11~2월 09:00–17:00 · 매주 월요일 휴관",
    price: "성인 2,000원 · 통합권(박물관+미술관+건축관+위봉함) 성인 3,000원",
    source: tour("근대역사박물관", "m2222"),
  },
  {
    slug: "old-customs", name: "옛 군산세관 본관", area: "wondosim", kind: "see",
    intro: "1908년 대한제국 때 지은 서양식 세관 건물",
    about: [
      "1908년 6월, 군산항 첫 축항 공사 때 지은 서양식 단층 건물입니다.",
      "여러 부속 건물은 모두 헐리고 본관만 남았습니다.",
      "군산시는 서울역, 한국은행 본점과 함께 국내에 남은 서양 고전주의 건축 셋 가운데 하나로 소개합니다.",
      "지금은 호남관세박물관으로 씁니다.",
    ],
    way: "군산시 해망로 244-7 · 063-730-8721",
    hours: "10:00–17:00",
    source: tour("호남관세박물관", "m2223"),
  },
  {
    slug: "modern-architecture", name: "근대건축관 (옛 조선은행 군산지점)", area: "wondosim", kind: "see",
    intro: "1920년대 초 붉은 벽돌 은행 건물, 지금은 전시관",
    about: [
      "일제강점기 조선은행 군산지점으로 지은 붉은 벽돌 건물입니다. 채만식의 소설 「탁류」에도 나옵니다.",
      "해방 뒤 은행, 예식장, 유흥주점으로 쓰이다 1990년 불이 난 뒤 버려졌습니다.",
      "2008년 군산시가 사들여 고친 뒤 2013년 근대건축관으로 열었습니다.",
      "옛 금고실에 조선은행이 찍은 돈 같은 유물이 있습니다.",
    ],
    way: "군산시 해망로 214 · 063-454-7870",
    hours: "3~10월 09:00–18:00, 11~2월 09:00–17:00 · 입장은 문 닫기 30분 전까지",
    price: "성인 500원",
    source: tour("근대건축관", "m2226"),
  },
  {
    slug: "floating-pier", name: "뜬다리부두", area: "wondosim", kind: "see",
    intro: "물높이에 따라 오르내리는 내항의 부두",
    about: [
      "밀물과 썰물에 따라 다리가 오르내리는 부잔교입니다.",
      "썰물이면 갯벌이 드러나 배를 대기 어려운 서해 사정 때문에 만들었습니다.",
      "1926년부터 1933년까지 3기를 놓아 3천 톤급 배 세 척이 한꺼번에 댈 수 있었습니다.",
      "공사 중 사고로 한국인 노동자들이 숨졌다는 증언도 남아 있습니다.",
    ],
    way: "군산시 내항2길 32 (진포해양테마공원 옆)",
    source: tour("뜬다리 부두", "m2228"),
  },
  {
    slug: "hirotsu", name: "신흥동 일본식 가옥 (히로쓰 가옥)", area: "wondosim", kind: "see",
    intro: "정원이 딸린 일제강점기 목조 2층 주택",
    about: [
      "포목점을 하던 히로쓰 게이사브로가 지은 목조 2층 집으로, 본채와 객실 사이에 일본식 정원이 있습니다.",
      "영화 「장군의 아들」, 「바람의 파이터」 등을 이곳에서 찍었고, 2005년 등록문화재가 되었습니다.",
      "문화재를 지키려고 집 안은 열지 않습니다. 정원 등 바깥만 볼 수 있습니다.",
    ],
    way: "군산시 구영1길 17 · 063-454-3923",
    hours: "화~일 10:00–17:00 · 월요일 휴관",
    source: tour("군산 신흥동 일본식 가옥", "m2231"),
  },
  {
    slug: "dongguksa", name: "동국사", area: "wondosim", kind: "see",
    intro: "국내에 남은 일본식 사찰",
    about: [
      "1909년 일본 승려가 연 포교소에서 시작해, 1913년 지금 자리에 대웅전을 지었습니다.",
      "대웅전은 일본 에도 시대 양식으로, 지붕이 가파르고 승려가 지내는 요사채와 복도로 이어져 있습니다.",
      "대웅전의 소조 석가여래 삼존상은 2011년 보물이 되었습니다.",
    ],
    way: "군산시 동국사길 16 · 063-446-5114",
    source: tour("동국사 대웅전", "m2234"),
  },
  {
    slug: "wolmyeong-park", name: "월명공원", area: "wondosim", kind: "see",
    intro: "원도심 뒤 산책 공원, 정상에서 금강과 서해",
    about: [
      "시내 가운데 있는 산 공원으로, 꼭대기에서 금강과 서해가 함께 보입니다.",
      "봄에는 벚꽃과 동백, 가을에는 단풍이 좋다고 안내합니다.",
      "1906년 '각국공원'으로 시작해 1972년부터 월명공원이라 부릅니다.",
    ],
    hours: "09:00–18:00",
    source: tour("월명공원", "m2094/view/305373"),
  },
  // ── 은파·시내 ──
  {
    slug: "eunpa-lake", name: "은파호수공원", area: "eunpa", kind: "see",
    intro: "호수를 한 바퀴 도는 시내 공원, 물빛다리 야경",
    about: [
      "본래 농업용 저수지로, 김정호의 대동여지도에도 나옵니다. 1985년 국민관광지가 되었습니다.",
      "호수를 도는 순환도로가 있어 차로도 둘레를 돌 수 있습니다.",
      "봄 벚꽃길이 이름났고, 밤에는 물빛다리와 음악분수가 켜집니다.",
    ],
    way: "군산시 은파순환길 9 (나운동)",
    hours: "연중무휴",
    source: tour("은파호수공원", "m2094/view/305372"),
  },
  {
    slug: "gyeongam-railway", name: "경암동 철길마을", area: "eunpa", kind: "see",
    intro: "옛 화물 철길을 따라 집이 늘어선 마을",
    about: [
      "1944년 제지공장과 군산역을 잇는 2.5km 철로가 놓였고, 그 둘레에 사람들이 모여 살며 마을이 되었습니다.",
      "1970년대에 본격적으로 마을 모습이 갖춰졌습니다.",
    ],
    way: "군산시 경촌4길 14 · 063-454-3332",
    hours: "연중",
    source: tour("경암동 철길마을", "m2099/view/433883"),
  },
];
