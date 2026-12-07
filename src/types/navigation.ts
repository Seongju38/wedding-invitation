export type NavigationService = "naver" | "kakao" | "tmap";

export type DeviceType = "android" | "ios" | "desktop";

export interface NavigationDestination {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface NavigationLinks {
  app: string | null;
  web: string;
  androidStore?: string;
  iosStore?: string;
}
