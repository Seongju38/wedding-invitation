// 갤러리 사진을 좌우로 밀어서 이동하기 위함

import { useRef } from "react";
import type { TouchEvent } from "react";

interface SwipeOptions {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
}

export function useSwipe({
  onSwipeLeft,
  onSwipeRight,
  threshold = 50,
}: SwipeOptions) {
  const start = useRef<{
    x: number;
    y: number;
  } | null>(null);

  function onTouchStart(e: TouchEvent<HTMLElement>) {
    if (e.touches.length !== 1) {
      start.current = null;
      return;
    }

    start.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }

  function onTouchEnd(e: TouchEvent<HTMLElement>) {
    if (!start.current) return;

    const touch = e.changedTouches[0];

    if (!touch) {
      start.current = null;
      return;
    }

    const diffX = start.current.x - touch.clientX;

    const diffY = start.current.y - touch.clientY;

    start.current = null;

    // 세로 방향 움직임은 제외
    if (Math.abs(diffY) >= Math.abs(diffX)) {
      return;
    }

    // 최소 이동 거리 확인
    if (Math.abs(diffX) < threshold) {
      return;
    }

    if (diffX > 0) {
      onSwipeLeft();
    } else {
      onSwipeRight();
    }
  }

  function onTouchCancel() {
    start.current = null;
  }

  return {
    onTouchStart,
    onTouchEnd,
    onTouchCancel,
  };
}
