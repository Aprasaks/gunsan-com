import fs from "node:fs";
import path from "node:path";
import { childAreas, guideTopics, relativeDay, reportsIn, topAreas } from "@/lib/data";

// 홈 첫 화면 아래. 사진은 public/photos/home/<이름>.webp 에 파일을 넣으면 저절로 붙고,
// 없으면 회색 자리만 보입니다. 장소 정보는 lib/data.ts 한 곳에서만 옵니다.
function pic(name: string) {
  const rel = `/photos/home/${name}.webp`;
  return fs.existsSync(path.join(process.cwd(), "public", rel)) ? rel : undefined;
}

function Photo({ name, label, ratio }: { name: string; label: string; ratio?: string }) {
  const src = pic(name);
  const style = ratio ? { aspectRatio: ratio } : undefined;
  return src
    ? <img className="ph" src={src} alt={label} loading="lazy" style={style} />
    : <div className="ph ph--empty" role="img" aria-label={`${label} 사진 준비 중`} style={style} />;
}

// 지역 한 줄 소개(사실만). 섬이 딸린 지역은 섬 이름을 그대로 보여 줍니다.
const areaLine: Record<string, string> = {
  wondosim: "근대 건물과 골목, 시장",
  eunpa: "은파호수공원과 시내",
  saemangeum: "새만금방조제와 바다",
};

const courses = [
  { name: "course-half", title: "반나절", sub: "서너 시간, 한 지역" },
  { name: "course-day", title: "하루", sub: "아침부터 저녁까지" },
  { name: "course-overnight", title: "1박 2일", sub: "섬과 원도심을 함께" },
];

const eats = [
  { name: "eat-food", title: "식당" },
  { name: "eat-cafe", title: "카페" },
  { name: "eat-market", title: "시장" },
  { name: "eat-stay", title: "숙소" },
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
                <Photo name={`area-${a.slug}`} label={a.name} />
                <strong>{a.name}</strong>
                <span>{childAreas(a.slug).map(c => c.name).join(" · ") || areaLine[a.slug]}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <a href="/this-month" className="feature">
          <Photo name="month" label={`${month}월의 군산`} ratio="21/9" />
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
              <Photo name={c.name} label={`${c.title} 코스`} />
              <strong>{c.title}</strong><span>{c.sub}</span>
            </a></li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="sec-head"><h2>먹고 자기</h2><a className="more" href="/eat">전체 보기</a></div>
        <ul className="grid grid--4">
          {eats.map(e => (
            <li key={e.name}><a href="/eat" className="item">
              <Photo name={e.name} label={e.title} ratio="4/3" />
              <strong>{e.title}</strong>
            </a></li>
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
