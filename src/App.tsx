import { useState, useEffect, useRef, useCallback } from "react";

// Config & Types
import { wedding as w } from "./config/wedding";
import type { Stage } from "./types/wedding";

// Utils
import { getDateLabel } from "./utils/date";
import { copyText } from "./utils/clipboard";

// Hooks
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useScrollLock } from "./hooks/useScrollLock";
import { useToast } from "./hooks/useToast";

// Components
import EnvelopeIntro from "./components/EnvelopeIntro";
import MusicPlayer from "./components/MusicPlayer";

// Common
import Toast from "./components/common/Toast";

// Sections
import Hero from "./components/sections/Hero";
import Invitation from "./components/sections/Invitation";
import Calendar from "./components/sections/Calendar";
import Gallery from "./components/sections/Gallery";
import Location from "./components/sections/Location";
import Account from "./components/sections/Account";
import Footer from "./components/sections/Footer";

// Modals
import GalleryModal from "./components/modals/GalleryModal";
import ContactModal from "./components/modals/ContactModal";

const gallery = w.gallery.length ? w.gallery : ["", "", "", "", "", ""];

function getInitialStage(): Stage {
  try {
    return sessionStorage.getItem("wedding-open") === "1" ? "open" : "closed";
  } catch {
    return "closed";
  }
}

export default function App() {
  /* ========================================
     State
  ======================================== */

  const [stage, setStage] = useState<Stage>(getInitialStage);

  const [photo, setPhoto] = useState<number | null>(null);

  const [contactOpen, setContactOpen] = useState(false);

  /* ========================================
     Refs
  ======================================== */

  const mainRef = useRef<HTMLElement>(null);

  const envelopeTimer = useRef<number | null>(null);

  const galleryTrigger = useRef<HTMLButtonElement | null>(null);

  const contactTrigger = useRef<HTMLButtonElement | null>(null);

  /* ========================================
     Custom Hooks
  ======================================== */

  const { toast, showToast } = useToast();

  const modalOpen = photo !== null || contactOpen;

  useScrollReveal(stage === "open");

  useScrollLock(stage !== "open" || modalOpen);

  /* ========================================
     Envelope
  ======================================== */

  function finishOpening() {
    envelopeTimer.current = null;

    setStage("open");

    try {
      sessionStorage.setItem("wedding-open", "1");
    } catch {}
  }

  function openEnvelope() {
    if (stage !== "closed") return;

    if (envelopeTimer.current !== null) {
      return;
    }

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

      envelopeTimer.current = null;
    }

    finishOpening();
  }

  function resetEnvelope() {
    if (envelopeTimer.current !== null) {
      window.clearTimeout(envelopeTimer.current);

      envelopeTimer.current = null;
    }

    try {
      sessionStorage.removeItem("wedding-open");
    } catch {}

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    setPhoto(null);
    setContactOpen(false);
    setStage("closed");
  }

  /* ========================================
     Gallery
  ======================================== */

  function openGallery(index: number, trigger: HTMLButtonElement) {
    galleryTrigger.current = trigger;

    setPhoto(index);
  }

  const closeGallery = useCallback(() => {
    setPhoto(null);

    requestAnimationFrame(() => {
      galleryTrigger.current?.focus({
        preventScroll: true,
      });
    });
  }, []);

  /* ========================================
     Contacts
  ======================================== */

  const closeContacts = useCallback(() => {
    setContactOpen(false);

    requestAnimationFrame(() => {
      contactTrigger.current?.focus({
        preventScroll: true,
      });
    });
  }, []);

  /* ========================================
     Clipboard
  ======================================== */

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

  /* ========================================
     Share
  ======================================== */

  async function shareInvitation() {
    const url = window.location.href.split("#")[0];

    const dateLabel = getDateLabel(w.date, w.time);

    const shareData = {
      title: `${w.groom} ♥ ${w.bride} 결혼합니다`,
      text: `${dateLabel}\n` + `${w.venue} ${w.hall}`,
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

  /* ========================================
     Effects
  ======================================== */

  useEffect(() => {
    if (stage === "open") {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

      mainRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [stage]);

  useEffect(() => {
    return () => {
      if (envelopeTimer.current !== null) {
        window.clearTimeout(envelopeTimer.current);
      }
    };
  }, []);

  /* ========================================
     Render
  ======================================== */

  return (
    <>
      <EnvelopeIntro
        stage={stage}
        onOpen={openEnvelope}
        onSkip={skipEnvelope}
      />

      <main
        ref={mainRef}
        tabIndex={-1}
        inert={stage !== "open" || modalOpen}
        className={["page", stage === "open" ? "revealed" : ""].join(" ")}
      >
        {stage === "open" && <MusicPlayer src={w.music} onNotify={showToast} />}

        <Hero />

        <Invitation
          contactRef={contactTrigger}
          onContact={() => setContactOpen(true)}
        />

        <Calendar />

        <Gallery photos={gallery} onSelect={openGallery} />

        <Location onCopy={handleCopy} onNotify={showToast} />

        <Account onCopy={handleCopy} />

        <Footer
          onShare={shareInvitation}
          onCopy={handleCopy}
          onReset={resetEnvelope}
          onNotify={showToast}
        />
      </main>

      <GalleryModal
        photos={gallery}
        index={photo}
        onChange={setPhoto}
        onClose={closeGallery}
      />

      <ContactModal open={contactOpen} onClose={closeContacts} />

      <Toast message={toast} />
    </>
  );
}
