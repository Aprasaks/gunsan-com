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
                  </header>
        <ul className="island-grid">
          {topAreas().map(area => (
            <li key={area.slug}>
              <a className="island-card" href={`/areas/${area.slug}`}>
                <strong>{area.name}</strong>
                {(childAreas(area.slug).length > 0 || area.intro) && <span>{childAreas(area.slug).map(c => c.name).join(", ") || area.intro}</span>}
              </a>
            </li>
          ))}
        </ul>
        <a className="map-link" href="/gogunsan"><strong>고군산군도 3D 지도</strong><span>›</span></a>
      </main>
      <Footer />
    </>
  );
}
