type KakaoSDK = NonNullable<Window["kakao"]>;

let sdkPromise: Promise<KakaoSDK> | null = null;

export function loadKakaoMap(): Promise<KakaoSDK> {
  const appKey = import.meta.env.VITE_KAKAO_MAP_KEY?.trim();

  if (!appKey) {
    return Promise.reject(new Error("카카오맵 API 키가 없습니다."));
  }

  if (sdkPromise) {
    return sdkPromise;
  }

  if (window.kakao?.maps?.Map) {
    return Promise.resolve(window.kakao);
  }

  const promise = new Promise<KakaoSDK>((resolve, reject) => {
    const script = document.createElement("script");

    let settled = false;

    const timeout = window.setTimeout(() => {
      fail("카카오맵 로딩 시간이 초과되었습니다.");
    }, 15000);

    function fail(message: string) {
      if (settled) return;

      settled = true;

      window.clearTimeout(timeout);

      script.remove();

      reject(new Error(message));
    }

    function ready() {
      const sdk = window.kakao;

      if (!sdk?.maps?.Map) {
        fail("카카오맵 초기화에 실패했습니다.");
        return;
      }

      if (settled) return;

      settled = true;

      window.clearTimeout(timeout);

      resolve(sdk);
    }

    function initialize() {
      const maps = window.kakao?.maps;

      if (typeof maps?.load !== "function") {
        fail("카카오맵 SDK를 찾을 수 없습니다.");
        return;
      }

      try {
        maps.load(ready);
      } catch {
        fail("카카오맵 초기화에 실패했습니다.");
      }
    }

    // SDK 스크립트는 로딩되었지만
    // 지도 API 초기화가 완료되지 않은 경우
    if (typeof window.kakao?.maps?.load === "function") {
      initialize();
      return;
    }

    script.id = "kakao-map-sdk";

    script.src =
      "https://dapi.kakao.com/v2/maps/sdk.js" +
      `?appkey=${encodeURIComponent(appKey)}` +
      "&autoload=false";

    script.async = true;

    script.onload = initialize;

    script.onerror = () => {
      fail("카카오맵 SDK 로딩에 실패했습니다.");
    };

    document.head.appendChild(script);
  });

  sdkPromise = promise.catch((error) => {
    // 실패한 경우 다시 시도할 수 있도록 초기화
    sdkPromise = null;

    throw error;
  });

  return sdkPromise;
}
