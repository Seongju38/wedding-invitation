import { wedding as w } from "../../config/wedding";

import { parseWeddingDate, formatDday } from "../../utils/date";

import Heading from "../common/Heading";

export default function Calendar() {
  const date = parseWeddingDate(w.date);

  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  const firstDay = new Date(year, month, 1).getDay();

  const lastDay = new Date(year, month + 1, 0).getDate();

  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <section className="tinted scroll-reveal">
      <Heading en="SAVE THE DATE">우리의 결혼식</Heading>

      <div className="calendar-date">
        {year}. {String(month + 1).padStart(2, "0")}.{" "}
        {String(day).padStart(2, "0")}
      </div>

      <p className="calendar-time">{w.time}</p>

      <div className="calendar">
        {weekdays.map((weekday, index) => (
          <span
            key={weekday}
            className={[
              "weekday",
              index === 0 ? "sunday" : "",
              index === 6 ? "saturday" : "",
            ].join(" ")}
          >
            {weekday}
          </span>
        ))}

        {Array.from({ length: firstDay }, (_, index) => (
          <span key={`empty-${index}`} />
        ))}

        {Array.from({ length: lastDay }, (_, index) => {
          const currentDay = index + 1;

          const weekIndex = (firstDay + index) % 7;

          return (
            <span
              key={currentDay}
              className={[
                currentDay === day ? "chosen" : "",
                weekIndex === 0 ? "sunday" : "",
                weekIndex === 6 ? "saturday" : "",
              ].join(" ")}
            >
              {currentDay}
            </span>
          );
        })}
      </div>

      <div className="dday">
        <p>
          {w.groom} ♥ {w.bride}
          <br />두 사람이 하나 되는 날
        </p>

        <strong>{formatDday(w.date)}</strong>
      </div>
    </section>
  );
}
