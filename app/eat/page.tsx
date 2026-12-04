import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlaceList from "@/components/PlaceList";
import { places } from "@/lib/data";
import "../sections.css";

export const metadata: Metadata = { title: "먹고 자기", description: "직접 가 본 군산의 먹을 곳, 카페, 시장, 잘 곳." };

export default function EatPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>먹고 자기</h1>
          <p>직접 가 본 곳만 싣습니다. 광고나 협찬으로 순서가 바뀌지 않습니다.</p>
        </header>
        <PlaceList items={places} kinds={["eat", "cafe", "market", "stay"]} empty="직접 가 본 곳부터 채웁니다." />
      </main>
      <Footer />
    </>
  );
}
