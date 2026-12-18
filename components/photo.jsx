"use client";
import { useEffect, useRef, useState } from "react";

// Shows the photo. If a .jpg is missing it falls back to the .svg drawing.
export function Photo({ src, alt = "", className, ...props }) {
  const ref = useRef(null);
  const [failedSrc, setFailedSrc] = useState(null);
  const shown = failedSrc === src && src?.endsWith(".jpg") ? src.replace(/\.jpg$/, ".svg") : src;

  // The image may fail before React is ready, so check once after loading the page
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailedSrc(src);
  }, [src]);

  return <img ref={ref} src={shown} alt={alt} className={className} onError={() => setFailedSrc(src)} {...props} />;
}
