// 사진 목록: 출처와 이용 조건이 분명한 공개 사진만 씁니다.
// (군산시 문화관광 누리집 사진은 공공누리 '비상업·변경금지' 조건이라 쓰지 않습니다.)
// 모든 사진은 화면 위 캡션과 /photos 페이지에 작가·라이선스·원본 주소를 밝힙니다.
// 직접 찍은 사진이 생기면 같은 이름으로 바꾸고 author 를 "군산닷컴" 으로 고칩니다.

export type Photo = {
  src: string;          // 큰 사진 (최대 1800px)
  small: string;        // 카드용 800px
  caption: string;      // 무엇을 찍은 사진인지 (원본 제목 기준, 추측하지 않음)
  author: string;
  license: string;
  licenseUrl: string;
  page: string;         // 원본 페이지
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
const BY_SA_3 = ["CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/deed.ko"] as const;
const BY_SA_4 = ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/deed.ko"] as const;
const BY_3 = ["CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/deed.ko"] as const;
const KOGL_1 = ["공공누리 제1유형", "https://www.kogl.or.kr/info/licenseType1.do"] as const;

function p(key: string, caption: string, author: string, [license, licenseUrl]: readonly [string, string], file: string): Photo {
  return { src: `/photos/p/${key}.webp`, small: `/photos/p/${key}-800.webp`, caption, author, license, licenseUrl, page: commons(file) };
}

export const photos = {
  seonyudo: p("seonyudo", "선유도", "칼빈500", BY_SA_3, "군산시 선유도(AMJ).jpg"),
  seonyuSea: p("seonyu-sea", "선유도 앞바다", "Albam (한국어 위키백과)", BY_3, "Seonyu island.JPG"),
  maldoFold: p("maldo-fold", "말도 습곡구조", "국가유산청", BY_SA_4, "군산 말도 습곡구조.jpg"),
  sinsiGate: p("sinsi-gate", "새만금 신시배수갑문", "Kimhs5400(블루시티)", BY_SA_4, "Sinsifloodgate.jpg"),
  seawall3: p("seawall-3", "새만금 3호 방조제", "Gcd822", BY_SA_4, "새만금 3호 방조제.jpg"),
  customs: p("customs", "옛 군산세관 본관", "Lawinc82", BY_SA_4, "Former Gunsan customs 01.jpg"),
  chosenBank: p("chosen-bank", "옛 조선은행 군산지점", "Lawinc82", BY_SA_4, "Former The Bank of Chosen Gunsan branch.jpg"),
  dongguksa: p("dongguksa", "동국사 대웅전", "Minseong Kim", BY_SA_4, "Dongguksa.jpg"),
  hirotsu: p("hirotsu", "신흥동 일본식 가옥", "국가유산청", KOGL_1, "Japanese-style House in Sinheung-dong, Gunsan 30.jpg"),
  floatingPier: p("floating-pier", "뜬다리부두", "Trainholic", BY_SA_4, "Gunsan Floating bridge.jpg"),
  museum: p("museum", "군산근대역사박물관", "Kimhs5400", BY_SA_4, "Gunsanhistorym.jpg"),
  eunpaBridge: p("eunpa-bridge", "은파호수공원 물빛다리", "AveryHooper", BY_SA_3, "Eunpa Lake Park Bridge.jpg"),
  wolmyeong: p("wolmyeong", "월명공원 수시탑", "Kimhs5400", BY_SA_4, "Wolmyeongparktw.jpg"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

// 지역 대표 사진 (지역 페이지 첫 화면 · 홈과 상위 지역의 카드)
export const areaPhoto: Partial<Record<string, Photo>> = {
  wondosim: photos.customs,
  gogunsan: photos.seonyudo,
  seonyudo: photos.seonyudo,
  sinsido: photos.seawall3,
  eunpa: photos.eunpaBridge,
  saemangeum: photos.sinsiGate,
};

// 지역 페이지 첫 화면은 카드와 다른 사진을 쓸 수 있습니다.
export const areaHero: Partial<Record<string, Photo>> = { ...areaPhoto, gogunsan: photos.seonyuSea };

// 장소 사진
export const placePhoto: Partial<Record<string, Photo>> = {
  "seonyudo-beach": photos.seonyudo,
  mangjubong: photos.seonyudo,
  seomitgil: photos.maldoFold,
  "modern-history-museum": photos.museum,
  "old-customs": photos.customs,
  "modern-architecture": photos.chosenBank,
  "floating-pier": photos.floatingPier,
  hirotsu: photos.hirotsu,
  dongguksa: photos.dongguksa,
  "wolmyeong-park": photos.wolmyeong,
  "eunpa-lake": photos.eunpaBridge,
};

export const credit = (ph: Photo) => `${ph.caption} · 사진 ${ph.author} · ${ph.license}`;
