import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { guideTopics } from "@/lib/data";
import { parking } from "@/lib/public-data/parking";
import "../sections.css";

export const metadata: Metadata = { title: "여행 준비", description: "군산 가는 길, 시내 이동, 주차, 여객선, 물때, 화장실." };

export default function GuidePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>여행 준비</h1>
          <p>군산 가는 길부터 화장실까지</p>
        </header>
        <ul className="guide-grid">
          {guideTopics.map(t => (
            <li key={t.id} id={t.id}><strong>{t.title}</strong><span>{t.desc}</span>
              {t.id === "parking" && <a className="guide-link" href="/guide/parking">공영주차장 {parking.length}곳 ›</a>}
              {t.id === "getting-around" && <a className="guide-link" href="/guide/gogunsan">고군산군도 가는 법 ›</a>}
              {t.id === "ferry" && <a className="guide-link" href="/guide/ferry">항로 · 예매 ›</a>}
            </li>
          ))}
        </ul>
        <p className="note">공식 안내는 <a href="https://www.gunsan.go.kr/tour" target="_blank" rel="noopener noreferrer">군산시 문화관광</a>에서도 볼 수 있습니다.</p>
      </main>
      <Footer />
    </>
  );
}
