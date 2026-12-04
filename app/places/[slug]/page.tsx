import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckedDate from "@/components/CheckedDate";
import { areas, kindLabel, places } from "@/lib/data";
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
  const rows = [["가는 길 · 주차", place.way], ["운영시간 · 휴무", place.hours], ["요금", place.price], ["화장실 · 편의", place.facility]] as const;

  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <a className="section-page__back" href={`/areas/${place.area}`}>‹ {area?.name}</a>
        <header className="section-page__head">
          <h1>{place.name}</h1>
          <p>{kindLabel[place.kind]}{place.intro && ` · ${place.intro}`}</p>
        </header>
        <div className="island-photo">대표 사진 자리</div>
        {rows.map(([title, value]) => (
          <section key={title} className="block"><h2>{title}</h2><p className="empty">{value ?? "아직 확인한 정보가 없습니다."}</p></section>
        ))}
        <CheckedDate date={place.checkedAt} />
      </main>
      <Footer />
    </>
  );
}
