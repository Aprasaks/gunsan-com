import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GogunsanMap3D from "@/components/GogunsanMap3D";
import "./gogunsan.css";

export const metadata: Metadata = {
  title: "고군산군도 3D로 둘러보기",
  description: "선유도, 장자도, 대장도, 무녀도, 신시도, 말도. 고군산군도의 섬들을 3D 지도로 미리 둘러보세요.",
};

export default function GogunsanPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="gogunsan">
        <header className="gogunsan__head">
          <span className="gogunsan__kicker">GOGUNSAN ISLANDS · 3D</span>
          <h1>고군산군도,<br /><em>섬 안으로</em> 들어가 보기</h1>
          <p>섬 이름을 누르면 그 섬으로 날아가요. 손가락으로 돌리고 확대해서 마을과 해변을 미리 둘러보세요.</p>
        </header>
        <GogunsanMap3D />
      </main>
      <Footer />
    </>
  );
}
