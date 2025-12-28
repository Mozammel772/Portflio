"use client";

import { useEffect, useState } from "react";

export function useScrollSpy(ids: string[], offset = 100) {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // setTimeout দিয়ে update একটু delay করি, smoother feel
          setTimeout(() => setActiveId(entry.target.id), 50);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: `-${offset}px 0px -60% 0px`, // top offset, bottom trigger
      threshold: 0.25, // section-এর 25% দেখলেই trigger
    });

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids, offset]);

  return activeId;
}
