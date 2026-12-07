import { useState, useEffect } from "react";

interface PhotoProps {
  src: string;
  label: string;
  lazy?: boolean;
}

export default function Photo({ src, label, lazy = true }: PhotoProps) {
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
