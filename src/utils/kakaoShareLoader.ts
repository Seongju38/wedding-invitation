const SDK_URL = "https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js";

const SDK_INTEGRITY =
  "sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj";

let sdkPromise: Promise<KakaoShareSDK> | null = null;

/* ========================================
   SDK Initialization
======================================== */

function initializeSDK(sdk: KakaoShareSDK, appKey: string): KakaoShareSDK {
  if (
    typeof sdk.init !== "function" ||
    typeof sdk.isInitialized !== "function"
  ) {
    throw new Error("카카오 JavaScript SDK가 올바르지 않습니다.");
  }

  if (!sdk.isInitialized()) {
    sdk.init(appKey);
  }

  if (typeof sdk.Share?.sendDefault !== "function") {
    throw new Error("카카오톡 공유 모듈을 사용할 수 없습니다.");
  }

  return sdk;
}

/* ========================================
   SDK Loader
======================================== */

export function loadKakaoShare(): Promise<KakaoShareSDK> {
  const appKey = import.meta.env.VITE_KAKAO_SHARE_KEY?.trim();

  if (!appKey) {
    return Promise.reject(new Error("카카오톡 공유 API 키가 없습니다."));
  }

  // 로딩 중이거나 완료된 Promise 재사용
  if (sdkPromise) {
    return sdkPromise;
  }

  // SDK가 이미 존재하는 경우 재사용
  if (window.Kakao) {
    try {
      const sdk = initializeSDK(window.Kakao, appKey);

      return Promise.resolve(sdk);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  const promise = new Promise<KakaoShareSDK>((resolve, reject) => {
    const script = document.createElement("script");

    let settled = false;

    const timeout = window.setTimeout(() => {
      fail(new Error("카카오 SDK 로딩 시간이 초과되었습니다."));
    }, 15000);

    function cleanup() {
      window.clearTimeout(timeout);

      script.onload = null;
      script.onerror = null;
    }

    function fail(error: unknown) {
      if (settled) return;

      settled = true;

      cleanup();
      script.remove();

      reject(error);
    }

    script.id = "kakao-share-sdk";

    script.src = SDK_URL;

    script.integrity = SDK_INTEGRITY;

    script.crossOrigin = "anonymous";

    script.async = true;

    script.onload = () => {
      if (settled) return;

      try {
        const sdk = window.Kakao;

        if (!sdk) {
          throw new Error("카카오 SDK를 찾을 수 없습니다.");
        }

        const initializedSDK = initializeSDK(sdk, appKey);

        settled = true;

        cleanup();

        resolve(initializedSDK);
      } catch (error) {
        fail(error);
      }
    };

    script.onerror = () => {
      fail(new Error("카카오 SDK 로딩에 실패했습니다."));
    };

    document.head.appendChild(script);
  });

  sdkPromise = promise.catch((error) => {
    sdkPromise = null;

    throw error;
  });

  return sdkPromise;
}
