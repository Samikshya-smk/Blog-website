import { useState } from "react";

export default function ImageWithFallback({ src, alt, className }) {
  const [current, setCurrent] = useState(src);
  const fallback = "https://placehold.co/800x600?text=Image+Unavailable";
  return (
    <img
      src={current}
      alt={alt}
      className={className}
      onError={() => setCurrent(fallback)}
    />
  );
}