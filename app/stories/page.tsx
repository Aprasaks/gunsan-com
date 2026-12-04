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
          <p>직접 다녀온 방문기, 그리고 허락받고 싣는 후기입니다.</p>
        </header>
        <div className="split">
          <section className="block">
            <h2>방문기</h2>
            <p className="empty">첫 방문기를 준비하고 있습니다.</p>
          </section>
          <section className="block">
            <h2>후기</h2>
            <p className="empty">허락받은 후기만 싣습니다. 아직 등록된 후기가 없습니다.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
