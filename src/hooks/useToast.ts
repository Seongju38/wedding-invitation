// 토스트 메시지 및 자동 종료 타이머 관리를 위함

import { useState, useRef, useEffect, useCallback } from "react";

export function useToast(duration = 2200) {
  const [toast, setToast] = useState("");

  const timer = useRef<number | null>(null);

  const showToast = useCallback(
    (message: string) => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }

      setToast(message);

      timer.current = window.setTimeout(() => {
        setToast("");
        timer.current = null;
      }, duration);
    },
    [duration],
  );

  useEffect(() => {
    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  return {
    toast,
    showToast,
  };
}
