import { useState, useEffect, useRef } from "react";

import { wedding as w } from "../config/wedding";

import { getDateLabel } from "../utils/date";

import { loadKakaoShare } from "../utils/kakaoShareLoader";

type ShareStatus = "loading" | "ready" | "error";

interface UseKakaoShareOptions {
  onNotify: (message: string) => void;
}

/* ========================================
   Public Website URL
======================================== */

function getShareUrl(): string {
  const configuredUrl = import.meta.env.VITE_SITE_URL?.trim();

  const url = new URL(configuredUrl || window.location.href);

  if (
    url.protocol !== "https:" ||
    url.hostname === "localhost" ||
    url.hostname === "127.0.0.1" ||
    url.hostname === "[::1]"
  ) {
    throw new Error(
      "공유 기능을 테스트하려면 외부에서 접근 가능한 HTTPS 주소가 필요합니다.",
    );
  }

  url.hash = "";

  return url.href;
}

/* ========================================
   Share Image URL
======================================== */

function getShareImageUrl(siteUrl: string): string | undefined {
  const image = w.share.image.trim() || w.heroPhoto.trim();

  if (!image) {
    return undefined;
  }

  const imageUrl = new URL(image, siteUrl);

  if (imageUrl.protocol !== "https:") {
    throw new Error("공유 이미지는 HTTPS 주소를 사용해야 합니다.");
  }

  return imageUrl.href;
}

/* ========================================
   Share Template
======================================== */

function createShareTemplate(): KakaoFeedSettings {
  const siteUrl = getShareUrl();

  const imageUrl = getShareImageUrl(siteUrl);

  const title = w.share.title.trim() || `${w.groom} ♥ ${w.bride} 결혼합니다.`;

  const description =
    w.share.description.trim() ||
    `${getDateLabel(w.date, w.time)}\n` + `${w.venue} ${w.hall}`;

  const link: KakaoShareLink = {
    mobileWebUrl: siteUrl,
    webUrl: siteUrl,
  };

  return {
    objectType: "feed",

    content: {
      title,
      description,
      link,

      ...(imageUrl
        ? {
            imageUrl,

            ...(w.share.image && w.share.imageWidth
              ? {
                  imageWidth: w.share.imageWidth,
                }
              : {}),

            ...(w.share.image && w.share.imageHeight
              ? {
                  imageHeight: w.share.imageHeight,
                }
              : {}),
          }
        : {}),
    },

    buttons: [
      {
        title: w.share.buttonTitle,
        link,
      },
    ],

    installTalk: false,
  };
}

/* ========================================
   Custom Hook
======================================== */

export function useKakaoShare({ onNotify }: UseKakaoShareOptions) {
  const sdkRef = useRef<KakaoShareSDK | null>(null);

  const [status, setStatus] = useState<ShareStatus>("loading");

  const [error, setError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  /* ------------------------------------
     Initialize SDK
  ------------------------------------ */

  useEffect(() => {
    let cancelled = false;

    setStatus("loading");
    setError("");

    sdkRef.current = null;

    loadKakaoShare()
      .then((sdk) => {
        if (cancelled) return;

        sdkRef.current = sdk;

        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;

        console.error("[KakaoShare]", error);

        setError(
          error instanceof Error
            ? error.message
            : "카카오 SDK 로딩에 실패했습니다.",
        );

        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  /* ------------------------------------
     Share Invitation
  ------------------------------------ */

  function shareKakao() {
    const sdk = sdkRef.current;

    if (status !== "ready" || !sdk) {
      onNotify("카카오톡 공유를 사용할 수 없습니다.");

      return;
    }

    try {
      const template = createShareTemplate();

      sdk.Share.sendDefault(template);
    } catch (error: unknown) {
      console.error("[KakaoShare]", error);

      onNotify(
        error instanceof Error
          ? error.message
          : "카카오톡 공유를 실행하지 못했습니다.",
      );
    }
  }

  /* ------------------------------------
     Retry
  ------------------------------------ */

  function retry() {
    setRetryCount((prev) => prev + 1);
  }

  return {
    status,
    error,
    shareKakao,
    retry,
  };
}
