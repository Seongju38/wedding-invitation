import { useRef, useCallback } from "react";

import { useSwipe } from "../../hooks/useSwipe";
import { useModal } from "../../hooks/useModal";

import Photo from "../common/Photo";

interface GalleryModalProps {
  photos: string[];
  index: number | null;

  onChange: (index: number) => void;
  onClose: () => void;
}

export default function GalleryModal({
  photos,
  index,
  onChange,
  onClose,
}: GalleryModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  const nextPhoto = useCallback(() => {
    if (index === null || !photos.length) {
      return;
    }

    onChange((index + 1) % photos.length);
  }, [index, photos.length, onChange]);

  const prevPhoto = useCallback(() => {
    if (index === null || !photos.length) {
      return;
    }

    onChange((index + photos.length - 1) % photos.length);
  }, [index, photos.length, onChange]);

  const swipeHandlers = useSwipe({
    onSwipeLeft: nextPhoto,
    onSwipeRight: prevPhoto,
    threshold: 50,
  });

  useModal({
    open: index !== null,
    dialogRef,
    onClose,
    onArrowLeft: prevPhoto,
    onArrowRight: nextPhoto,
  });

  if (index === null) return null;

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="사진 확대"
    >
      <button
        className="lightbox-close"
        data-dialog-close
        onClick={onClose}
        aria-label="갤러리 닫기"
      >
        ×
      </button>

      <div className="lightbox-image" {...swipeHandlers}>
        <div key={index} className="lightbox-photo">
          <Photo
            src={photos[index]}
            label={`PHOTO ${index + 1}`}
            lazy={false}
          />
        </div>
      </div>

      <div className="nav">
        <button onClick={prevPhoto} aria-label="이전 사진">
          ‹
        </button>

        <span aria-live="polite">
          {index + 1} / {photos.length}
        </span>

        <button onClick={nextPhoto} aria-label="다음 사진">
          ›
        </button>
      </div>

      <div className="gallery-dots">
        {photos.map((_, i) => (
          <button
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => onChange(i)}
            aria-label={`${i + 1}번 사진 보기`}
            aria-current={i === index ? "true" : undefined}
          />
        ))}
      </div>

      <p className="swipe-hint">좌우로 밀어서 사진을 감상해 보세요.</p>
    </div>
  );
}
