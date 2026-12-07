import { wedding as w } from "../config/wedding";
import type { Stage } from "../types/wedding";

interface EnvelopeIntroProps {
  stage: Stage;
  onOpen: () => void;
  onSkip: () => void;
}

export default function EnvelopeIntro({
  stage,
  onOpen,
  onSkip,
}: EnvelopeIntroProps) {
  if (stage === "open") return null;

  return (
    <div className={["intro", stage === "opening" ? "opening" : ""].join(" ")}>
      <div className="intro-inner">
        <div className="eyebrow">YOU ARE INVITED</div>

        <h1>
          Our <em>Wedding</em>
        </h1>

        <div className="date">{w.date.replaceAll("-", " . ")}</div>

        <button
          className="envelope"
          onClick={onOpen}
          disabled={stage === "opening"}
          aria-label="편지 봉투 열기"
        >
          <span className="back" />

          <span className="letter">
            <em>We're getting married</em>

            <small>WITH LOVE · {w.initials}</small>
          </span>

          <span className="front" />
          <span className="bottom" />
          <span className="flap" />

          <span className="seam seam-left" />
          <span className="seam seam-right" />

          <span className="seal">{w.initials}</span>
        </button>

        <p className="intro-hint">편지 봉투를 터치해 주세요</p>

        <p className="intro-message">A little invitation to our forever.</p>

        <button className="plain skip-button" onClick={onSkip}>
          바로 보기
        </button>
      </div>
    </div>
  );
}
