import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../sections.css";

export const metadata: Metadata = { title: "코스", description: "직접 돌아본 군산 코스. 반나절, 하루, 1박 2일." };

const lengths = ["반나절", "하루", "1박 2일"];

export default function CoursesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>코스</h1>
          <p>직접 돌아본 순서 그대로입니다. 여행 시간에 맞춰 고르세요.</p>
        </header>
        <div className="month-tabs">{lengths.map(l => <span key={l}>{l}</span>)}</div>
        <section className="block"><h2>직접 돌아본 코스</h2><p className="empty">첫 코스를 준비하고 있습니다.</p></section>
      </main>
      <Footer />
    </>
  );
}
