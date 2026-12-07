export async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // 대체 복사 방식 실행
    }
  }

  const textarea = document.createElement("textarea");

  const previousFocus = document.activeElement as HTMLElement | null;

  textarea.value = text;

  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.opacity = "0";

  textarea.setAttribute("readonly", "");

  document.body.appendChild(textarea);

  textarea.focus();
  textarea.select();

  textarea.setSelectionRange(0, textarea.value.length);

  try {
    const copied = document.execCommand("copy");

    if (!copied) {
      throw new Error("Copy failed");
    }
  } finally {
    textarea.remove();

    previousFocus?.focus({
      preventScroll: true,
    });
  }
}
