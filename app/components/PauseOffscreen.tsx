"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PauseOffscreen() {
  const path = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("offscreen", !e.isIntersecting);
      },
      { rootMargin: "100px" }
    );
    document.querySelectorAll(".gradient-border, .project-gradient-border").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}
