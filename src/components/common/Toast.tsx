interface ToastProps {
  message: string;
}

export default function Toast({ message }: ToastProps) {
  return (
    <div
      className={["toast", message ? "visible" : ""].join(" ")}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
