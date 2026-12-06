import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { wedding as w } from "./wedding";
import "./style.css";
const date = new Date(w.date + "T00:00:00+09:00");
const [year, month, day] = w.date.split("-").map(Number);
const dateLabel = `${year}년 ${month}월 ${day}일 ${new Intl.DateTimeFormat("ko-KR", { weekday: "long", timeZone: "Asia/Seoul" }).format(date)} ${w.time}`;
function Photo({
  src,
  label = "WEDDING PHOTO",
}: {
  src?: string;
  label?: string;
}) {
  return src ? (
    <img
      src={src}
      alt={label}
      loading={label === "WEDDING PHOTO" ? "eager" : "lazy"}
    />
  ) : (
    <div className="placeholder">
      <span>✧</span>
      <small>{label}</small>
      <small>사진 준비 중</small>
    </div>
  );
}
function Heading({ en, children }: { en: string; children: React.ReactNode }) {
  return (
    <>
      <p className="eyebrow">{en}</p>
      <h2>{children}</h2>
    </>
  );
}
function Calendar() {
  const offset = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (t: string) => Number(today.find((p) => p.type === t)?.value);
  const diff = Math.round(
    (Date.UTC(year, month - 1, day) -
      Date.UTC(part("year"), part("month") - 1, part("day"))) /
      86400000,
  );
  return (
    <section className="tinted">
      <Heading en="SAVE THE DATE">
        {year}. {String(month).padStart(2, "0")}. {String(day).padStart(2, "0")}
      </Heading>
      <p>{dateLabel}</p>
      <div className="calendar">
        {["일", "월", "화", "수", "목", "금", "토"].map((x) => (
          <span key={x}>{x}</span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={"blank" + i} />
        ))}
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={i + 1 === day ? "chosen" : ""}>
            {i + 1}
          </span>
        ))}
      </div>
      <p>
        결혼식까지{" "}
        <strong>
          {diff === 0 ? "D-Day" : diff > 0 ? `D-${diff}` : `D+${-diff}`}
        </strong>
      </p>
    </section>
  );
}
function App() {
  const [stage, setStage] = useState<"closed" | "opening" | "open">(() => {
    try {
      return sessionStorage.getItem("wedding-open") === "1" ? "open" : "closed";
    } catch {
      return "closed";
    }
  });
  const [photo, setPhoto] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const timer = useRef<number>(0);
  const main = useRef<HTMLElement>(null);
  const gallery = w.gallery.length ? w.gallery : ["", "", "", "", "", ""];
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (stage === "open") main.current?.focus({ preventScroll: true });
  }, [stage]);
  useEffect(() => {
    document.body.style.overflow = stage === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);
  useEffect(() => {
    if (photo === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhoto(null);
      if (e.key === "ArrowRight")
        setPhoto((p) => (p === null ? null : (p + 1) % gallery.length));
      if (e.key === "ArrowLeft")
        setPhoto((p) =>
          p === null ? null : (p + gallery.length - 1) % gallery.length,
        );
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [photo, gallery.length]);
  function open() {
    if (stage !== "closed") return;
    setStage("opening");
    timer.current = window.setTimeout(
      () => {
        setStage("open");
        try {
          sessionStorage.setItem("wedding-open", "1");
        } catch {}
        window.scrollTo(0, 0);
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1900,
    );
  }
  async function copy(value: string) {
    if (!value) {
      setNotice("정보 입력 후 사용할 수 있습니다.");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setNotice("복사했습니다.");
    } catch {
      setNotice("자동 복사가 지원되지 않습니다. 직접 복사해 주세요.");
    }
  }
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "우리의 결혼식에 초대합니다",
          url: location.href,
        });
        return;
      }
      await copy(location.href);
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError"))
        setNotice("공유하지 못했습니다. 링크 복사를 이용해 주세요.");
    }
  }
  return (
    <>
      <main
        ref={main}
        tabIndex={-1}
        inert={stage !== "open"}
        className={"page " + (stage === "open" ? "revealed" : "")}
      >
        <section className="hero">
          <p className="eyebrow">THE WEDDING DAY</p>
          <h1>
            The Beginning
            <br />
            <em>of Us</em>
          </h1>
          <Photo src={w.heroPhoto} />
          <h2>
            {w.groom} <em>&</em> {w.bride}
          </h2>
          <div className="hero-info">
            <p>
              {dateLabel}
              <br />
              {w.venue} {w.hall}
            </p>
            <a className="quick-link" href="#location">
              오시는 길 <span aria-hidden="true">↘</span>
            </a>
          </div>
          {w.musicUrl && (
            <>
              <audio ref={audio} src={w.musicUrl} loop />
              <button
                onClick={async () => {
                  if (!audio.current) return;
                  if (playing) {
                    audio.current.pause();
                    setPlaying(false);
                  } else {
                    try {
                      await audio.current.play();
                      setPlaying(true);
                    } catch {
                      setNotice("음악을 재생할 수 없습니다.");
                    }
                  }
                }}
              >
                {playing ? "음악 정지" : "음악 재생"}
              </button>
            </>
          )}
        </section>
        <section>
          <Heading en="INVITATION">소중한 분들을 초대합니다</Heading>
          <div className="ornament">❧</div>
          <p className="greeting">{w.greeting}</p>
          <p>
            {w.groomParents} <b>{w.groom}</b>
            <br />
            {w.brideParents} <b>{w.bride}</b>
          </p>
        </section>
        <Calendar />
        <section>
          <Heading en="OUR MOMENTS">함께한 모든 순간</Heading>
          <div className="gallery">
            {gallery.map((src, i) => (
              <button
                key={i}
                onClick={() => setPhoto(i)}
                aria-label={`${i + 1}번 사진 확대`}
              >
                <Photo src={src} label={`PHOTO ${i + 1}`} />
              </button>
            ))}
          </div>
          <p className="sub">사진을 터치하시면 크게 보실 수 있습니다.</p>
        </section>
        <section id="location">
          <Heading en="LOCATION">오시는 길</Heading>
          <h3>
            {w.venue} {w.hall}
          </h3>
          <p>{w.address}</p>
          <div className="map-placeholder">지도 연결 예정</div>
          {w.mapUrl && (
            <a
              className="button"
              href={w.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              지도에서 보기
            </a>
          )}
          <div className="travel">
            <b>대중교통</b>
            <p>{w.transit}</p>
            <b>주차 안내</b>
            <p>{w.parking}</p>
          </div>
        </section>
        <section className="tinted">
          <Heading en="WITH LOVE">마음 전하실 곳</Heading>
          <p>
            축하의 마음을 전해주시는
            <br />
            모든 분들께 감사드립니다.
          </p>
          {w.accounts.map((a) => (
            <details key={a.side}>
              <summary>{a.side} 계좌번호</summary>
              {a.people.map((p) => (
                <div className="account" key={p.name}>
                  <div>
                    {p.name}
                    <br />
                    <small>
                      {p.number
                        ? `${p.bank} ${p.number}`
                        : "계좌 정보 입력 예정"}
                    </small>
                  </div>
                  <button disabled={!p.number} onClick={() => copy(p.number)}>
                    복사
                  </button>
                </div>
              ))}
            </details>
          ))}
        </section>
        <footer>
          <h2>
            <em>Thank you</em>
          </h2>
          <p>저희의 새로운 시작을 함께해 주셔서 감사합니다.</p>
          <button className="primary" onClick={share}>
            청첩장 공유하기
          </button>
          <button onClick={() => copy(location.href)}>링크 복사</button>
          <button
            className="plain"
            onClick={() => {
              window.scrollTo(0, 0);
              setStage("closed");
            }}
          >
            봉투 다시 열기
          </button>
          <small>DEMO · 예시 정보</small>
        </footer>
      </main>
      {stage !== "open" && (
        <div className={"intro " + (stage === "opening" ? "opening" : "")}>
          <div className="intro-inner">
            <p className="eyebrow">YOU ARE INVITED</p>
            <h1>
              Our <em>Wedding</em>
            </h1>
            <p className="date">{w.date.replaceAll("-", " . ")}</p>
            <button
              className="envelope"
              onClick={open}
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
            <p className="sub intro-hint">편지 봉투를 터치해 주세요</p>
            <button
              className="plain"
              onClick={() => {
                clearTimeout(timer.current);
                setStage("open");
                try {
                  sessionStorage.setItem("wedding-open", "1");
                } catch {}
                window.scrollTo(0, 0);
              }}
            >
              바로 보기
            </button>
          </div>
        </div>
      )}
      {photo !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="사진 확대"
        >
          <button autoFocus onClick={() => setPhoto(null)}>
            닫기 ×
          </button>
          <Photo src={gallery[photo]} label={`PHOTO ${photo + 1}`} />
          <div className="nav">
            <button
              onClick={() =>
                setPhoto((photo + gallery.length - 1) % gallery.length)
              }
            >
              이전
            </button>
            <span>
              {photo + 1} / {gallery.length}
            </span>
            <button onClick={() => setPhoto((photo + 1) % gallery.length)}>
              다음
            </button>
          </div>
        </div>
      )}
      {notice && (
        <div className="toast" role="status">
          {notice}
          <button onClick={() => setNotice("")}>닫기</button>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
