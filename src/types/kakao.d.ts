export {};

declare global {
  namespace kakao.maps {
    function load(callback: () => void): void;

    // 위도, 경도 좌표 생성
    class LatLng {
      constructor(latitude: number, longitude: number);

      getLat(): number;
      getLng(): number;
    }

    // 실제 지도 생성 및 제어
    interface MapOptions {
      center: LatLng;
      level?: number;
      draggable?: boolean;
      scrollwheel?: boolean;
      disableDoubleClickZoom?: boolean;
    }

    class Map {
      constructor(container: HTMLElement, options: MapOptions);

      setCenter(position: LatLng): void;

      getCenter(): LatLng;

      setLevel(level: number): void;

      getLevel(): number;

      setDraggable(draggable: boolean): void;

      setZoomable(zoomable: boolean): void;

      relayout(): void;
    }

    // 예식장 위치 표시
    interface MarkerOptions {
      position: LatLng;
      map?: Map;
      title?: string;
    }

    class Marker {
      constructor(options: MarkerOptions);

      setMap(map: Map | null): void;

      setPosition(position: LatLng): void;
    }

    // 마커 위에 예식장 이름 표시
    interface CustomOverlayOptions {
      position: LatLng;
      content: string | HTMLElement;
      map?: Map;
      xAnchor?: number;
      yAnchor?: number;
      zIndex?: number;
    }

    class CustomOverlay {
      constructor(options: CustomOverlayOptions);

      setMap(map: Map | null): void;
    }
  }

  interface Window {
    kakao?: {
      maps: typeof kakao.maps;
    };
  }
}
