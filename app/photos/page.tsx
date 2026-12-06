import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { photos } from "@/lib/photos";
import "../sections.css";

export const metadata: Metadata = { title: "사진 출처", description: "군산닷컴에 쓴 사진의 작가, 라이선스, 원본 주소." };

export default function PhotoCreditsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section-page">
        <header className="section-page__head">
          <h1>사진 출처</h1>
          <p>직접 찍은 사진이 생기기 전까지, 이용 조건이 분명한 공개 사진을 씁니다</p>
        </header>
        <p className="source">
          아래 사진은 위키미디어 공용에 올라온 크리에이티브 커먼즈(CC BY, CC BY-SA) 또는 공공누리 제1유형 사진입니다.
          크기만 줄여 썼고, 첫 화면 사진은 화면에 맞게 가장자리가 잘려 보일 수 있습니다. CC BY-SA 사진은 같은 조건으로 다시 쓸 수 있습니다.
          홈 첫 화면 사진은 군산닷컴이 직접 찍었습니다.
        </p>
        <table className="photo-credits">
          <thead><tr><th><span className="sr-only">사진</span></th><th>무엇</th><th>작가</th><th>라이선스</th></tr></thead>
          <tbody>
            {Object.values(photos).map(ph => (
              <tr key={ph.src}>
                <td><a href={ph.page} target="_blank" rel="noopener noreferrer"><img src={ph.small} alt={ph.caption} loading="lazy" /></a></td>
                <td><a href={ph.page} target="_blank" rel="noopener noreferrer">{ph.caption}</a></td>
                <td>{ph.author}</td>
                <td><a href={ph.licenseUrl} target="_blank" rel="noopener noreferrer license">{ph.license}</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      <Footer />
    </>
  );
}
