// 팝업 포커스 및 키보드 접근성 관리를 위함

import { useEffect } from "react";

import type { RefObject } from "react";

interface ModalOptions {
  open: boolean;

  dialogRef: RefObject<HTMLDivElement | null>;

  onClose: () => void;

  onArrowLeft?: () => void;
  onArrowRight?: () => void;
}

export function useModal({
  open,
  dialogRef,
  onClose,
  onArrowLeft,
  onArrowRight,
}: ModalOptions) {
  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.querySelector<HTMLElement>("[data-dialog-close]")?.focus({
      preventScroll: true,
    });
  }, [open, dialogRef]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();

        onClose();
        return;
      }

      if (e.key === "ArrowLeft" && onArrowLeft) {
        e.preventDefault();
        onArrowLeft();
      }

      if (e.key === "ArrowRight" && onArrowRight) {
        e.preventDefault();
        onArrowRight();
      }

      if (e.key !== "Tab") return;

      const dialog = dialogRef.current;

      const elements = dialog?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex="0"]',
      );

      if (!elements?.length) {
        e.preventDefault();
        return;
      }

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

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, dialogRef, onClose, onArrowLeft, onArrowRight]);
}
