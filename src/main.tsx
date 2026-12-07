import { StrictMode, useState, useEffect, useRef } from "react";

import { createRoot } from "react-dom/client";

import type { ReactNode } from "react";

import { wedding as w } from "./wedding";

import type { Contact, Account } from "./wedding";

import { useScrollReveal } from "./hooks/useScrollReveal";
import { useSwipe } from "./hooks/useSwipe";

import "./style.css";

type Stage = "closed" | "opening" | "open";

/* ========================================
   Utility Functions
======================================== */

function parseWeddingDate() {
  const [year, month, day] = w.date.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function getDateLabel() {
  const date = parseWeddingDate();

  return (
    date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long",
    }) +
    " " +
    w.time
  );
}

function getDday() {
  const today = new Date();
  const target = parseWeddingDate();

  const todayUtc = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const targetUtc = Date.UTC(
    target.getFullYear(),
    target.getMonth(),
    target.getDate(),
  );

  return Math.round((targetUtc - todayUtc) / 86400000);
}

function getInitialStage(): Stage {
  try {
    return sessionStorage.getItem("wedding-open") === "1" ? "open" : "closed";
  } catch {
    return "closed";
  }
}

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // 지원되지 않으면 대체 복사 방식 실행
    }
  }

  const textarea = document.createElement("textarea");

  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);

  textarea.focus();
  textarea.select();

  try {
    const copied = document.execCommand("copy");

    if (!copied) {
      throw new Error("Copy failed");
    }
  } finally {
    textarea.remove();
  }
}

/* ========================================
   Common Components
======================================== */

function Heading({ en, children }: { en: string; children: ReactNode }) {
  return (
    <div className="section-heading">
      <div className="eyebrow">{en}</div>
      <h2>{children}</h2>
      <div className="heading-line" />
    </div>
  );
}

