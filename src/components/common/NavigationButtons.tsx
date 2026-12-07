import { useNavigation } from "../../hooks/useNavigation";

import type {
  NavigationDestination,
  NavigationService,
} from "../../types/navigation";

interface NavigationButtonsProps {
  destination: NavigationDestination;
  onNotify: (message: string) => void;
}

const services: {
  id: NavigationService;
  label: string;
  symbol: string;
}[] = [
  {
    id: "naver",
    label: "네이버지도",
    symbol: "N",
  },
  {
    id: "kakao",
    label: "카카오맵",
    symbol: "K",
  },
  {
    id: "tmap",
    label: "티맵",
    symbol: "T",
  },
];

export default function NavigationButtons({
  destination,
  onNotify,
}: NavigationButtonsProps) {
  const { fallback, openNavigation, closeFallback } = useNavigation({
    destination,
    onNotify,
  });

  const fallbackService = services.find(
    (service) => service.id === fallback?.service,
  );

  return (
    <div className="navigation">
      {/* 지도 서비스 버튼 */}

      <div className="navigation-buttons">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            className="navigation-button"
            onClick={() => openNavigation(service.id)}
            aria-label={`${service.label} 길찾기 열기`}
          >
            <span
              className={`navigation-icon ${service.id}`}
              aria-hidden="true"
            >
              {service.symbol}
            </span>

            <span className="navigation-label">{service.label}</span>
          </button>
        ))}
      </div>

      <p className="navigation-hint">이용하실 지도 서비스를 선택해 주세요.</p>

      {/* 앱 실행 실패 시 대체 안내 */}

      {fallback && (
        <div
          className="navigation-fallback"
          role="region"
          aria-label="지도 연결 안내"
        >
          <div className="navigation-fallback-header">
            <strong>{fallbackService?.label} 연결 안내</strong>

            <button
              type="button"
              className="navigation-close"
              onClick={closeFallback}
              aria-label="지도 연결 안내 닫기"
            >
              ×
            </button>
          </div>

          <p>
            앱이 열리지 않거나 현재 기기에서 이용하기 어려운 경우 아래 방법을
            이용해 주세요.
          </p>

          <div className="navigation-fallback-actions">
            <a
              className="navigation-fallback-link"
              href={fallback.webUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {fallback.service === "tmap"
                ? "카카오맵으로 길찾기"
                : "웹 지도에서 보기"}
            </a>

            {fallback.storeUrl && (
              <a
                className="navigation-fallback-link"
                href={fallback.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                앱 설치하기
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
