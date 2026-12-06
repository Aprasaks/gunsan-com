import { childAreas, guideTopics, relativeDay, reportsIn, topAreas } from "@/lib/data";
import { areaPhoto, photos, type Photo } from "@/lib/photos";
import Pic from "@/components/Pic";

// 홈 첫 화면 아래 안내판. 사진은 lib/photos.ts 한 곳에서 오고, 모두 출처를 밝힙니다.
// 지역 한 줄 소개(사실만). 섬이 딸린 지역은 섬 이름을 그대로 보여 줍니다.
const areaLine: Record<string, string> = {
  wondosim: "근대 건물과 골목, 시장",
  eunpa: "은파호수공원과 시내",
  saemangeum: "새만금방조제와 바다",
};

const courses: { name: string; title: string; sub: string; photo: Photo }[] = [
  { name: "half", title: "반나절", sub: "원도심 근대 건물 걷기", photo: photos.chosenBank },
  { name: "day", title: "하루", sub: "다리 건너 고군산군도까지", photo: photos.seonyudo },
  { name: "overnight", title: "1박 2일", sub: "새만금 지나 섬과 원도심을 함께", photo: photos.seawall3 },
];

// 먹고 자기는 아직 직접 가 본 곳이 없어 사진 없이 길잡이만 둡니다.
const eats = [
  { name: "food", title: "식당", sub: "가 본 곳부터 올립니다" },
  { name: "cafe", title: "카페", sub: "원도심 · 은파" },
  { name: "market", title: "시장", sub: "공설시장 · 수산물" },
  { name: "stay", title: "숙소", sub: "원도심 · 고군산" },
];

export default function HomeSections() {
  const month = new Date(Date.now() + 9 * 3600e3).getUTCMonth() + 1;
  const reports = reportsIn().slice(0, 8);

  return (
    <div className="wrap home">
      {reports.length > 0 && (
        <section className="sec">
          <div className="sec-head"><h2>현장 보고</h2><span className="sec-meta">{relativeDay(reports[0].date)}</span></div>
          <ul className="row-scroll">
            {reports.map(r => (
              <li key={r.date + r.title} className="item">
                {r.photo ? <img className="ph" src={r.photo} alt={r.title} loading="lazy" /> : <div className="ph ph--empty" />}
                <strong>{r.title}</strong><time dateTime={r.date}>{relativeDay(r.date)}</time>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="sec">
        <div className="sec-head"><h2>어디로 갈까</h2><a className="more" href="/areas">지역 전체</a></div>
        <ul className="grid grid--2">
          {topAreas().map(a => (
            <li key={a.slug}>
              <a href={`/areas/${a.slug}`} className="item">
                <Pic photo={areaPhoto[a.slug]} label={a.name} />
                <strong>{a.name}</strong>
                <span>{childAreas(a.slug).map(c => c.name).join(" · ") || areaLine[a.slug]}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <a href="/this-month" className="feature">
          <Pic photo={photos.seonyuSea} label={`${month}월의 군산`} ratio="21/9" />
          <div className="feature__text">
            <h2>{month}월의 군산</h2>
            <span>축제, 행사, 계절 풍경</span>
          </div>
        </a>
      </section>

      <section className="sec">
        <div className="sec-head"><h2>코스</h2><a className="more" href="/courses">코스 전체</a></div>
        <ul className="grid">
          {courses.map(c => (
            <li key={c.name}><a href="/courses" className="item">
              <Pic photo={c.photo} label={`${c.title} 코스`} />
              <strong>{c.title}</strong><span>{c.sub}</span>
            </a></li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="sec-head"><h2>먹고 자기</h2><a className="more" href="/eat">전체 보기</a></div>
        <ul className="guide-list">
          {eats.map(e => (
            <li key={e.name}><a href="/eat"><strong>{e.title}</strong><span>{e.sub}</span></a></li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="sec-head"><h2>여행 준비</h2><a className="more" href="/guide">전체 보기</a></div>
        <ul className="guide-list">
          {guideTopics.map(t => (
            <li key={t.id}><a href={`/guide#${t.id}`}><strong>{t.title}</strong><span>{t.desc}</span></a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
