"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import type { Personal, SocialLink } from "@/types";

interface FooterProps {
  personal: Personal;
  social: SocialLink[];
}

export function Footer({ personal, social }: FooterProps) {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-black text-sm"
              style={{ background: "var(--accent-color)" }}
            >
              {personal.name.split(" ").filter(Boolean).map(w => w[0]).join("").slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-sm">{personal.name}</p>
              <p className="text-xs text-muted-foreground">{personal.shortBio}</p>
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {social.map((s) => (
              <motion.a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="px-3 py-1.5 text-xs rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-accent transition-all"
              >
                {s.platform}
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-xl border border-border text-muted-foreground hover:text-foreground transition-colors"
            title="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {personal.name}. Built with Next.js, TypeScript & Framer Motion.
          </p>
          <a href="/admin" className="inline-block mt-2 opacity-30 hover:opacity-70 transition-opacity text-[10px] tracking-widest uppercase">
            ⚙ Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
