import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../sections.css";

export const revalidate = 86400; // 달이 바뀌면 하루 안에 따라감

export const metadata: Metadata = { title: "이번 달", description: "지금 군산에 가면 볼 수 있는 것. 축제, 계절 풍경, 물때." };

export default function ThisMonthPage() {
  const now = new Date().getMonth() + 1;
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>이번 달 군산</h1>
          <p>지금 가면 볼 수 있는 것만 모읍니다. 축제·행사는 날짜를 확인한 것만 올립니다.</p>
        </header>
        <div className="month-tabs" aria-label="월">
          {Array.from({ length: 12 }, (_, i) => ((now - 1 + i) % 12) + 1).map(m => (
            <span key={m} className={m === now ? "now" : undefined}>{m}월</span>
          ))}
        </div>
        <div className="split">
          <section className="block"><h2>축제 · 행사</h2><p className="empty">확인된 일정이 아직 없습니다.</p></section>
          <section className="block"><h2>이 계절에 볼 것</h2><p className="empty">직접 다녀와서 채웁니다.</p></section>
        </div>
      </main>
      <Footer />
    </>
  );
}
