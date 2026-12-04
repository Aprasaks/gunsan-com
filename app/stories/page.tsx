import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../sections.css";

export const metadata: Metadata = {
  title: "이야기",
  description: "군산에 다녀온 방문기와 후기.",
};

export default function StoriesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>이야기</h1>
          <p>방문기와 후기</p>
        </header>
        <p className="empty">아직 올라온 이야기가 없습니다.</p>
      </main>
      <Footer />
    </>
  );
}
