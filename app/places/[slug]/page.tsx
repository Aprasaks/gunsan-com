import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckedDate from "@/components/CheckedDate";
import { areas, kindLabel, places } from "@/lib/data";
import { placePhoto } from "@/lib/photos";
import { Credit } from "@/components/Pic";
import "../../sections.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => places.map(p => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const place = places.find(p => p.slug === slug);
  return place ? { title: place.name, description: place.intro } : {};
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params;
  const place = places.find(p => p.slug === slug);
  if (!place) notFound();
  const area = areas.find(a => a.slug === place.area);
  const photo = placePhoto[place.slug];
  // 비어 있는 칸은 숨깁니다. 직접 확인한 장소만 빈 칸을 "아직 확인 전"으로 보여 줍니다.
  const rows = ([["가는 길 · 주차", place.way], ["운영시간 · 휴무", place.hours], ["요금", place.price], ["화장실 · 편의", place.facility]] as const)
    .filter(([, v]) => v || place.checkedAt);

  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <a className="section-page__back" href={`/areas/${place.area}`}>‹ {area?.name}</a>
        <header className="section-page__head">
          <h1>{place.name}</h1>
          <p>{kindLabel[place.kind]}{place.intro && ` · ${place.intro}`}</p>
        </header>
        {photo && (
          <figure className="place-photo">
            <img src={photo.src} srcSet={`${photo.small} 800w, ${photo.src} 1800w`} sizes="(max-width:900px) 100vw, 860px" alt={photo.caption} fetchPriority="high" />
            <figcaption><Credit photo={photo} /></figcaption>
          </figure>
        )}
        {place.source && (
          <p className="source">
            공식 자료 · <a href={place.source.url} target="_blank" rel="noopener noreferrer">{place.source.name}</a> ({place.source.seenAt} 확인).
            {" "}군산닷컴이 현장에서 직접 확인한 정보는 아닙니다.
          </p>
        )}
        {place.about && place.about.length > 0 && (
          <section className="block"><h2>알아 둘 점</h2><ul className="about">{place.about.map(t => <li key={t}>{t}</li>)}</ul></section>
        )}
        {rows.map(([title, value]) => (
          <section key={title} className="block"><h2>{title}</h2><p className="empty">{value ?? "아직 확인한 정보가 없습니다."}</p></section>
        ))}
        <CheckedDate date={place.checkedAt} />
      </main>
      <Footer />
    </>
  );
}
