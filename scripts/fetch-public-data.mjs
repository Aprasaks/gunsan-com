// 공공데이터포털에서 군산 자료만 받아 lib/public-data/*.json 으로 저장합니다.
// 실행: node --env-file=.env.local scripts/fetch-public-data.mjs
// 키(DATA_GO_KR_KEY)는 .env.local 에만 두고, 저장 파일에는 넣지 않습니다.
import fs from "node:fs";

const KEY = process.env.DATA_GO_KR_KEY;
if (!KEY) { console.error("DATA_GO_KR_KEY 가 없습니다 (.env.local)"); process.exit(1); }
const OUT = new URL("../lib/public-data/", import.meta.url);
fs.mkdirSync(OUT, { recursive: true });

const isGunsan = s => typeof s === "string" && s.includes("군산시");

async function pageAll(base, pick) {
  const rows = [];
  for (let page = 1; ; page++) {
    const url = `${base}&serviceKey=${encodeURIComponent(KEY)}&pageNo=${page}&numOfRows=1000&type=json`;
    const res = await fetch(url);
    const json = await res.json();
    const body = json.body ?? json.response?.body;
    if (!body) throw new Error(`응답 오류: ${JSON.stringify(json).slice(0, 200)}`);
    const items = [].concat(body.items?.item ?? body.items ?? []);
    rows.push(...items.filter(pick));
    if (page * 1000 >= Number(body.totalCount) || items.length === 0) return { rows, total: Number(body.totalCount) };
  }
}

const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);

// 1) 전국주차장정보표준데이터 → 군산시
{
  const { rows, total } = await pageAll("http://api.data.go.kr/openapi/tn_pubr_prkplce_info_api?",
    r => isGunsan(r.insttNm) || isGunsan(r.rdnmadr) || isGunsan(r.lnmadr));
  const parking = rows.map(r => ({
    id: r.prkplceNo,
    name: r.prkplceNm.trim(),
    kind: r.prkplceSe,            // 공영/민영
    type: r.prkplceType,          // 노외/노상/부설
    address: (r.rdnmadr || r.lnmadr || "").trim(),
    spaces: Number(r.prkcmprt) || null,
    days: r.operDay,
    weekday: [r.weekdayOperOpenHhmm, r.weekdayOperColseHhmm],
    sat: [r.satOperOperOpenHhmm, r.satOperCloseHhmm],
    holiday: [r.holidayOperOpenHhmm, r.holidayCloseOpenHhmm],
    fee: r.parkingchrgeInfo,      // 무료/유료/혼합
    basicTime: r.basicTime, basicCharge: r.basicCharge,
    addTime: r.addUnitTime, addCharge: r.addUnitCharge,
    dayTicket: r.dayCmmtkt,
    note: r.spcmnt,
    phone: r.phoneNumber,
    lat: Number(r.latitude) || null, lng: Number(r.longitude) || null,
    referenceDate: r.referenceDate,
  }));
  fs.writeFileSync(new URL("parking.json", OUT), JSON.stringify({
    source: "공공데이터포털 전국주차장정보표준데이터", sourceUrl: "https://www.data.go.kr/data/15012896/standard.do",
    fetchedAt: today, items: parking }, null, 1));
  console.log(`주차장: 전국 ${total}곳 중 군산 ${parking.length}곳`);
}
