import { wedding as w } from "../../config/wedding";

import { parseWeddingDate } from "../../utils/date";

import type { CopyHandler } from "../../types/wedding";

import Photo from "../common/Photo";

import KakaoShareButton from "../common/KakaoShareButton";

interface FooterProps {
  onShare: () => Promise<void>;
  onCopy: CopyHandler;
  onReset: () => void;

  onNotify: (message: string) => void;
}

export default function Footer({
  onShare,
  onCopy,
  onReset,
  onNotify,
}: FooterProps) {
  return (
    <footer className="scroll-reveal">
      {w.endingPhoto && <Photo src={w.endingPhoto} label="OUR WEDDING" />}

      <h2>Thank you</h2>

      <div className="eyebrow">FOR BEING WITH US</div>

      <p className="ending-message">
        저희의 새로운 시작을
        <br />
        함께해 주셔서 감사합니다.
      </p>

      {/* 공유 버튼 영역 */}

      <div className="share-actions">
        {/* 카카오톡 공유 */}

        <KakaoShareButton onNotify={onNotify} />

        {/* 일반 공유 */}

        <button type="button" className="primary-button" onClick={onShare}>
          청첩장 공유하기
        </button>

        {/* 링크 복사 */}

        <button
          type="button"
          className="outline-button full-width"
          onClick={() =>
            onCopy(
              window.location.href.split("#")[0],
              "청첩장 링크가 복사되었습니다.",
            )
          }
        >
          청첩장 링크 복사
        </button>
      </div>

      <small className="copyright">
        OUR WEDDING · {parseWeddingDate(w.date).getFullYear()}
      </small>

      <button type="button" className="plain restart-button" onClick={onReset}>
        봉투 다시 열기
      </button>
    </footer>
  );
}
