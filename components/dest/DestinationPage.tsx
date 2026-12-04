import { areas, childAreas, guideTopics, kindLabel, places, placesIn, relativeDay, reportsIn, topAreas, type Area } from "@/lib/data";
import CheckedDate from "@/components/CheckedDate";

type Props = {
  title: string;
  subtitle: string;
  area?: Area;            // 없으면 군산 전체(홈)
};

export default function DestinationPage({ title, subtitle, area }: Props) {
  const slug = area?.slug;
  const parent = area?.parent ? areas.find(a => a.slug === area.parent) : undefined;
  const subAreas = slug ? childAreas(slug) : topAreas();
  const list = slug ? placesIn(slug) : places;
  const sights = list.filter(p => p.kind === "see");
  const food = list.filter(p => p.kind !== "see");
  const reports = reportsIn(slug).slice(0, 6);
  const month = new Date().getMonth() + 1;

  const tabs = [
    ["reports", "현장 보고"], ["intro", "소개"],
    ...(subAreas.length ? [["areas", slug ? "섬" : "지역"]] : []),
    ["see", "볼거리"], ["eat", "먹고 자기"], ["way", "가는 길"], ["courses", "코스"],
  ];

  return (
    <main id="main-content" className="dest">
      <div className="dest__wrap">
        <nav className="dest__crumbs" aria-label="현재 위치">
          <a href="/">군산</a>
          {parent && <><span>›</span><a href={`/areas/${parent.slug}`}>{parent.name}</a></>}
          {area && <><span>›</span><span>{area.name}</span></>}
        </nav>
        <h1 className="dest__title">{title}</h1>
        <p className="dest__subtitle">{subtitle}</p>
      </div>

      <div className="dest__photo" role="img" aria-label={`${title} 대표 사진 자리`}>
        <span>직접 찍은 {title} 사진이 들어갈 자리</span>
      </div>

      <nav className="dest__tabs" aria-label="페이지 안 메뉴">
        <div className="dest__wrap">{tabs.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
      </nav>

      <div className="dest__wrap dest__layout">
        <div className="dest__main">
          <section id="reports" className="dest-report">
            <header className="dest-report__head">
              <div>
                <p className="dest-report__label">현장 보고</p>
                <h2>지금 {title}</h2>
              </div>
              <div className="dest-report__date"><em>{month}월</em><strong>{new Date().getDate()}</strong></div>
            </header>
            {reports.length === 0 ? (
              <p className="dest-report__empty">
                직접 가서 본 그날의 상황(날씨, 사람, 주차, 물때)을 날짜와 함께 올립니다. 첫 현장 보고를 준비하고 있어요.
              </p>
            ) : (
              <ul className="dest-report__list">
                {reports.map(r => (
                  <li key={r.date + r.title}>
                    <div className="dest-report__thumb" style={r.photo ? { backgroundImage: `url(${r.photo})` } : undefined} />
                    <div><strong>{r.title}</strong><span>{relativeDay(r.date)}</span></div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section id="intro" className="dest-block">
            <p className="dest-intro">{area?.intro ?? "직접 다녀와서 쓴 소개가 들어갈 자리입니다. 이곳이 어떤 곳인지, 왜 가 볼 만한지, 언제 가면 좋은지를 짧게 씁니다."}</p>
          </section>

          {subAreas.length > 0 && (
            <section id="areas" className="dest-block">
              <h2 className="dest-h2">{slug ? `${title}의 섬` : "군산의 지역"}</h2>
              <ul className={subAreas.length === 4 ? "dest-cards dest-cards--two" : "dest-cards"}>
                {subAreas.map((a, i) => (
                  <li key={a.slug}>
                    <a href={`/areas/${a.slug}`}>
                      <div className="dest-cards__img"><span className="dest-cards__no">{i + 1}</span></div>
                      <strong>{a.name}</strong>
                      <span>{childAreas(a.slug).map(c => c.name).join(" · ") || a.intro || "사진·정보 준비 중"}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section id="see" className="dest-block">
            <h2 className="dest-h2">{title}의 볼거리</h2>
            {sights.length === 0 ? <p className="dest-empty">직접 다녀온 곳부터 순서대로 올립니다.</p> : (
              <ul className="dest-cards">
                {sights.map((p, i) => (
                  <li key={p.slug}><a href={`/places/${p.slug}`}>
                    <div className="dest-cards__img"><span className="dest-cards__no">{i + 1}</span></div>
                    <strong>{p.name}</strong><span>{p.intro}</span>
                  </a></li>
                ))}
              </ul>
            )}
          </section>

          <section id="eat" className="dest-block">
            <h2 className="dest-h2">먹고 자기</h2>
            {food.length === 0 ? <p className="dest-empty">직접 가 본 식당·카페·숙소만 올립니다. 광고나 협찬은 받지 않습니다.</p> : (
              <ul className="dest-rows">
                {food.map(p => <li key={p.slug}><a href={`/places/${p.slug}`}><em>{kindLabel[p.kind]}</em><strong>{p.name}</strong><span>{p.intro}</span></a></li>)}
              </ul>
            )}
          </section>

          <section id="way" className="dest-block">
            <h2 className="dest-h2">가는 길 · 주차</h2>
            <p className="dest-empty">자가용, 버스, 주차장 위치를 직접 확인해서 올립니다.</p>
          </section>

          <section id="courses" className="dest-block">
            <h2 className="dest-h2">코스</h2>
            <ul className="dest-chips">
              {["반나절", "하루", "1박 2일"].map(c => <li key={c}><a href="/courses">{c}<em>준비 중</em></a></li>)}
            </ul>
          </section>

          <CheckedDate date={area?.checkedAt} />
        </div>

        <aside className="dest__side">
          <div className="side-box">
            <p className="side-box__kicker">둘러보기</p>
            <h2>군산</h2>
            <ul className="side-tree">
              {topAreas().map(a => {
                const kids = childAreas(a.slug);
                const open = a.slug === slug || a.slug === area?.parent;
                return kids.length ? (
                  <li key={a.slug}>
                    <details open={open}>
                      <summary>{a.name}</summary>
                      <ul>
                        <li><a href={`/areas/${a.slug}`}>{a.name} 전체</a></li>
                        {kids.map(k => <li key={k.slug}><a href={`/areas/${k.slug}`} aria-current={k.slug === slug ? "page" : undefined}>{k.name}</a></li>)}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={a.slug}><a className="side-tree__leaf" href={`/areas/${a.slug}`} aria-current={a.slug === slug ? "page" : undefined}>{a.name}</a></li>
                );
              })}
              <li><a className="side-tree__leaf" href="/this-month">이번 달 군산</a></li>
            </ul>
          </div>
          <div className="side-box">
            <p className="side-box__kicker">여행 준비</p>
            <ul className="side-links">
              {guideTopics.map(t => <li key={t.id}><a href={`/guide#${t.id}`}>{t.title}<span>{t.desc}</span></a></li>)}
            </ul>
          </div>
          <div className="side-box side-box--promise">
            <strong>광고 없는 군산 여행 안내</strong>
            <p>직접 다녀온 곳만, 확인한 날짜와 함께 싣습니다.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
