import { areas, childAreas, guideTopics, kindLabel, places, placesIn, relativeDay, reportsIn, topAreas, type Area } from "@/lib/data";
import CheckedDate from "@/components/CheckedDate";
import HomeSections from "@/components/home/HomeSections";
import Pic, { Credit } from "@/components/Pic";
import { areaHero, areaPhoto, placePhoto } from "@/lib/photos";

type Props = { title: string; subtitle: string; area?: Area; photo?: string; photoSmall?: string };

function Photo({ label, src }: { label: string; src?: string }) {
  return src
    ? <img className="ph" src={src} alt={label} loading="lazy" />
    : <div className="ph ph--empty" role="img" aria-label={`${label} 사진 준비 중`} />;
}

export default function DestinationPage({ title, subtitle, area, photo: homePhoto, photoSmall: homeSmall }: Props) {
  const slug = area?.slug;
  const heroPhoto = slug ? areaHero[slug] : undefined;
  const photo = heroPhoto?.src ?? homePhoto;
  const photoSmall = heroPhoto?.small ?? homeSmall;
  const parent = area?.parent ? areas.find(a => a.slug === area.parent) : undefined;
  const subAreas = slug ? childAreas(slug) : topAreas();
  const list = slug ? placesIn(slug) : places;
  const sights = list.filter(p => p.kind === "see");
  const food = list.filter(p => p.kind !== "see");
  const reports = reportsIn(slug).slice(0, 8);

  // 내용이 있는 칸만 보여 줍니다. 빈 칸은 장소·보고를 등록하는 순간 저절로 나타납니다.
  const tabs = ([
    ["reports", "현장 보고", reports.length > 0],
    ["intro", "소개", !!area?.intro],
    ["areas", slug ? "섬" : "지역", subAreas.length > 0],
    ["see", "볼거리", sights.length > 0],
    ["eat", "먹고 자기", food.length > 0],
  ] as const).filter(([, , show]) => show);

  const hero = (
    <>
      {/* 첫 화면: 화면 폭 전체를 사진 한 장이 채우고, 제목은 사진 위 왼쪽 아래에 얹습니다.
          사진이 없으면 먹색 바탕만 깔립니다. 지역 사진은 출처를 오른쪽 아래에 밝힙니다. */}
      <section className={`hero${area ? "" : " hero--home"}${photo ? "" : " hero--empty"}`}>
        {photo && <img className="hero__img" src={photo} srcSet={photoSmall ? `${photoSmall} ${heroPhoto ? 800 : 1000}w, ${photo} ${heroPhoto ? 1800 : 2000}w` : undefined} sizes="100vw" alt={heroPhoto?.caption ?? `${title} 풍경`} fetchPriority="high" />}
        {heroPhoto && <Credit photo={heroPhoto} className="hero__credit" />}
        <div className="wrap hero__text">
          {area && (
            <nav className="crumbs" aria-label="현재 위치">
              <a href="/">군산</a>
              {parent && <> / <a href={`/areas/${parent.slug}`}>{parent.name}</a></>}
            </nav>
          )}
          <h1 className="dest-title">{title}</h1>
          {subtitle && <p className="dest-sub">{subtitle}</p>}
        </div>
      </section>
    </>
  );

  // 홈은 지역 페이지와 달리 사진 위주의 안내판(지역 · 이번 달 · 코스 · 먹고 자기 · 여행 준비)을 보여 줍니다.
  if (!area) return <main id="main-content" className="dest">{hero}<HomeSections /></main>;

  return (
    <main id="main-content" className="dest">
      {hero}

      {tabs.length > 1 && (
        <nav className="tabs" aria-label="페이지 안 메뉴">
          <div className="wrap">{tabs.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        </nav>
      )}

      <div className="wrap layout">
        <div>
          {reports.length > 0 && (
            <section id="reports" className="sec">
              <div className="sec-head">
                <h2>현장 보고</h2>
                <span className="sec-meta">{relativeDay(reports[0].date)}</span>
              </div>
              <ul className="row-scroll">
                {reports.map(r => (
                  <li key={r.date + r.title} className="item">
                    <Photo label={r.title} src={r.photo} />
                    <strong>{r.title}</strong>
                    <time dateTime={r.date}>{relativeDay(r.date)}</time>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {area?.intro && <section id="intro" className="sec"><p className="lede">{area.intro}</p></section>}

          {subAreas.length > 0 && (
            <section id="areas" className="sec">
              <div className="sec-head"><h2>{slug ? `${title}의 섬` : "지역"}</h2></div>
              <ul className={subAreas.length === 4 ? "grid grid--2" : "grid"}>
                {subAreas.map(a => (
                  <li key={a.slug}>
                    <a href={`/areas/${a.slug}`} className="item">
                      <Pic photo={areaPhoto[a.slug]} label={a.name} />
                      <strong>{a.name}</strong>
                      {(childAreas(a.slug).length > 0 || a.intro) && <span>{childAreas(a.slug).map(c => c.name).join(", ") || a.intro}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {sights.length > 0 && (
            <section id="see" className="sec">
            <div className="sec-head"><h2>볼거리</h2></div>
              <ul className="grid">
                {sights.map((p, i) => (
                  <li key={p.slug}><a href={`/places/${p.slug}`} className="item">
                    <Pic photo={placePhoto[p.slug]} label={p.name} />
                    <strong><b>{i + 1}</b>{p.name}</strong><span>{p.intro}</span>
                  </a></li>
                ))}
              </ul>
            </section>
          )}

          {food.length > 0 && (
            <section id="eat" className="sec">
            <div className="sec-head"><h2>먹고 자기</h2></div>
              <ul className="rows">
                {food.map(p => <li key={p.slug}><a href={`/places/${p.slug}`}><em>{kindLabel[p.kind]}</em><strong>{p.name}</strong><span>{p.intro}</span></a></li>)}
              </ul>
            </section>
          )}

          <CheckedDate date={area?.checkedAt} />
        </div>

        <aside className="side">
          <h2 className="side-title">군산 둘러보기</h2>
          <ul className="tree">
            {topAreas().map(a => {
              const kids = childAreas(a.slug);
              const here = a.slug === slug || a.slug === area?.parent;
              return (
                <li key={a.slug}>
                  <a href={`/areas/${a.slug}`} aria-current={a.slug === slug ? "page" : undefined}>{a.name}</a>
                  {kids.length > 0 && here && (
                    <ul>{kids.map(k => <li key={k.slug}><a href={`/areas/${k.slug}`} aria-current={k.slug === slug ? "page" : undefined}>{k.name}</a></li>)}</ul>
                  )}
                </li>
              );
            })}
            <li><a href="/this-month">이번 달 군산</a></li>
          </ul>

          <h2 className="side-title">여행 준비</h2>
          <ul className="tree">
            {guideTopics.map(t => <li key={t.id}><a href={`/guide#${t.id}`}>{t.title}</a></li>)}
          </ul>

        </aside>
      </div>
    </main>
  );
}
