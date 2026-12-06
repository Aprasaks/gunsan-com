import { business } from "@/lib/site";

const links = [
  ["지역", "/areas"], ["먹고 자기", "/eat"], ["코스", "/courses"],
  ["이번 달", "/this-month"], ["여행 준비", "/guide"], ["이야기", "/stories"], ["사진 출처", "/photos"],
];

export default function Footer() {
  const info = [
    ["상호", business.name],
    ["대표", business.owner],
    ["사업자등록번호", business.regNo],
    ["이메일", business.email],
  ].filter(([, v]) => v);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <a href="/" className="site-footer__brand">군산닷컴</a>
          <nav aria-label="바닥 메뉴">{links.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</nav>
        </div>
        <p className="site-footer__about">직접 확인한 것과 출처가 분명한 공식 자료만 싣는 군산 여행 안내입니다.</p>
        <dl className="site-footer__biz">
          {info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="site-footer__bottom">
          <span>© {business.since === year ? year : `${business.since}–${year}`} {business.name}</span>
        </div>
      </div>
    </footer>
  );
}
