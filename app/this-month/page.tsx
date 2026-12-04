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
          <h1>{now}월의 군산</h1>
          <p>축제, 행사, 계절 풍경</p>
        </header>
        <p className="empty">아직 올라온 소식이 없습니다.</p>
      </main>
      <Footer />
    </>
  );
}
