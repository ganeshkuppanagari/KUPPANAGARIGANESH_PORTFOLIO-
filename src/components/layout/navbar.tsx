"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Moon, Sun, Menu, X, Download, Palette, Layout } from "lucide-react";
import { useThemeAccent } from "@/components/providers";
import type { Template } from "@/types";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const ACCENT_COLORS = [
  { name: "purple", color: "#8b5cf6" },
  { name: "blue",   color: "#3b82f6" },
  { name: "cyan",   color: "#06b6d4" },
  { name: "green",  color: "#22c55e" },
  { name: "rose",   color: "#f43f5e" },
  { name: "orange", color: "#f97316" },
];

const TEMPLATES: { id: Template; label: string }[] = [
  { id: "minimal",      label: "Minimal" },
  { id: "professional", label: "Professional" },
  { id: "creative",     label: "Creative" },
];

export function Navbar({ resumeUrl }: { resumeUrl: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [showAccentPicker, setShowAccentPicker] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { theme, setTheme } = useTheme();
  const { accent, setAccent, template, setTemplate } = useThemeAccent();

  useEffect(() => { setMounted(true); }, []);

  // Detect scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section highlight via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-heavy shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="#hero"
              className="flex items-center gap-2 font-black text-xl"
              onClick={() => setMobileOpen(false)}
            >
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-black"
                style={{ background: "var(--accent-color)" }}
              >
                AJ
              </span>
              <span className="hidden sm:block gradient-text">Alex Johnson</span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? "text-accent"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    style={{ color: isActive ? "var(--accent-color)" : undefined }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg"
                        style={{
                          background: "color-mix(in srgb, var(--accent-color) 12%, transparent)",
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Template switcher */}
              <div className="relative hidden md:block">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowTemplatePicker((v) => !v);
                    setShowAccentPicker(false);
                  }}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                  title="Switch Template"
                >
                  <Layout size={18} />
                </motion.button>
                <AnimatePresence>
                  {showTemplatePicker && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 glass-heavy rounded-xl p-2 min-w-[160px] shadow-xl"
                    >
                      <p className="text-xs text-muted-foreground px-2 pb-1 font-medium">Template</p>
                      {TEMPLATES.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            setTemplate(t.id);
                            setShowTemplatePicker(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center gap-2 ${
                            template === t.id
                              ? "font-semibold"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                          }`}
                          style={template === t.id ? { color: "var(--accent-color)" } : {}}
                        >
                          {template === t.id && (
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent-color)" }} />
                          )}
                          {t.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accent color picker */}
              <div className="relative hidden md:block">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowAccentPicker((v) => !v);
                    setShowTemplatePicker(false);
                  }}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                  title="Change Theme Color"
                >
                  <Palette size={18} />
                </motion.button>
                <AnimatePresence>
                  {showAccentPicker && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 glass-heavy rounded-xl p-3 shadow-xl"
                    >
                      <p className="text-xs text-muted-foreground mb-2 font-medium">Accent Color</p>
                      <div className="flex gap-2">
                        {ACCENT_COLORS.map((c) => (
                          <button
                            key={c.name}
                            onClick={() => {
                              setAccent(c.name);
                              setShowAccentPicker(false);
                            }}
                            className="w-7 h-7 rounded-full transition-transform hover:scale-110"
                            style={{
                              background: c.color,
                              boxShadow:
                                accent === c.name
                                  ? `0 0 0 3px hsl(var(--background)), 0 0 0 5px ${c.color}`
                                  : "none",
                            }}
                            title={c.name}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dark/light toggle */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                title="Toggle Theme"
              >
                {mounted ? (
                  <AnimatePresence mode="wait">
                    {theme === "dark" ? (
                      <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                        <Sun size={18} />
                      </motion.div>
                    ) : (
                      <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                        <Moon size={18} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                ) : (
                  <Moon size={18} />
                )}
              </motion.button>

              {/* Resume download */}
              <motion.a
                href={resumeUrl}
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "var(--accent-color)" }}
              >
                <Download size={15} />
                Resume
              </motion.a>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile nav panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-40 w-72 glass-heavy shadow-2xl pt-20 px-6 pb-8 flex flex-col"
          >
            <nav className="flex flex-col gap-1 flex-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="border-t border-border pt-4 space-y-3">
              {/* Template swicher mobile */}
              <div>
                <p className="text-xs text-muted-foreground mb-2 px-1">Template</p>
                <div className="flex gap-2">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTemplate(t.id)}
                      className="flex-1 py-1.5 text-xs rounded-lg border transition-all font-medium"
                      style={
                        template === t.id
                          ? { borderColor: "var(--accent-color)", color: "var(--accent-color)", background: "color-mix(in srgb, var(--accent-color) 10%, transparent)" }
                          : {}
                      }
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              {/* Colors mobile */}
              <div>
                <p className="text-xs text-muted-foreground mb-2 px-1">Color</p>
                <div className="flex gap-2">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setAccent(c.name)}
                      className="w-7 h-7 rounded-full"
                      style={{
                        background: c.color,
                        boxShadow: accent === c.name ? `0 0 0 3px hsl(var(--background)), 0 0 0 5px ${c.color}` : "none",
                      }}
                    />
                  ))}
                </div>
              </div>
              <a
                href={resumeUrl}
                download
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: "var(--accent-color)" }}
              >
                <Download size={15} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
