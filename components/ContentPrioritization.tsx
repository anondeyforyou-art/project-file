"use client";

import { useEffect, useRef, useState } from "react";

export default function ContentPrioritization() {
  const [showExtra, setShowExtra] = useState(false);
  const extraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ob = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShowExtra(true);
          ob.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (extraRef.current) ob.observe(extraRef.current);
    return () => ob.disconnect();
  }, []);

  return (
    <div>
      <h3>Essential content (renders immediately)</h3>
      <p>
        This text and navigation would be considered critical. Heavy media waits until you scroll it into view.
      </p>

      <div style={{ height: 50 }} />

      <div ref={extraRef}>
        {showExtra ? (
          <img
  src="https://picsum.photos/800/400"
  alt="Lazy-loaded"
  width="100%"
  loading="lazy"
/>
        ) : (
          <p>Secondary content will load when visible…</p>
        )}
      </div>
    </div>
  );
}