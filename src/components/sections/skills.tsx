"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import type { SkillsData } from "@/types";

// ── Tech Logo SVGs (inline, no external deps) ────────────────────────────────
const TECH_LOGOS: Record<string, { svg: string; color: string }> = {
  "React": {
    color: "#61DAFB",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="20" rx="19" ry="7.5" stroke="#61DAFB" stroke-width="1.5" fill="none"/><ellipse cx="20" cy="20" rx="19" ry="7.5" stroke="#61DAFB" stroke-width="1.5" fill="none" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="19" ry="7.5" stroke="#61DAFB" stroke-width="1.5" fill="none" transform="rotate(120 20 20)"/><circle cx="20" cy="20" r="3" fill="#61DAFB"/></svg>`,
  },
  "Next.js": {
    color: "#ffffff",
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="18" fill="#000" stroke="#fff" stroke-width="1"/><text x="5" y="26" font-family="Arial" font-weight="bold" font-size="13" fill="white">N</text><line x1="22" y1="12" x2="22" y2="30" stroke="white" stroke-width="2"/><line x1="22" y1="12" x2="33" y2="30" stroke="white" stroke-width="2"/></svg>`,
  },
  "TypeScript": {
    color: "#3178C6",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#3178C6"/><text x="5" y="28" font-family="Arial" font-weight="bold" font-size="16" fill="white">TS</text></svg>`,
  },
  "Node.js": {
    color: "#339933",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="#333" stroke="#339933" stroke-width="1.5"/><text x="9" y="26" font-family="Arial" font-weight="bold" font-size="11" fill="#339933">Node</text></svg>`,
  },
  "Python": {
    color: "#3776AB",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#1e2d42"/><text x="7" y="27" font-family="Arial" font-weight="bold" font-size="14" fill="#3776AB">Py</text><circle cx="30" cy="14" r="3" fill="#FFD43B"/><circle cx="10" cy="26" r="3" fill="#3776AB"/></svg>`,
  },
  "PostgreSQL": {
    color: "#4169E1",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="12" rx="14" ry="6" fill="#336791"/><rect x="6" y="12" width="28" height="16" fill="#336791"/><ellipse cx="20" cy="28" rx="14" ry="6" fill="#4169E1"/><ellipse cx="20" cy="12" rx="14" ry="6" fill="#4a90d9" opacity="0.6"/></svg>`,
  },
  "AWS": {
    color: "#FF9900",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#232f3e"/><text x="4" y="24" font-family="Arial" font-weight="bold" font-size="12" fill="#FF9900">AWS</text><path d="M6,30 Q20,36 34,30" stroke="#FF9900" stroke-width="1.5" fill="none"/></svg>`,
  },
  "Docker": {
    color: "#2496ED",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#1d2b3a"/><rect x="5" y="18" width="6" height="5" rx="1" fill="#2496ED"/><rect x="13" y="18" width="6" height="5" rx="1" fill="#2496ED"/><rect x="21" y="18" width="6" height="5" rx="1" fill="#2496ED"/><rect x="13" y="11" width="6" height="5" rx="1" fill="#2496ED"/><rect x="21" y="11" width="6" height="5" rx="1" fill="#2496ED"/><path d="M5,23 Q15,30 35,22" stroke="#2496ED" stroke-width="1" fill="none" opacity="0.5"/></svg>`,
  },
  "GraphQL": {
    color: "#E10098",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><polygon points="20,3 35,12 35,28 20,37 5,28 5,12" fill="none" stroke="#E10098" stroke-width="1.5"/><circle cx="20" cy="3" r="2.5" fill="#E10098"/><circle cx="35" cy="12" r="2.5" fill="#E10098"/><circle cx="35" cy="28" r="2.5" fill="#E10098"/><circle cx="20" cy="37" r="2.5" fill="#E10098"/><circle cx="5" cy="28" r="2.5" fill="#E10098"/><circle cx="5" cy="12" r="2.5" fill="#E10098"/><circle cx="20" cy="20" r="3" fill="#E10098"/></svg>`,
  },
  "Tailwind CSS": {
    color: "#06B6D4",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#0f1923"/><path d="M8,20 Q12,12 16,20 Q20,28 24,20 Q28,12 32,20" stroke="#06B6D4" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  },
  "Figma": {
    color: "#F24E1E",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="4" width="12" height="16" rx="6" fill="#F24E1E"/><rect x="20" y="4" width="12" height="16" rx="6" fill="#FF7262"/><rect x="8" y="20" width="12" height="16" rx="6" fill="#A259FF"/><circle cx="26" cy="20" r="6" fill="#1ABCFE"/><rect x="8" y="20" width="12" height="8" rx="0" fill="#0ACF83"/></svg>`,
  },
  "Git": {
    color: "#F05032",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#F05032"/><text x="6" y="28" font-family="Arial" font-weight="bold" font-size="16" fill="white">git</text></svg>`,
  },
  "REST APIs": {
    color: "#4CAF50",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#1a2a1a"/><text x="3" y="18" font-family="Arial" font-weight="bold" font-size="9" fill="#4CAF50">REST</text><text x="5" y="30" font-family="Arial" font-weight="bold" font-size="8" fill="#81C784">API</text></svg>`,
  },
  "CI/CD": {
    color: "#9c27b0",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#1a0a2a"/><path d="M8,20 L16,12 L24,20 L32,12" stroke="#9c27b0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8,28 L16,20 L24,28 L32,20" stroke="#ce93d8" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  },
  "Agile": {
    color: "#00BCD4",
    svg: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="6" fill="#0a1e22"/><path d="M20,8 A12,12 0 1,1 8,20" stroke="#00BCD4" stroke-width="3" fill="none" stroke-linecap="round"/><polygon points="20,4 24,12 16,12" fill="#00BCD4"/></svg>`,
  },
};

interface SkillsProps {
  skills: SkillsData;
}

export function Skills({ skills }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-muted/20" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent-color)" }}>
            Technical Skills
          </p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            My <span className="gradient-text">Toolkit</span>
          </h2>
          <div className="w-16 h-1 rounded-full mx-auto" style={{ background: "var(--accent-color)" }} />
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {skills.categories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(i)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeCategory === i
                  ? "text-white border-transparent"
                  : "border-border text-muted-foreground hover:text-foreground glass"
              }`}
              style={
                activeCategory === i
                  ? { background: "var(--accent-color)", borderColor: "var(--accent-color)" }
                  : {}
              }
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {skills.categories[activeCategory]?.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 border border-border"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-sm">{skill.name}</span>
                <span className="text-sm font-bold" style={{ color: "var(--accent-color)" }}>
                  {skill.level}%
                </span>
              </div>
              <div className="skill-bar">
                <motion.div
                  className="skill-bar-fill"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Animated Tech Logo Grid ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent-color)" }}>
            Also Experienced With
          </p>
          <p className="text-muted-foreground text-sm mb-10">Technologies I work with daily</p>

          <div className="flex flex-wrap gap-5 justify-center max-w-4xl mx-auto">
            {skills.tags.map((tag, i) => {
              const logo = TECH_LOGOS[tag];
              return (
                <motion.div
                  key={tag}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.05, type: "spring", stiffness: 200 }}
                  whileHover={{ y: -8, scale: 1.12 }}
                  className="flex flex-col items-center gap-2 group cursor-default"
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 2.5 + (i % 4) * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.15,
                    }}
                    className="w-14 h-14 rounded-2xl glass border border-border flex items-center justify-center overflow-hidden transition-all group-hover:border-opacity-80 group-hover:shadow-lg"
                    style={{
                      boxShadow: `0 0 0 0 ${logo?.color || "var(--accent-color)"}`,
                    }}
                    whileHover={{
                      boxShadow: `0 8px 24px ${logo?.color || "var(--accent-color)"}44`,
                      borderColor: logo?.color || "var(--accent-color)",
                    }}
                  >
                    {logo ? (
                      <div
                        className="w-9 h-9"
                        dangerouslySetInnerHTML={{ __html: logo.svg }}
                      />
                    ) : (
                      <span className="text-lg font-black" style={{ color: "var(--accent-color)" }}>
                        {tag.slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </motion.div>
                  <span
                    className="text-[11px] font-semibold text-muted-foreground group-hover:text-foreground transition-colors"
                    style={{ maxWidth: "64px", textAlign: "center", lineHeight: 1.2 }}
                  >
                    {tag}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
