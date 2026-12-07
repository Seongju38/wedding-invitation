import { useEffect, useRef, useState } from "react";

import { loadKakaoMap } from "../utils/kakaoMapLoader";

interface KakaoMapOptions {
  latitude: number;
  longitude: number;
  level: number;
  title: string;
}

type MapStatus = "loading" | "ready" | "error";

export function useKakaoMap({
  latitude,
  longitude,
  level,
  title,
}: KakaoMapOptions) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mapRef = useRef<kakao.maps.Map | null>(null);

  const [status, setStatus] = useState<MapStatus>("loading");

  const [error, setError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    let marker: kakao.maps.Marker | null = null;

    let overlay: kakao.maps.CustomOverlay | null = null;

    let resizeObserver: ResizeObserver | null = null;

    const container = containerRef.current;

    setStatus("loading");
    setError("");

    async function initializeMap() {
      try {
        if (
          !Number.isFinite(latitude) ||
          !Number.isFinite(longitude) ||
          Math.abs(latitude) > 90 ||
          Math.abs(longitude) > 180
        ) {
          throw new Error("지도 좌표가 올바르지 않습니다.");
        }

        const sdk = await loadKakaoMap();

        if (cancelled || !container) {
          return;
        }

        const position = new sdk.maps.LatLng(latitude, longitude);

        // 기존 지도 DOM 정리
        container.replaceChildren();

        const map = new sdk.maps.Map(container, {
          center: position,
          level,
          draggable: false,
          scrollwheel: false,
          disableDoubleClickZoom: true,
        });

        mapRef.current = map;

        map.setZoomable(false);

        marker = new sdk.maps.Marker({
          position,
          map,
          title,
        });

        const content = document.createElement("div");

        content.className = "map-overlay";

        // HTML 삽입 대신 안전하게 텍스트 설정
        content.textContent = title;

        overlay = new sdk.maps.CustomOverlay({
          position,
          content,
          map,
          xAnchor: 0.5,
          yAnchor: 2.2,
          zIndex: 3,
        });

        if ("ResizeObserver" in window) {
          resizeObserver = new ResizeObserver(() => {
            map.relayout();
            map.setCenter(position);
          });

          resizeObserver.observe(container);
        }

        setStatus("ready");
      } catch (error) {
        if (cancelled) return;

        console.error("[KakaoMap]", error);

        setError(
          error instanceof Error
            ? error.message
            : "지도를 불러오지 못했습니다.",
        );

        setStatus("error");
      }
    }

    initializeMap();

    return () => {
      cancelled = true;

      resizeObserver?.disconnect();

      marker?.setMap(null);
      overlay?.setMap(null);

      mapRef.current = null;

      container?.replaceChildren();
    };
  }, [latitude, longitude, level, title, retryCount]);

  function zoomIn() {
    const map = mapRef.current;

    if (!map) return;

    map.setLevel(Math.max(1, map.getLevel() - 1));
  }

  function zoomOut() {
    const map = mapRef.current;

    if (!map) return;

    map.setLevel(Math.min(7, map.getLevel() + 1));
  }

  function resetCenter() {
    const map = mapRef.current;
    const sdk = window.kakao;

    if (!map || !sdk) return;

    map.setLevel(level);

    map.setCenter(new sdk.maps.LatLng(latitude, longitude));
  }

  function retry() {
    setRetryCount((prev) => prev + 1);
  }

  return {
    containerRef,
    status,
    error,
    zoomIn,
    zoomOut,
    resetCenter,
    retry,
  };
}
