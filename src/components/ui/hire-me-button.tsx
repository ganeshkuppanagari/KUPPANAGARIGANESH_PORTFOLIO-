"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export function HireMeButton() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
      {/* Tooltip popup */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="glass-heavy rounded-2xl p-5 mb-1 w-64"
          >
            <p className="text-sm font-semibold mb-1" style={{ color: "var(--accent-color)" }}>
              👋 Let&apos;s work together!
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              I&apos;m available for freelance & full-time roles.
            </p>
            <a
              href="mailto:alex@example.com"
              className="block w-full py-2 text-center text-sm font-semibold text-white rounded-xl transition-opacity hover:opacity-90"
              style={{ background: "var(--accent-color)" }}
            >
              Email Me
            </a>
            <a
              href="#contact"
              onClick={() => setExpanded(false)}
              className="block w-full py-2 text-center text-sm font-medium text-muted-foreground mt-2 rounded-xl border border-border hover:border-accent transition-colors"
            >
              Contact Form
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setExpanded((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full text-white shadow-xl flex items-center justify-center relative glow-accent"
        style={{ background: "var(--accent-color)" }}
        aria-label="Hire Me"
      >
        <AnimatePresence mode="wait">
          {expanded ? (
            <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}>
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}>
              <MessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ping animation */}
        {!expanded && (
          <span className="absolute -top-1 -right-1 w-3 h-3">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
              style={{ background: "var(--accent-color)" }}
            />
            <span
              className="relative inline-flex rounded-full h-3 w-3"
              style={{ background: "var(--accent-color)" }}
            />
          </span>
        )}
      </motion.button>
    </div>
  );
}
