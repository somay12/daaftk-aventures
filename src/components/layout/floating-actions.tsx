"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/constants";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 pb-[env(safe-area-inset-bottom)]">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-lg backdrop-blur transition-colors hover:bg-muted"
          >
            <ArrowUp className="h-5 w-5 shrink-0" width={20} height={20} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
      <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-150 hover:scale-[1.02]">
        <MessageCircle className="h-6 w-6 shrink-0" width={24} height={24} aria-hidden="true" />
      </a>
    </div>
  );
}



