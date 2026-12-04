import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../sections.css";

export const metadata: Metadata = { title: "코스", description: "직접 돌아본 군산 코스. 반나절, 하루, 1박 2일." };


export default function CoursesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>코스</h1>
          <p>반나절, 하루, 1박 2일</p>
        </header>
        <p className="empty">아직 올라온 코스가 없습니다.</p>
      </main>
      <Footer />
    </>
  );
}
