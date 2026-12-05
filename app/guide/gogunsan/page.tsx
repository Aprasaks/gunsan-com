import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { parkingIn } from "@/lib/public-data/parking";
import "../../sections.css";

export const metadata: Metadata = {
  title: "고군산군도 가는 법",
  description: "신시도·무녀도·선유도·장자도까지 자동차, 시내버스, 여객선으로 가는 법과 주차.",
};

const SEEN = "2026-12-05";

export default function GogunsanWayPage() {
  const lots = parkingIn("gogunsan");
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <nav className="crumbs-plain" aria-label="현재 위치"><a href="/guide">여행 준비</a> / 고군산군도 가는 법</nav>
        <header className="section-page__head">
          <h1>고군산군도 가는 법</h1>
          <p>새만금방조제 · 신시도 · 무녀도 · 선유도 · 장자도</p>
        </header>

        <p className="source">
          공식 자료 · <a href="https://tour.gunsan.go.kr/tour/m2197" target="_blank" rel="noopener noreferrer">군산시 문화관광 · 고군산군도 교통안내</a> ({SEEN} 확인).
          버스 시각은 바뀔 수 있으니 군산버스공동관리위원회(063-443-3077)에 확인하세요.
        </p>

        <section className="park-sec">
          <h2>자동차</h2>
          <ul className="about">
            <li>신시도(새만금광장)에서 무녀도, 선유도, 장자도까지 차로 들어갈 수 있습니다.</li>
            <li>섬 안 주차장이 좁아 주말에는 일찍 가야 합니다. 선유2구 주차장은 대형버스도 댈 수 있고, 장자도 주차장은 유료입니다.</li>
          </ul>
          <p className="source" style={{ marginTop: 12 }}>
            공영주차장 {lots.length}곳 (선유도 · 장자도) → <a href="/guide/parking#gogunsan">주차장 목록</a>
          </p>
        </section>

        <section className="park-sec">
          <h2>시내버스</h2>
          <ul className="about">
            <li>군산대학교 정문에서 신시도 · 무녀도 · 선유도 · 장자도로 가는 버스로 갈아탑니다. 매시 10분 출발, 첫차 06:10 · 막차 20:10.</li>
            <li>군산역에서는 7번, 11 · 12 · 13 · 15 · 16 · 17 · 19번을 타고 군산대 정문에서 내려 갈아탑니다.</li>
            <li>시외버스터미널에서는 7 · 8 · 9번으로 비응항 환승장까지 가서 99번(매시 40분)으로 갈아타는 길도 있습니다.</li>
          </ul>
        </section>

        <section className="park-sec">
          <h2>배 · 유람선</h2>
          <ul className="about">
            <li>관리도, 방축도, 명도, 말도(고군산 섬잇길)는 장자도 선착장에서 여객선을 탑니다. → <a href="/guide/ferry">여객선 안내</a></li>
            <li>선유도 유람선: 063-442-8845 (옥도면 선유도3길 47)</li>
          </ul>
        </section>

        <section className="park-sec">
          <h2>물때</h2>
          <ul className="about">
            <li>무녀도 쥐똥섬처럼 썰물 때만 걸어 들어가는 곳은 물때를 꼭 확인하세요. → <a href="https://www.khoa.go.kr/swtc/main.do" target="_blank" rel="noopener noreferrer">국립해양조사원 바다누리</a></li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
