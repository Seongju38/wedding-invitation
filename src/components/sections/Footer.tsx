import { wedding as w } from "../../config/wedding";

import { parseWeddingDate } from "../../utils/date";

import type { CopyHandler } from "../../types/wedding";

import Photo from "../common/Photo";

interface FooterProps {
  onShare: () => Promise<void>;
  onCopy: CopyHandler;
  onReset: () => void;
}

export default function Footer({ onShare, onCopy, onReset }: FooterProps) {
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

      <button className="primary-button" onClick={onShare}>
        청첩장 공유하기
      </button>

      <button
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

      <small className="copyright">
        OUR WEDDING · {parseWeddingDate(w.date).getFullYear()}
      </small>

      <button className="plain restart-button" onClick={onReset}>
        봉투 다시 열기
      </button>
    </footer>
  );
}