function Photo({
  src,
  label,
  lazy = true,
}: {
  src: string;
  label: string;
  lazy?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className="placeholder" role="img" aria-label={label}>
        <span className="placeholder-icon">♡</span>

        <span>{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={label}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

/* ========================================
   Calendar Component
======================================== */

function Calendar() {
  const date = parseWeddingDate();

  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  const firstDay = new Date(year, month, 1).getDay();

  const lastDay = new Date(year, month + 1, 0).getDate();

  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

  const dday = getDday();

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

        <strong>
          {dday > 0
            ? `D-${dday}`
            : dday === 0
              ? "D-DAY"
              : `D+${Math.abs(dday)}`}
        </strong>
      </div>
    </section>
  );
}

/* ========================================
   Contact Component
======================================== */

function ContactGroup({
  title,
  contacts,
}: {
  title: string;
  contacts: Contact[];
}) {
  return (
    <div className="contact-group">
      <h3>{title}</h3>

      {contacts.map((contact, index) => {
        const phone = contact.phone.replace(/[^\d+]/g, "");

        return (
          <div className="contact-row" key={`${contact.role}-${index}`}>
            <div className="contact-person">
              <small>{contact.role}</small>
              <strong>{contact.name}</strong>
            </div>

            <div className="contact-actions">
              {phone ? (
                <>
                  <a
                    href={`tel:${phone}`}
                    className="contact-icon"
                    aria-label={`${contact.name}에게 전화하기`}
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  <a
                    href={`sms:${phone}`}
                    className="contact-icon"
                    aria-label={`${contact.name}에게 문자 보내기`}
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />

                      <path
                        d="m3 7 9 6 9-6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </a>
                </>
              ) : (
                <span className="not-registered">등록 예정</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ========================================
   Account Component
======================================== */

function AccountGroup({
  title,
  accounts,
  onCopy,
}: {
  title: string;
  accounts: Account[];
  onCopy: (text: string) => void;
}) {
  return (
    <details className="account-group">
      <summary>
        <span>{title}</span>
        <span className="chevron">⌄</span>
      </summary>

      <div className="account-content">
        {accounts.map((account, index) => (
          <div className="account-row" key={`${account.role}-${index}`}>
            <div className="account-info">
              <small>
                {account.role} · {account.name}
              </small>

              <p>{account.bank}</p>

              <p className="account-number">{account.number || "등록 예정"}</p>
            </div>

            <button
              className="small-button"
              disabled={!account.number}
              onClick={() => onCopy(account.number)}
            >
              복사
            </button>
          </div>
        ))}
      </div>
    </details>
  );
}

/* ========================================
   App Component
======================================== */

function App() {
  const [stage, setStage] = useState<Stage>(getInitialStage);

  const [photo, setPhoto] = useState<number | null>(null);

  const [contactOpen, setContactOpen] = useState(false);

  const [playing, setPlaying] = useState(false);

  const [toast, setToast] = useState("");

  const main = useRef<HTMLElement>(null);

  const audio = useRef<HTMLAudioElement>(null);

  const envelopeTimer = useRef<number | null>(null);

  const toastTimer = useRef<number | null>(null);

  const galleryTrigger = useRef<HTMLButtonElement | null>(null);

  const contactTrigger = useRef<HTMLButtonElement | null>(null);

  const lightboxRef = useRef<HTMLDivElement>(null);

  const contactModalRef = useRef<HTMLDivElement>(null);

  const gallery = w.gallery.length ? w.gallery : ["", "", "", "", "", ""];

  const dateLabel = getDateLabel();

  const modalOpen = photo !== null || contactOpen;

  const shouldLockScroll = stage !== "open" || modalOpen;

  useScrollReveal(stage === "open");

  /* ------------------------------------
     Gallery Navigation
  ------------------------------------ */

  function nextPhoto() {
    setPhoto((prev) => (prev === null ? null : (prev + 1) % gallery.length));
  }

  function prevPhoto() {
    setPhoto((prev) =>
      prev === null ? null : (prev + gallery.length - 1) % gallery.length,
    );
  }

  function closeGallery() {
    setPhoto(null);

    requestAnimationFrame(() => {
      galleryTrigger.current?.focus({
        preventScroll: true,
      });
    });
  }

  function closeContacts() {
    setContactOpen(false);

    requestAnimationFrame(() => {
      contactTrigger.current?.focus({
        preventScroll: true,
      });
    });
  }

  const swipeHandlers = useSwipe({
    onSwipeLeft: nextPhoto,
    onSwipeRight: prevPhoto,
    threshold: 50,
  });

  /* ------------------------------------
     Envelope
  ------------------------------------ */

  function finishOpening() {
    setStage("open");

    try {
      sessionStorage.setItem("wedding-open", "1");
    } catch {}

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  function openEnvelope() {
    if (stage !== "closed") return;

    setStage("opening");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    envelopeTimer.current = window.setTimeout(
      finishOpening,
      reducedMotion ? 0 : 1900,
    );
  }

  function skipEnvelope() {
    if (envelopeTimer.current !== null) {
      window.clearTimeout(envelopeTimer.current);
    }

    finishOpening();
  }

  function resetEnvelope() {
    if (envelopeTimer.current !== null) {
      window.clearTimeout(envelopeTimer.current);
    }

    try {
      sessionStorage.removeItem("wedding-open");
    } catch {}

    audio.current?.pause();

    setStage("closed");
    setPhoto(null);
    setContactOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  /* ------------------------------------
     Toast
  ------------------------------------ */

  function showToast(message: string) {
    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }

    setToast(message);

    toastTimer.current = window.setTimeout(() => {
      setToast("");
    }, 2200);
  }

  /* ------------------------------------
     Clipboard
  ------------------------------------ */

  async function handleCopy(text: string, message = "복사되었습니다.") {
    if (!text.trim()) {
      showToast("아직 등록되지 않은 정보입니다.");
      return;
    }

    try {
      await copyText(text);
      showToast(message);
    } catch {
      showToast("복사하지 못했습니다. 다시 시도해 주세요.");
    }
  }

  /* ------------------------------------
     Music
  ------------------------------------ */

  async function toggleMusic() {
    if (!w.music || !audio.current) {
      showToast("배경 음악 등록 예정입니다.");
      return;
    }

    if (!audio.current.paused) {
      audio.current.pause();
      return;
    }

    try {
      await audio.current.play();
    } catch {
      setPlaying(false);

      showToast("음악을 재생할 수 없습니다.");
    }
  }

  /* ------------------------------------
     Share
  ------------------------------------ */

  async function shareInvitation() {
    const url = window.location.href.split("#")[0];

    const shareData = {
      title: `${w.groom} ♥ ${w.bride} 결혼합니다`,
      text: `${dateLabel}\n${w.venue} ${w.hall}`,
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    await handleCopy(url, "청첩장 링크가 복사되었습니다.");
  }

  /* ------------------------------------
     Effects
  ------------------------------------ */

  useEffect(() => {
    if (stage === "open") {
      main.current?.focus({
        preventScroll: true,
      });
    }
  }, [stage]);

  // 봉투 또는 팝업이 열릴 때 스크롤 제어
  useEffect(() => {
    if (!shouldLockScroll) return;

    const scrollY = window.scrollY;

    const oldStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    return () => {
      Object.assign(document.body.style, oldStyles);

      window.scrollTo({
        top: scrollY,
        behavior: "instant",
      });
    };
  }, [shouldLockScroll]);

  // 팝업 포커스 및 키보드 접근성
  useEffect(() => {
    if (!modalOpen) return;

    const dialog = contactOpen ? contactModalRef.current : lightboxRef.current;

    if (!dialog) return;

    dialog.querySelector<HTMLElement>("[data-dialog-close]")?.focus({
      preventScroll: true,
    });

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (contactOpen) {
          closeContacts();
        } else {
          closeGallery();
        }

        return;
      }

      if (!contactOpen) {
        if (e.key === "ArrowRight") {
          e.preventDefault();

          setPhoto((prev) =>
            prev === null ? null : (prev + 1) % gallery.length,
          );
        }

        if (e.key === "ArrowLeft") {
          e.preventDefault();

          setPhoto((prev) =>
            prev === null ? null : (prev + gallery.length - 1) % gallery.length,
          );
        }
      }

      // 팝업 내부에서 Tab 포커스 유지
      if (e.key === "Tab") {
        const elements = dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex="0"]',
        );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen, contactOpen, gallery.length]);

  // 타이머 정리
  useEffect(() => {
    return () => {
      if (envelopeTimer.current !== null) {
        window.clearTimeout(envelopeTimer.current);
      }

      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  /* ========================================
     Render
  ======================================== */

  return (
    <>
      {/* 배경 음악 */}

      {w.music && (
        <audio
          ref={audio}
          src={w.music}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />
      )}

      {/* 봉투 인트로 */}

      {stage !== "open" && (
        <div
          className={["intro", stage === "opening" ? "opening" : ""].join(" ")}
        >
          <div className="intro-inner">
            <div className="eyebrow">YOU ARE INVITED</div>

            <h1>
              Our <em>Wedding</em>
            </h1>

            <div className="date">{w.date.replaceAll("-", " . ")}</div>

            <button
              className="envelope"
              onClick={openEnvelope}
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

            <button className="plain skip-button" onClick={skipEnvelope}>
              바로 보기
            </button>
          </div>
        </div>
      )}

      {/* 청첩장 본문 */}

      <main
        ref={main}
        tabIndex={-1}
        inert={stage !== "open" || modalOpen}
        className={["page", stage === "open" ? "revealed" : ""].join(" ")}
      >
        {/* Music Button */}

        {stage === "open" && (
          <div className="music-bar">
            <button
              className={["music-button", playing ? "playing" : ""].join(" ")}
              onClick={toggleMusic}
              aria-pressed={playing}
              aria-label={playing ? "배경 음악 정지" : "배경 음악 재생"}
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 18V5l12-3v13M9 9l12-3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <ellipse cx="6" cy="18" rx="3" ry="2.5" fill="currentColor" />

                <ellipse cx="18" cy="15" rx="3" ry="2.5" fill="currentColor" />
              </svg>

              {!playing && <span className="music-off" />}
            </button>
          </div>
        )}

        {/* Hero */}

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

        {/* Invitation */}

        <section className="scroll-reveal">
          <Heading en="INVITATION">소중한 분들을 초대합니다</Heading>

          <div className="floral-symbol">❧</div>

          <div className="greeting">
            {w.greeting.map((line, index) =>
              line ? (
                <div key={index}>{line}</div>
              ) : (
                <div className="greeting-space" key={index} />
              ),
            )}
          </div>

          <div className="parents">
            <p>
              {w.groomParents.join(" · ")}
              <small> 의 아들 </small>
              <strong>{w.groom}</strong>
            </p>

            <p>
              {w.brideParents.join(" · ")}
              <small> 의 딸 </small>
              <strong>{w.bride}</strong>
            </p>
          </div>

          <button
            className="outline-button"
            ref={contactTrigger}
            onClick={() => setContactOpen(true)}
          >
            연락하기
          </button>
        </section>

        {/* Calendar */}

        <Calendar />

        {/* Gallery */}

        <section className="gallery-section scroll-reveal">
          <Heading en="OUR MOMENTS">함께한 모든 순간</Heading>

          <div className="gallery">
            {gallery.map((src, index) => (
              <button
                key={index}
                onClick={(event) => {
                  galleryTrigger.current = event.currentTarget;

                  setPhoto(index);
                }}
                aria-label={`${index + 1}번 사진 확대`}
              >
                <Photo
                  src={src}
                  label={`PHOTO ${String(index + 1).padStart(2, "0")}`}
                />
              </button>
            ))}
          </div>

          <p className="sub gallery-hint">
            사진을 터치하시면 크게 보실 수 있습니다.
          </p>
        </section>

        {/* Location */}

        <section id="location" className="scroll-reveal">
          <Heading en="LOCATION">오시는 길</Heading>

          <div className="venue">
            <strong>{w.venue}</strong>
            <p>{w.hall}</p>
          </div>

          <div className="address">
            <span>{w.address}</span>

            <button
              className="small-button"
              onClick={() => handleCopy(w.address, "주소가 복사되었습니다.")}
              disabled={!w.address || w.address === "예식장 주소 입력 예정"}
            >
              복사
            </button>
          </div>

          <div className="map-placeholder">
            <span className="map-pin">◎</span>
            <strong>{w.venue}</strong>
            <small>지도 연동 예정</small>
          </div>

          <div className="map-actions">
            {["네이버지도", "카카오맵", "티맵"].map((name) => (
              <button
                key={name}
                onClick={() => showToast("지도 연동 예정입니다.")}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="travel">
            <div className="travel-item">
              <strong>지하철</strong>
              <p>{w.transport.subway}</p>
            </div>

            <div className="travel-item">
              <strong>버스</strong>
              <p>{w.transport.bus}</p>
            </div>

            <div className="travel-item">
              <strong>자가용 및 주차 안내</strong>
              <p>{w.transport.parking}</p>
            </div>
          </div>
        </section>

        {/* Accounts */}

        <section className="tinted scroll-reveal">
          <Heading en="WITH LOVE">마음 전하실 곳</Heading>

          <p className="account-greeting">
            멀리서도 축하의 마음을 전해주시는
            <br />
            모든 분들께 깊이 감사드립니다.
          </p>

          <AccountGroup
            title="신랑 측 계좌번호"
            accounts={w.accounts.groom}
            onCopy={(text) => handleCopy(text, "계좌번호가 복사되었습니다.")}
          />

          <AccountGroup
            title="신부 측 계좌번호"
            accounts={w.accounts.bride}
            onCopy={(text) => handleCopy(text, "계좌번호가 복사되었습니다.")}
          />
        </section>

        {/* Footer */}

        <footer className="scroll-reveal">
          {w.endingPhoto && <Photo src={w.endingPhoto} label="OUR WEDDING" />}

          <h2>Thank you</h2>

          <div className="eyebrow">FOR BEING WITH US</div>

          <p className="ending-message">
            저희의 새로운 시작을
            <br />
            함께해 주셔서 감사합니다.
          </p>

          <button className="primary-button" onClick={shareInvitation}>
            청첩장 공유하기
          </button>

          <button
            className="outline-button full-width"
            onClick={() =>
              handleCopy(
                window.location.href.split("#")[0],
                "청첩장 링크가 복사되었습니다.",
              )
            }
          >
            청첩장 링크 복사
          </button>

          <small className="copyright">
            OUR WEDDING · {parseWeddingDate().getFullYear()}
          </small>

          <button className="plain restart-button" onClick={resetEnvelope}>
            봉투 다시 열기
          </button>
        </footer>
      </main>

      {/* Gallery Lightbox */}

      {photo !== null && (
        <div
          ref={lightboxRef}
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="사진 확대"
        >
          <button
            className="lightbox-close"
            data-dialog-close
            onClick={closeGallery}
            aria-label="갤러리 닫기"
          >
            ×
          </button>

          <div className="lightbox-image" {...swipeHandlers}>
            <div key={photo} className="lightbox-photo">
              <Photo
                src={gallery[photo]}
                label={`PHOTO ${photo + 1}`}
                lazy={false}
              />
            </div>
          </div>

          <div className="nav">
            <button onClick={prevPhoto} aria-label="이전 사진">
              ‹
            </button>

            <span aria-live="polite">
              {photo + 1} / {gallery.length}
            </span>

            <button onClick={nextPhoto} aria-label="다음 사진">
              ›
            </button>
          </div>

          <div className="gallery-dots">
            {gallery.map((_, index) => (
              <button
                key={index}
                className={index === photo ? "dot active" : "dot"}
                onClick={() => setPhoto(index)}
                aria-label={`${index + 1}번 사진 보기`}
                aria-current={index === photo ? "true" : undefined}
              />
            ))}
          </div>

          <p className="swipe-hint">좌우로 밀어서 사진을 감상해 보세요.</p>
        </div>
      )}

      {/* Contact Modal */}

      {contactOpen && (
        <div className="modal-backdrop" onClick={closeContacts}>
          <div
            ref={contactModalRef}
            className="contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div className="eyebrow">CONTACT</div>

                <h2 id="contact-title">연락하기</h2>
              </div>

              <button
                className="modal-close"
                data-dialog-close
                onClick={closeContacts}
                aria-label="연락처 닫기"
              >
                ×
              </button>
            </div>

            <ContactGroup title="신랑 측" contacts={w.contacts.groom} />

            <ContactGroup title="신부 측" contacts={w.contacts.bride} />

            <button
              className="outline-button full-width"
              onClick={closeContacts}
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {/* Toast Message */}

      <div
        className={["toast", toast ? "visible" : ""].join(" ")}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </>
  );
}

/* ========================================
   React Render
======================================== */

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
