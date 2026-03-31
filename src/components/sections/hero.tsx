"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Mail, ExternalLink } from "lucide-react";
import type { Personal, SocialLink } from "@/types";

// ---- Typing animation hook ----
function useTypingEffect(words: string[], speed = 80, pause = 1800) {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < word.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), speed);
    } else if (!deleting && charIndex === word.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  useEffect(() => {
    setDisplayText(words[wordIndex].slice(0, charIndex));
  }, [charIndex, wordIndex, words]);

  return displayText;
}

// ---- Social icon SVGs ----
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DribbbleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.392-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.95 2.166 6.29 2.166 1.42 0 2.77-.29 4.005-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.718 1.756 11.706l-.006.294A10.21 10.21 0 001.78 14c0-.075.003-.15.005-.223zm.122-5.068c.462.008 4.762.085 8.052-1.125-.42-.75-.862-1.5-1.33-2.197C6.79 6.402 4.09 6.49 3.98 6.496c-.638 1.44-.98 3.03-.98 4.7 0 .357.02.71.057 1.057zM9.37 5.28c.462.675.907 1.43 1.327 2.185 2.25-.845 3.194-2.13 3.307-2.294C12.926 4.44 12 4.12 12 4.12c-.93 0-1.82.12-2.63.34zm5.37 3.26c-.176.237-1.236 1.638-3.64 2.626.09.19.177.384.262.578.08.19.153.38.225.568 3.305-.415 6.59.25 6.92.32-.07-1.4-.475-2.71-1.143-3.838-.183.082-.37.158-.563.23z" />
  </svg>
);

const SOCIAL_ICON_MAP: Record<string, React.ReactElement> = {
  GitHub:   <GithubIcon />,
  LinkedIn: <LinkedInIcon />,
  Twitter:  <TwitterIcon />,
  Dribbble: <DribbbleIcon />,
};

interface HeroProps {
  personal: Personal;
  social: SocialLink[];
}

export function Hero({ personal, social }: HeroProps) {
  const typingRoles = [
    "Full Stack Developer",
    "React Specialist",
    "Next.js Expert",
    "UI/UX Enthusiast",
    "Open Source Contributor",
  ];
  const displayRole = useTypingEffect(typingRoles);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient"
    >
      {/* Background orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "var(--accent-color)" }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "var(--accent-color)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-border text-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-muted-foreground">Available for opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-4"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {personal.name.split(" ").map((word, i) => (
            <span key={i}>
              {i === 1 ? <span className="gradient-text">{word}</span> : word}{" "}
            </span>
          ))}
        </motion.h1>

        {/* Animated typing role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl sm:text-2xl font-medium text-muted-foreground mb-6 h-8"
        >
          <span className="typing-cursor">{displayRole}</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          {personal.tagline}
        </motion.p>

        {/* Meta info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground mb-10"
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={14} style={{ color: "var(--accent-color)" }} />
            {personal.location}
          </span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground hidden sm:block" />
          <span className="flex items-center gap-1.5">
            <Mail size={14} style={{ color: "var(--accent-color)" }} />
            {personal.email}
          </span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground hidden sm:block" />
          <span className="flex items-center gap-1.5">
            <ExternalLink size={14} style={{ color: "var(--accent-color)" }} />
            <a href={personal.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {personal.website.replace("https://", "")}
            </a>
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-sm glow-accent transition-all"
            style={{ background: "var(--accent-color)" }}
          >
            View My Work
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-sm border border-border hover:border-accent transition-all glass"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-3"
        >
          {social.map((s) => (
            <motion.a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors border border-border"
              title={s.platform}
            >
              {SOCIAL_ICON_MAP[s.platform] ?? <ExternalLink size={18} />}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--accent-color)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
