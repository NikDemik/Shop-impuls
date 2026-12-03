"use client";

import { useEffect, useState } from "react";
import { IconArrowUp } from "@/components/icons";

/** Кнопка плавной прокрутки страницы наверх, появляется после прокрутки вниз. */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Наверх"
      title="Наверх"
      className={`fixed bottom-20 right-4 z-40 flex h-11 w-11 items-center justify-center border border-white/15 bg-brand-950/90 text-paper shadow-[0_8px_24px_rgba(10,14,20,0.28)] backdrop-blur-sm transition-all duration-200 hover:border-accent-400 hover:bg-accent-400 hover:text-brand-950 sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <IconArrowUp className="h-5 w-5" />
    </button>
  );
}
