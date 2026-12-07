export {};

declare global {
  interface KakaoShareLink {
    mobileWebUrl: string;
    webUrl: string;
  }

  interface KakaoShareContent {
    title: string;
    description?: string;
    imageUrl?: string;
    imageWidth?: number;
    imageHeight?: number;
    link: KakaoShareLink;
  }

  interface KakaoShareButton {
    title: string;
    link: KakaoShareLink;
  }

  interface KakaoFeedSettings {
    objectType: "feed";

    content: KakaoShareContent;

    buttons?: KakaoShareButton[];

    installTalk?: boolean;
  }

  interface KakaoShareSDK {
    init(appKey: string): void;

    isInitialized(): boolean;

    Share: {
      sendDefault(settings: KakaoFeedSettings): void;
    };
  }

  interface Window {
    Kakao?: KakaoShareSDK;
  }
}
