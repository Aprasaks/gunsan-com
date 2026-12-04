const links = [
  ["지역", "/areas"], ["먹고 자기", "/eat"], ["코스", "/courses"],
  ["이번 달", "/this-month"], ["여행 준비", "/guide"], ["이야기", "/stories"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <strong className="site-footer__brand">군산닷컴</strong>
          <p>직접 다녀와 확인한 것만 싣는 비영리 군산 여행 안내</p>
        </div>
        <nav aria-label="바닥 메뉴">{links.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
        <p className="site-footer__small">3D 지도: 국토교통부 브이월드(공공누리 제1유형) · 공식 관광 안내는 <a href="https://www.gunsan.go.kr/tour" target="_blank" rel="noopener noreferrer">군산시 문화관광</a></p>
      </div>
    </footer>
  );
}
