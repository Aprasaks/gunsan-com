// 브이월드 웹지엘 3D지도 API 3.0을 띄우는 독립 HTML.
// 브이월드 초기화 스크립트는 동기 <script>로 불러와야 해서, Next 페이지 안에 직접 넣지 않고
// 이 주소를 iframe으로 감싼다. 섬 이동은 부모 페이지가 postMessage로 보낸다.
// 데이터 출처: 국토교통부 브이월드(디지털트윈국토), 공공누리 제1유형.

export const dynamic = "force-dynamic";

export function GET() {
  const key = process.env.VWORLD_API_KEY ?? "";
  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>고군산 3D</title>
<style>
  html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#0d2a36}
  #vmap{position:absolute;inset:0}
  #msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#cfe3ea;font:14px/1.6 -apple-system,"Apple SD Gothic Neo",sans-serif;text-align:center;padding:24px}
</style>
${key ? `<script src="https://map.vworld.kr/js/webglMapInit.js.do?version=3.0&apiKey=${encodeURIComponent(key)}"></script>` : ""}
</head>
<body>
<div id="vmap"></div>
${key ? "" : `<div id="msg">브이월드 인증키(VWORLD_API_KEY)가 아직 설정되지 않았어요.</div>`}
<script>
(function(){
  if (!${JSON.stringify(Boolean(key))}) return;
  // 초기 위치는 브이월드 기본값(한반도 전체)으로 두고, 지도가 뜬 뒤 고군산으로 날아간다.
  var START = { lon: 126.398, lat: 35.811, range: 1000, heading: 15, pitch: -26 };
  try {
    vw.MapControllerOption = {
      container: "vmap",
      mapMode: "ws3d-map",
      basemapType: vw.ol3.BasemapType.PHOTO || vw.ol3.BasemapType.GRAPHIC,
      controlDensity: vw.ol3.DensityType.BASIC,
      interactionDensity: vw.ol3.DensityType.BASIC,
      controlsAutoArrange: true,
      homePosition: vw.ol3.CameraPosition,
      initPosition: vw.ol3.CameraPosition
    };
    window.mapController = new vw.MapController(vw.MapControllerOption);
  } catch (e) {
    document.body.insertAdjacentHTML("beforeend", '<div id="msg">지도를 불러오지 못했어요: ' + String(e && e.message || e) + '</div>');
  }

  function viewer(){ return window.ws3d && window.ws3d.viewer; }
  // target(lon,lat) 을 heading 방향으로 바라보도록, 반대쪽으로 range 만큼 물러난 위치에 카메라를 둔다.
  function camPos(p){
    var pr = Math.abs(p.pitch) * Math.PI / 180, hr = p.heading * Math.PI / 180;
    var back = p.range * Math.cos(pr), up = p.range * Math.sin(pr) + 30;
    var dLat = -back * Math.cos(hr) / 110950;
    var dLon = -back * Math.sin(hr) / (111320 * Math.cos(p.lat * Math.PI / 180));
    return Cesium.Cartesian3.fromDegrees(p.lon + dLon, p.lat + dLat, up);
  }
  function flyTo(p){
    var v = viewer();
    if (!v || !window.Cesium) return false;
    v.camera.flyTo({
      destination: camPos(p),
      orientation: { heading: Cesium.Math.toRadians(p.heading), pitch: Cesium.Math.toRadians(p.pitch), roll: 0 },
      duration: p.duration == null ? 2.2 : p.duration
    });
    return true;
  }
  var pending = null;
  window.addEventListener("message", function(ev){
    if (ev.origin !== location.origin) return;
    var d = ev.data;
    if (!d || d.type !== "gogunsan:fly") return;
    if (!flyTo(d.camera)) pending = d.camera;
  });
  var tries = 0;
  var t = setInterval(function(){
    tries++;
    if (viewer()) {
      clearInterval(t);
      // 브이월드는 초기화가 끝나면 카메라를 한반도 전체(약 1,350km 높이)로 둔다.
      // 처음 45초 동안, 카메라가 높이 있고 비행 중이 아니면 고군산으로 날아간다.
      var v = viewer(), checks = 0, told = false;
      var g = setInterval(function(){
        checks++;
        var h = Cesium.Cartographic.fromCartesian(v.camera.position).height;
        var flying = !!v.camera._currentFlight;
        if (h > 20000 && !flying && location.search.indexOf('nofly') < 0) {
          flyTo(Object.assign({}, pending || START, { duration: 3 }));
        } else if (h <= 20000 && !told) {
          told = true;
          parent.postMessage({ type: "gogunsan:ready" }, location.origin);
        }
        if (checks > 90 || (told && checks > 10)) clearInterval(g);
      }, 500);
    } else if (tries > 120) clearInterval(t);
  }, 250);
})();
</script>
</body>
</html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
