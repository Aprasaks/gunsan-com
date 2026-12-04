import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { childAreas, topAreas } from "@/lib/data";
import "../sections.css";

export const metadata: Metadata = { title: "지역", description: "원도심부터 고군산군도까지, 군산을 지역별로." };

export default function AreasPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>지역</h1>
          <p>군산을 지역별로 나눴습니다. 지역마다 볼거리·먹을 곳·잘 곳·가는 길이 한 페이지에 있습니다.</p>
        </header>
        <ul className="island-grid">
          {topAreas().map(area => (
            <li key={area.slug}>
              <a className="island-card" href={`/areas/${area.slug}`}>
                <strong>{area.name}</strong>
                <span>{childAreas(area.slug).map(c => c.name).join(" · ") || area.intro || "사진·정보 준비 중"}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="map-link" href="/gogunsan"><strong>고군산군도 지도로 보기</strong><span>3D 지도 ›</span></a>
      </main>
      <Footer />
    </>
  );
}
