"use client";

/**
 * TEMPLATE 3: CREATIVE
 * - Bold typography, large decorative elements, split two-column layout
 * - Left sidebar with personal info / skills, right main content
 * - Unique hero with large gradient number tracks, diagonal sections
 */

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Code2, ExternalLink, Mail, Phone, MapPin, Download, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { ResumeData } from "@/types";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useThemeAccent } from "@/components/providers";

/* --------- Creative Hero --------- */
function CreativeHero({ data }: { data: ResumeData }) {
  return (
    <section id="hero" className="relative overflow-hidden min-h-screen flex items-center">
      {/* Big decorative number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[20rem] font-black leading-none opacity-5 select-none pointer-events-none"
        style={{ color: "var(--accent-color)", fontFamily: "'Outfit', sans-serif" }}
      >
        01
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span
              className="inline-block text-xs uppercase tracking-[0.3em] font-bold mb-6 px-4 py-2 rounded-full border"
              style={{
                color: "var(--accent-color)",
                borderColor: "color-mix(in srgb, var(--accent-color) 30%, transparent)",
                background: "color-mix(in srgb, var(--accent-color) 8%, transparent)",
              }}
            >
              Portfolio 2024
            </span>
            <h1
              className="text-6xl sm:text-7xl font-black leading-none mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {data.personal.name.split(" ")[0]}
              <br />
              <span className="gradient-text">{data.personal.name.split(" ")[1]}</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-md leading-relaxed">
              {data.personal.bio}
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04 }}
                className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl text-white font-semibold"
                style={{ background: "var(--accent-color)" }}
              >
                My Work <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <a
                href={data.personal.resumeUrl}
                download
                className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold border border-border glass hover:border-accent transition-colors"
              >
                <Download size={16} /> Resume
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right — skills showcase */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-4"
        >
          {/* Stats ring grid */}
          <div className="grid grid-cols-2 gap-4">
            {data.achievements.map((a, i) => (
              <div key={i} className="glass rounded-2xl p-5 border border-border">
                <p className="text-2xl font-black gradient-text">{a.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{a.description}</p>
              </div>
            ))}
          </div>
          {/* Top 6 skill tags */}
          <div className="flex flex-wrap gap-2">
            {data.skills.tags.slice(0, 8).map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-2 rounded-xl border border-border text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------- Creative Experience --------- */
function CreativeExperience({ experience }: { experience: ResumeData["experience"] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 bg-muted/20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Section label */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              <p
                className="text-xs uppercase tracking-widest font-bold mb-2"
                style={{ color: "var(--accent-color)" }}
              >
                02 /
              </p>
              <h2
                className="text-3xl font-black"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Work<br />History
              </h2>
            </div>
          </div>

          {/* Experience list */}
          <div className="lg:col-span-4 space-y-6">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12 }}
                className="glass rounded-2xl border border-border p-7"
              >
                <div className="flex items-start gap-4">
                  {/* Order number */}
                  <span
                    className="text-4xl font-black opacity-20 select-none tabular-nums"
                    style={{ color: "var(--accent-color)", fontFamily: "'Outfit', sans-serif" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className="text-lg font-bold">{exp.role}</h3>
                      {exp.current && (
                        <span className="text-xs px-2 py-0.5 rounded-full text-white font-semibold" style={{ background: "var(--accent-color)" }}>
                          Current
                        </span>
                      )}
                    </div>
                    <p className="font-semibold mb-1" style={{ color: "var(--accent-color)" }}>{exp.company}</p>
                    <p className="text-xs text-muted-foreground mb-4">
                      {formatDate(exp.startDate)} – {formatDate(exp.endDate)} · {exp.location}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span key={t} className="text-xs px-3 py-1.5 rounded-xl bg-muted text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------- Creative Projects --------- */
function CreativeProjects({ projects }: { projects: ResumeData["projects"] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [, setHoveredId] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-widest font-bold mb-2" style={{ color: "var(--accent-color)" }}>03 /</p>
            <h2 className="text-4xl font-black" style={{ fontFamily: "'Outfit', sans-serif" }}>Selected Projects</h2>
          </div>
        </div>

        <div className="space-y-px">
          {projects.filter(p => p.featured).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              onHoverStart={() => setHoveredId(p.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group border-b border-border py-8 flex items-center justify-between gap-6 cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <span
                  className="text-2xl font-black tabular-nums opacity-30 group-hover:opacity-100 transition-all"
                  style={{ color: "var(--accent-color)", fontFamily: "'Outfit', sans-serif" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-bold group-hover:gradient-text transition-all">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="hidden md:flex gap-2">
                  {p.tags.slice(0, 3).map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground">{t}</span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-border hover:border-accent text-muted-foreground hover:text-foreground transition-all"><Code2 size={16} /></a>
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg border border-border hover:border-accent text-muted-foreground hover:text-foreground transition-all"><ExternalLink size={16} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



/* --------- Creative Contact --------- */
function CreativeContact({ personal }: { personal: ResumeData["personal"] }) {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-widest font-bold mb-4" style={{ color: "var(--accent-color)" }}>05 / Let&apos;s Connect</p>
        <h2 className="text-5xl sm:text-7xl font-black mb-8" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Got a project?<br />
          <span className="gradient-text">Let&apos;s talk.</span>
        </h2>
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-semibold text-lg"
            style={{ background: "var(--accent-color)" }}
          >
            <Mail size={20} /> {personal.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-6 justify-center text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><Phone size={14} />{personal.phone}</span>
          <span className="flex items-center gap-2"><MapPin size={14} />{personal.location}</span>
        </div>
      </div>
    </section>
  );
}

/* --------- Creative Navbar --------- */
function CreativeNavbar({ personal }: { personal: ResumeData["personal"] }) {
  const { theme, setTheme } = useTheme();
  // accent is only read here for the CSS variable; no setter needed
  useThemeAccent();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-heavy border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-black text-lg" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {personal.name.split(" ").map(w => w[0]).join("")}
          <span style={{ color: "var(--accent-color)" }}>.</span>
        </span>
        <div className="flex gap-1">
          {[
            { href: "#experience", label: "Work" },
            { href: "#projects", label: "Projects" },
            { href: "#contact", label: "Contact" },
          ].map((l) => (
            <a key={l.href} href={l.href} className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href={personal.resumeUrl}
            download
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white"
            style={{ background: "var(--accent-color)" }}
          >
            <Download size={13} /> CV
          </a>
        </div>
      </div>
    </nav>
  );
}

export function CreativeTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="pt-16">
      <CreativeNavbar personal={data.personal} />
      <CreativeHero data={data} />
      <CreativeExperience experience={data.experience} />
      <CreativeProjects projects={data.projects} />

      <CreativeContact personal={data.personal} />
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {data.personal.name} · Built with passion
      </footer>
    </div>
  );
}
