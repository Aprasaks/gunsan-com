import type { Photo } from "@/lib/photos";

// 카드 사진. 출처는 마우스를 올리면(title) 보이고, 전체 목록은 /photos 에 있습니다.
// 사진이 없으면 빈 자리만 둡니다(아무 사진이나 끼워 넣지 않음).
export default function Pic({ photo, label, ratio, eager }: { photo?: Photo; label: string; ratio?: string; eager?: boolean }) {
  const style = ratio ? { aspectRatio: ratio } : undefined;
  if (!photo) return <div className="ph ph--empty" role="img" aria-label={`${label} 사진 준비 중`} style={style} />;
  return (
    <span className="ph-wrap" style={style}>
      <img className="ph" src={photo.small} srcSet={`${photo.small} 800w, ${photo.src} 1800w`} sizes="(max-width:800px) 50vw, 33vw"
        alt={photo.caption} loading={eager ? undefined : "lazy"} style={style} title={`사진: ${photo.author} · ${photo.license}`} />
      <small className="ph-credit">{photo.author} · {photo.license}</small>
    </span>
  );
}

// 큰 사진 아래(또는 위)에 붙는 출처 한 줄
export function Credit({ photo, className = "credit" }: { photo: Photo; className?: string }) {
  return (
    <p className={className}>
      {photo.caption} · 사진 <a href={photo.page} target="_blank" rel="noopener noreferrer">{photo.author}</a>
      {" · "}<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer license">{photo.license}</a>
    </p>
  );
}
