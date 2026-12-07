import { wedding as w } from "../../config/wedding";

import { getDateLabel } from "../../utils/date";

import Photo from "../common/Photo";

export default function Hero() {
  const dateLabel = getDateLabel(w.date, w.time);

  return (
    <section className="hero">
      <div className="eyebrow">THE WEDDING DAY</div>

      <h1>
        The Beginning
        <br />
        <em>of Us</em>
      </h1>

      <Photo src={w.heroPhoto} label="WEDDING PHOTO" lazy={false} />

      <h2 className="hero-names">
        {w.groom}
        <span>&</span>
        {w.bride}
      </h2>

      <div className="hero-info">
        <p>
          {dateLabel}
          <br />
          {w.venue} {w.hall}
        </p>

        <a className="quick-link" href="#location">
          오시는 길<span aria-hidden="true">↘</span>
        </a>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        ↓
      </div>
    </section>
  );
}
