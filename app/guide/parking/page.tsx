import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { hours, parkingAreas, parkingIn, parkingSource, parking } from "@/lib/public-data/parking";
import "../../sections.css";

export const metadata: Metadata = {
  title: "공영주차장",
  description: `군산 공영주차장 ${parking.length}곳 — 고군산군도, 원도심, 은파·시내. 면수, 요금, 운영시간.`,
};

const mapLink = (name: string, lat: number | null, lng: number | null) =>
  lat && lng ? `https://map.kakao.com/link/map/${encodeURIComponent(name)},${lat},${lng}` : undefined;

export default function ParkingPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <nav className="crumbs-plain" aria-label="현재 위치"><a href="/guide">여행 준비</a> / 주차</nav>
        <header className="section-page__head">
          <h1>공영주차장</h1>
          <p>군산시가 관리하는 공영주차장 {parking.length}곳</p>
        </header>

        <p className="source">
          공식 자료 · <a href={parkingSource.url} target="_blank" rel="noopener noreferrer">{parkingSource.name}</a>
          {" "}(기준일 {parkingSource.referenceDate}). 현장에서 직접 확인한 정보가 아니며, 요금·운영시간은 바뀔 수 있습니다.
        </p>

        <nav className="jump" aria-label="지역">
          {parkingAreas.map(a => parkingIn(a.key).length > 0 &&
            <a key={a.key} href={`#${a.key}`}>{a.name} <span>{parkingIn(a.key).length}</span></a>)}
        </nav>

        {parkingAreas.map(a => {
          const list = parkingIn(a.key);
          if (!list.length) return null;
          return (
            <section key={a.key} id={a.key} className="park-sec">
              <h2>{a.name}<span>{list.length}곳</span></h2>
              <table className="park">
                <thead><tr><th>위치</th><th>면수</th><th>요금</th><th>운영</th><th><span className="sr-only">지도</span></th></tr></thead>
                <tbody>
                  {list.map(p => {
                    const map = mapLink(p.label, p.lat, p.lng);
                    return (
                      <tr key={p.id}>
                        <td><strong>{p.label}</strong><small>{p.dong || p.name}{p.type ? ` · ${p.type}` : ""}</small></td>
                        <td>{p.spaces ?? "–"}</td>
                        <td className={p.fee === "무료" ? "" : "paid"}>{p.fee || "–"}</td>
                        <td>{hours(p)}</td>
                        <td>{map && <a href={map} target="_blank" rel="noopener noreferrer">지도</a>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
