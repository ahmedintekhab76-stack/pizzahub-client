"use client";
import { useEffect, useRef, useState } from "react";

// Shows the photo. If the .jpg is missing it tries the .svg drawing,
// and if that is missing too it shows a plain placeholder.
export function Photo({ src, alt = "", className, ...props }) {
  const ref = useRef(null);
  const [step, setStep] = useState({ src, level: 0 });
  // A new src starts again from the first try
  const level = step.src === src ? step.level : 0;

  const shown =
    level === 0 ? src : level === 1 && src?.endsWith(".jpg") ? src.replace(/\.jpg$/, ".svg") : "/images/placeholder.svg";

  function fail() {
    setStep({ src, level: Math.min(level + 1, 2) });
  }

  // The image may fail before React is ready, so check once after loading the page
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) fail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return <img ref={ref} src={shown} alt={alt} className={className} onError={fail} {...props} />;
}
