import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DestinationPage from "@/components/dest/DestinationPage";
import { areas } from "@/lib/data";
import "../../dest.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const revalidate = 3600;
export const generateStaticParams = () => areas.map(a => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = areas.find(a => a.slug === slug);
  return area ? { title: area.name, description: area.intro ?? `군산 ${area.name} 여행 정보 — 볼거리, 먹고 자기, 가는 길` } : {};
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = areas.find(a => a.slug === slug);
  if (!area) notFound();
  const parent = areas.find(a => a.slug === area.parent);
  return (
    <>
      <Header />
      <DestinationPage title={area.name} subtitle={parent ? `${parent.name}의 섬` : "군산"} area={area} />
      <Footer />
    </>
  );
}
