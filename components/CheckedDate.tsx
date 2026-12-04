import { isStale } from "@/lib/data";

export default function CheckedDate({ date }: { date?: string }) {
  if (!date) return <p className="checked">정보 확인일: 확인 전</p>;
  return (
    <p className={isStale(date) ? "checked checked--stale" : "checked"}>
      정보 확인일: {date}{isStale(date) && " · 오래된 정보라 다시 확인이 필요합니다"}
    </p>
  );
}
