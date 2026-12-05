import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DestinationPage from "@/components/dest/DestinationPage";
import "./dest.css";

export const revalidate = 3600; // 현장 보고 날짜("어제" 등)와 이번 달이 따라가도록

export default function Home() {
  return (
    <>
      <Header />
      <DestinationPage title="군산" subtitle="직접 걸어보고 확인한 군산 여행" photo="/photos/home-hero.webp" photoSmall="/photos/home-hero-1000.webp" />
      <Footer />
    </>
  );
}
