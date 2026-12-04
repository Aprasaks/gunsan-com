import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { guideTopics } from "@/lib/data";
import "../sections.css";

export const metadata: Metadata = { title: "여행 준비", description: "군산 가는 길, 시내 이동, 주차, 여객선, 물때, 화장실." };

export default function GuidePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>여행 준비</h1>
          <p>여기저기 흩어진 실용 정보를 한곳에 모읍니다.</p>
        </header>
        <ul className="guide-grid">
          {guideTopics.map(t => (
            <li key={t.id} id={t.id}><strong>{t.title}</strong><span>{t.desc}</span><em>확인 중</em></li>
          ))}
        </ul>
        <p className="note">공식 안내는 <a href="https://www.gunsan.go.kr/tour" target="_blank" rel="noopener noreferrer">군산시 문화관광</a>에서도 볼 수 있습니다.</p>
      </main>
      <Footer />
    </>
  );
}
