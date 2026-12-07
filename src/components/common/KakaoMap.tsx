import { useKakaoMap } from "../../hooks/useKakaoMap";

interface KakaoMapProps {
  latitude: number;
  longitude: number;
  level?: number;
  title: string;
}

export default function KakaoMap({
  latitude,
  longitude,
  level = 4,
  title,
}: KakaoMapProps) {
  const { containerRef, status, error, zoomIn, zoomOut, resetCenter, retry } =
    useKakaoMap({
      latitude,
      longitude,
      level,
      title,
    });

  return (
    <div className="kakao-map-wrapper" aria-busy={status === "loading"}>
      <div
        ref={containerRef}
        className="kakao-map"
        role="region"
        aria-label={`${title} 위치 지도`}
      />

      {status === "loading" && (
        <div className="map-status" role="status">
          <span className="map-spinner" />

          <p>지도를 불러오고 있습니다.</p>
        </div>
      )}

      {status === "error" && (
        <div className="map-status">
          <span className="map-error-icon">!</span>

          <strong>지도를 불러올 수 없습니다.</strong>

          <p>{error}</p>

          <button className="small-button" onClick={retry}>
            다시 시도
          </button>
        </div>
      )}

      {status === "ready" && (
        <div className="map-controls">
          <button onClick={zoomIn} aria-label="지도 확대">
            +
          </button>

          <button onClick={zoomOut} aria-label="지도 축소">
            −
          </button>

          <button
            onClick={resetCenter}
            aria-label="예식장 위치로 이동"
            title="예식장 위치로 이동"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="7"
                stroke="currentColor"
                strokeWidth="1.5"
              />

              <circle cx="12" cy="12" r="2.5" fill="currentColor" />

              <path
                d="M12 2v3M12 19v3M2 12h3M19 12h3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
