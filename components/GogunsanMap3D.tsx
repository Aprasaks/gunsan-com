"use client";

import { useEffect, useRef, useState } from "react";

// 카메라는 "바라볼 지점(target) + 거리(range) + 바라보는 방향(heading, 북=0) + 내려다보는 각(pitch)"으로 정한다.
// iframe 쪽에서 이 값으로 카메라 위치를 계산한다.
type Camera = { lon: number; lat: number; range: number; heading: number; pitch: number };
type Island = { id: string; name: string; note: string; camera: Camera };

// 섬 소개 문구는 위치 설명만 담고, 현장 취재 전이라 맛집·후기 같은 검증 안 된 내용은 넣지 않는다.
const ISLANDS: Island[] = [
  { id: "overview", name: "고군산 한눈에", note: "신시도에서 말도까지, 다리로 이어진 섬들", camera: { lon: 126.415, lat: 35.812, range: 7000, heading: 340, pitch: -35 } },
  { id: "seonyu", name: "선유도", note: "망주봉과 선유도해수욕장이 있는 고군산의 중심", camera: { lon: 126.424, lat: 35.821, range: 2300, heading: 330, pitch: -28 } },
  { id: "jangja", name: "장자도", note: "선유도와 다리로 이어진 작은 섬마을", camera: { lon: 126.398, lat: 35.811, range: 1000, heading: 15, pitch: -26 } },
  { id: "daejang", name: "대장도", note: "장자도 건너편, 대장봉이 솟은 섬", camera: { lon: 126.394, lat: 35.818, range: 1000, heading: 300, pitch: -22 } },
  { id: "munyeo", name: "무녀도", note: "고군산연결도로가 지나는 섬", camera: { lon: 126.427, lat: 35.801, range: 2300, heading: 340, pitch: -28 } },
  { id: "sinsi", name: "신시도", note: "새만금방조제에서 고군산으로 들어오는 첫 섬", camera: { lon: 126.465, lat: 35.820, range: 2700, heading: 320, pitch: -28 } },
  { id: "maldo", name: "말도", note: "고군산 서쪽 끝, 배로 닿는 섬", camera: { lon: 126.3227, lat: 35.8556, range: 1300, heading: 330, pitch: -25 } },
];

export default function GogunsanMap3D() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [active, setActive] = useState("jangja");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.origin === window.location.origin && ev.data?.type === "gogunsan:ready") setReady(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const fly = (island: Island) => {
    setActive(island.id);
    frame.current?.contentWindow?.postMessage({ type: "gogunsan:fly", camera: island.camera }, window.location.origin);
  };

  const current = ISLANDS.find((i) => i.id === active) ?? ISLANDS[0];

  return (
    <section className="g3d" aria-label="고군산군도 3D 지도">
      <div className="g3d__stage">
        <iframe ref={frame} className="g3d__frame" src="/vworld-map" title="고군산군도 3D 지도" allow="fullscreen" />
        {!ready && <div className="g3d__loading" aria-live="polite">3D 지도를 불러오는 중…</div>}
        <div className="g3d__caption">
          <strong>{current.name}</strong>
          <span>{current.note}</span>
        </div>
      </div>
      <nav className="g3d__islands" aria-label="섬 고르기">
        {ISLANDS.map((island) => (
          <button
            key={island.id}
            type="button"
            className={island.id === active ? "is-active" : undefined}
            aria-pressed={island.id === active}
            onClick={() => fly(island)}
          >
            {island.name}
          </button>
        ))}
      </nav>
      <p className="g3d__credit">3D 지도: 국토교통부 브이월드(디지털트윈국토) · 공공누리 제1유형</p>
    </section>
  );
}
