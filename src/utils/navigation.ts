import type {
  DeviceType,
  NavigationDestination,
  NavigationLinks,
  NavigationService,
} from "../types/navigation";

/* ========================================
   Device Detection
======================================== */

export function getDeviceType(): DeviceType {
  const userAgent = navigator.userAgent;

  if (/android/i.test(userAgent)) {
    return "android";
  }

  const isIOS =
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isIOS) {
    return "ios";
  }

  return "desktop";
}

/* ========================================
   Destination Validation
======================================== */

export function isValidDestination(
  destination: NavigationDestination,
): boolean {
  const { name, latitude, longitude } = destination;

  return (
    name.trim().length > 0 &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

/* ========================================
   Kakao Map
======================================== */

function getKakaoLinks(destination: NavigationDestination): NavigationLinks {
  const { name, latitude, longitude } = destination;

  const encodedName = encodeURIComponent(name);

  return {
    app: null,

    web:
      "https://map.kakao.com/link/to/" +
      `${encodedName},${latitude},${longitude}`,
  };
}

/* ========================================
   Naver Map
======================================== */

function getNaverLinks(destination: NavigationDestination): NavigationLinks {
  const { name, address, latitude, longitude } = destination;

  const appParams = new URLSearchParams({
    dlat: String(latitude),
    dlng: String(longitude),
    dname: name,
    appname: window.location.origin,
  });

  const searchKeyword =
    address && address !== "예식장 주소 입력 예정"
      ? `${name} ${address}`
      : name;

  return {
    app: `nmap://route/car?${appParams.toString()}`,

    web: "https://map.naver.com/p/search/" + encodeURIComponent(searchKeyword),

    androidStore:
      "https://play.google.com/store/apps/details" + "?id=com.nhn.android.nmap",

    iosStore: "https://apps.apple.com/kr/app/id311867728",
  };
}

/* ========================================
   TMAP
======================================== */

function getTmapLinks(destination: NavigationDestination): NavigationLinks {
  const { name, latitude, longitude } = destination;

  const params = new URLSearchParams({
    goalname: name,
    goalx: String(longitude),
    goaly: String(latitude),
    carType: "1",
  });

  return {
    app: `tmap://route?${params.toString()}`,

    // PC 또는 앱 연결 실패 시
    // 카카오맵 길찾기로 대체
    web: getKakaoLinks(destination).web,

    androidStore:
      "https://play.google.com/store/apps/details" + "?id=com.skt.tmap.ku",

    iosStore: "https://apps.apple.com/kr/app/id431589174",
  };
}

/* ========================================
   Navigation Link Factory
======================================== */

export function getNavigationLinks(
  service: NavigationService,
  destination: NavigationDestination,
): NavigationLinks {
  if (!isValidDestination(destination)) {
    throw new Error("목적지 정보가 올바르지 않습니다.");
  }

  switch (service) {
    case "naver":
      return getNaverLinks(destination);

    case "kakao":
      return getKakaoLinks(destination);

    case "tmap":
      return getTmapLinks(destination);
  }
}
