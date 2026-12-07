import { useKakaoShare } from "../../hooks/useKakaoShare";

interface KakaoShareButtonProps {
  onNotify: (message: string) => void;
}

export default function KakaoShareButton({ onNotify }: KakaoShareButtonProps) {
  const { status, error, shareKakao, retry } = useKakaoShare({
    onNotify,
  });

  const isLoading = status === "loading";

  const isError = status === "error";

  return (
    <div className="kakao-share">
      <button
        type="button"
        className="kakao-share-button"
        onClick={isError ? retry : shareKakao}
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <span className="share-spinner" aria-hidden="true" />
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3C6.48 3 2 6.35 2 10.5c0 2.67 1.87 5.02 4.7 6.35L5.5 21l5.05-3.1c.48.07.97.1 1.45.1 5.52 0 10-3.35 10-7.5S17.52 3 12 3Z" />
          </svg>
        )}

        <span>
          {isLoading
            ? "카카오톡 공유 준비 중"
            : isError
              ? "카카오톡 공유 다시 시도"
              : "카카오톡으로 공유하기"}
        </span>
      </button>

      {isError && (
        <p className="share-error" role="status">
          {error}
          <br />
          일반 공유 또는 링크 복사를 이용해 주세요.
        </p>
      )}
    </div>
  );
}
