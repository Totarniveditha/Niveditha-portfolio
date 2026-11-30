
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progressValue =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      gsap.to(progress, {
        scaleX: progressValue,
        duration: 0.2,
        ease: "power2.out",
        transformOrigin: "left center",
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      gsap.killTweensOf(progress);
    };
  }, []);

  return <div ref={progressRef} className="scroll-progress" />;
}
