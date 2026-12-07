import { useState, useRef, useEffect, useCallback } from "react";

import { getDeviceType, getNavigationLinks } from "../utils/navigation";

import type {
  NavigationDestination,
  NavigationLinks,
  NavigationService,
} from "../types/navigation";

interface NavigationFallback {
  service: NavigationService;
  webUrl: string;
  storeUrl?: string;
}

interface UseNavigationOptions {
  destination: NavigationDestination;
  onNotify: (message: string) => void;
}

export function useNavigation({ destination, onNotify }: UseNavigationOptions) {
  const [fallback, setFallback] = useState<NavigationFallback | null>(null);

  const timerRef = useRef<number | null>(null);

  const visibilityHandlerRef = useRef<(() => void) | null>(null);

  /* ========================================
     Cleanup
  ======================================== */

  const clearPendingLaunch = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (visibilityHandlerRef.current) {
      document.removeEventListener(
        "visibilitychange",
        visibilityHandlerRef.current,
      );

      visibilityHandlerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return clearPendingLaunch;
  }, [clearPendingLaunch]);

  /* ========================================
     Open Web Map
  ======================================== */

  function openWebMap(url: string) {
    window.location.assign(url);
  }

  /* ========================================
     Fallback
  ======================================== */

  function showFallback(service: NavigationService, links: NavigationLinks) {
    const device = getDeviceType();

    const storeUrl =
      device === "android"
        ? links.androidStore
        : device === "ios"
          ? links.iosStore
          : undefined;

    setFallback({
      service,
      webUrl: links.web,
      storeUrl,
    });
  }

  /* ========================================
     Launch Navigation App
  ======================================== */

  function openNavigation(service: NavigationService) {
    clearPendingLaunch();

    setFallback(null);

    try {
      const links = getNavigationLinks(service, destination);

      const device = getDeviceType();

      // 카카오맵은 공식 HTTPS 링크 사용
      if (service === "kakao") {
        openWebMap(links.web);
        return;
      }

      // PC 환경 처리
      if (device === "desktop") {
        if (service === "tmap") {
          showFallback(service, links);
          return;
        }

        openWebMap(links.web);
        return;
      }

      // 앱 연결 링크가 없는 경우
      if (!links.app) {
        openWebMap(links.web);
        return;
      }

      // 앱 실행 후 페이지가 숨겨지면
      // 대체 연결 타이머 취소
      const handleVisibilityChange = () => {
        if (document.visibilityState === "hidden") {
          clearPendingLaunch();
        }
      };

      visibilityHandlerRef.current = handleVisibilityChange;

      document.addEventListener("visibilitychange", handleVisibilityChange);

      // 앱이 실행되지 않은 것으로 추정되는 경우
      // 대체 링크 표시
      timerRef.current = window.setTimeout(() => {
        const isVisible = document.visibilityState === "visible";

        clearPendingLaunch();

        if (isVisible) {
          showFallback(service, links);
        }
      }, 2000);

      // 사용자 클릭 이벤트에서 바로 실행
      window.location.assign(links.app);
    } catch (error) {
      clearPendingLaunch();

      console.error("[Navigation]", error);

      onNotify("지도 서비스를 실행할 수 없습니다.");
    }
  }

  function closeFallback() {
    clearPendingLaunch();

    setFallback(null);
  }

  return {
    fallback,
    openNavigation,
    closeFallback,
  };
}
