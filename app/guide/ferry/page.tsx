import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../../sections.css";

export const metadata: Metadata = {
  title: "여객선",
  description: "군산에서 배로 가는 섬: 장자도–말도(섬잇길), 어청도, 연도, 개야도. 항로, 하루 운항 횟수, 예매처.",
};

// 군산시 문화관광 '국내여객선' 표의 사실을 옮겼습니다. 시간표는 달마다 바뀌어 원문으로 연결합니다.
const routes = [
  { ship: "고군산 카훼리호", from: "장자도", to: "말도", stops: "관리도 · 방축도 · 명도 · 말도", time: "45분", runs: "평일 3회 · 주말 4회", note: "고군산 섬잇길(방축도~말도)로 가는 배" },
  { ship: "어청 카훼리호", from: "군산", to: "어청도", stops: "어청도", time: "120분", runs: "월~목 1회 · 금~일 2회" },
  { ship: "섬사랑6호", from: "군산", to: "연도", stops: "연도", time: "70분", runs: "매일 2회" },
  { ship: "개야 카훼리호", from: "군산", to: "개야도", stops: "개야도 · 죽도", time: "50분", runs: "매일 2회" },
];

const SEEN = "2026-12-05";

export default function FerryPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <nav className="crumbs-plain" aria-label="현재 위치"><a href="/guide">여행 준비</a> / 여객선</nav>
        <header className="section-page__head">
          <h1>여객선</h1>
          <p>다리로 갈 수 없는 섬은 배를 탑니다</p>
        </header>

        <p className="source">
          공식 자료 · <a href="https://tour.gunsan.go.kr/tour/m2806" target="_blank" rel="noopener noreferrer">군산시 문화관광 · 국내여객선</a>,{" "}
          <a href="https://tour.gunsan.go.kr/tour/m2196" target="_blank" rel="noopener noreferrer">여객선 시간표</a> ({SEEN} 확인).
          운항 횟수는 계절과 날씨에 따라 바뀌니, 출발 전 시간표와 운항 여부를 꼭 확인하세요.
        </p>

        <section className="park-sec">
          <h2>항로</h2>
          <table className="park">
            <thead><tr><th>배</th><th>걸리는 시간</th><th>하루 운항</th></tr></thead>
            <tbody>
              {routes.map(r => (
                <tr key={r.ship}>
                  <td><strong>{r.from} → {r.to}</strong><small>{r.ship} · {r.stops}{r.note ? ` · ${r.note}` : ""}</small></td>
                  <td>{r.time}</td>
                  <td>{r.runs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="park-sec">
          <h2>타는 곳</h2>
          <dl className="facts">
            <div><dt>장자도 선착장</dt><dd>군산시 옥도면 장자도리 47-1 · 063-464-4614 · 관리도, 방축도, 명도, 말도</dd></div>
            <div><dt>군산 연안여객터미널</dt><dd>임해로 378-8 · 어청도, 연도, 개야도 · 시내버스 7번, 85번 (군산역·군산터미널에서)</dd></div>
          </dl>
        </section>

        <section className="park-sec">
          <h2>시간표 · 예매 · 결항</h2>
          <ul className="guide-grid">
            <li><strong>이달 시간표</strong><span>섬마다 달마다 올라옵니다</span><a className="guide-link" href="https://tour.gunsan.go.kr/tour/m2196" target="_blank" rel="noopener noreferrer">군산시 문화관광 ›</a></li>
            <li><strong>예매</strong><span>주말은 일찍 매진되는 편</span><a className="guide-link" href="https://island.theksa.co.kr/page/main" target="_blank" rel="noopener noreferrer">한국해운조합 예매 ›</a></li>
            <li><strong>운항 여부</strong><span>날씨로 인한 결항 확인</span><a className="guide-link" href="https://www.komsa.or.kr/prog/pssgCurState/kor/sub03_0202/list.do" target="_blank" rel="noopener noreferrer">한국해양교통안전공단 ›</a></li>
            <li><strong>문의</strong><span>(유)대원종합선기 1644-8774 · 군산지방해양수산청 063-441-2223</span></li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
