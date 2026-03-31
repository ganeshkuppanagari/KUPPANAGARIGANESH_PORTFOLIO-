"use client";

/**
 * TEMPLATE 2: MINIMAL
 * - Clean, distraction-free, focus on content
 * - Fewer decorative elements, monochromatic palette
 * - Shows: Hero, Skills (tags only), Experience, Projects, Contact
 */

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, ExternalLink, MapPin, Mail, Download, ArrowRight, Calendar } from "lucide-react";
import { formatDate, getDuration } from "@/lib/utils";
import type { ResumeData } from "@/types";

interface MinimalTemplateProps {
  data: ResumeData;
}

function MinimalNav({ personal }: { personal: ResumeData["personal"] }) {
  return (
    <nav className="max-w-3xl mx-auto px-6 py-8 flex items-center justify-between">
      <span className="font-black text-xl" style={{ fontFamily: "'Outfit', sans-serif" }}>
        {personal.name.split(" ")[0]}
        <span className="gradient-text">.</span>
      </span>
      <div className="flex gap-4 text-sm text-muted-foreground">
        {["experience", "projects", "contact"].map((s) => (
          <a key={s} href={`#${s}`} className="capitalize hover:text-foreground transition-colors">
            {s}
          </a>
        ))}
      </div>
    </nav>
  );
}

function MinimalHero({ personal, social }: { personal: ResumeData["personal"]; social: ResumeData["social"] }) {
  return (
    <section id="hero" className="max-w-3xl mx-auto px-6 py-20">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-sm text-muted-foreground mb-3"
        style={{ color: "var(--accent-color)" }}
      >
        👋 Hello world, I&apos;m
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-5xl sm:text-6xl font-black mb-4"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {personal.name}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-muted-foreground mb-4"
      >
        {personal.title}
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-muted-foreground max-w-lg mb-8 leading-relaxed"
      >
        {personal.bio}
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap gap-3"
      >
        <a
          href="#contact"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold"
          style={{ background: "var(--accent-color)" }}
        >
          Hire Me <ArrowRight size={14} />
        </a>
        <a
          href={personal.resumeUrl}
          download
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border border-border hover:border-accent transition-colors"
        >
          <Download size={14} /> Resume
        </a>
        <div className="flex items-center gap-2 ml-1">
          {social.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-3 py-2 rounded-xl border border-border text-muted-foreground hover:text-foreground transition-colors"
            >
              {s.platform}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function MinimalSkills({ skills }: { skills: ResumeData["skills"] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="skills" className="max-w-3xl mx-auto px-6 py-16 border-t border-border" ref={ref}>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6"
      >
        Skills
      </motion.h2>
      <div className="flex flex-wrap gap-2">
        {skills.tags.map((tag, i) => (
          <motion.span
            key={tag}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: i * 0.04 }}
            className="text-sm px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:border-accent hover:text-foreground transition-colors"
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </section>
  );
}

function MinimalExperience({ experience }: { experience: ResumeData["experience"] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="experience" className="max-w-3xl mx-auto px-6 py-16 border-t border-border" ref={ref}>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8"
      >
        Experience
      </motion.h2>
      <div className="space-y-10">
        {experience.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
              <div>
                <h3 className="font-bold">{exp.role}</h3>
                <p className="text-sm" style={{ color: "var(--accent-color)" }}>{exp.company}</p>
              </div>
              <span className="text-xs text-muted-foreground flex items-center gap-1 sm:mt-1">
                <Calendar size={11} />
                {formatDate(exp.startDate)} – {formatDate(exp.endDate)} · {getDuration(exp.startDate, exp.endDate)}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{exp.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {exp.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function MinimalProjects({ projects }: { projects: ResumeData["projects"] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <section id="projects" className="max-w-3xl mx-auto px-6 py-16 border-t border-border" ref={ref}>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8"
      >
        Projects
      </motion.h2>
      <div className="space-y-6">
        {projects.filter((p) => p.featured).map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1 }}
            className="group border border-border rounded-xl p-5 hover:border-accent transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-bold">{p.title}</h3>
              <div className="flex gap-2 ml-2">
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground"><Code2 size={16} /></a>
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground"><ExternalLink size={16} /></a>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{p.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function MinimalContact({ personal }: { personal: ResumeData["personal"] }) {
  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-16 border-t border-border">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Contact</h2>
      <p className="text-muted-foreground mb-6">
        I&apos;m open to new opportunities. Reach out anytime.
      </p>
      <div className="flex flex-wrap gap-4">
        <a href={`mailto:${personal.email}`} className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
          <Mail size={15} style={{ color: "var(--accent-color)" }} /> {personal.email}
        </a>
        <a href={personal.website} className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
          <ExternalLink size={15} style={{ color: "var(--accent-color)" }} /> {personal.website.replace("https://", "")}
        </a>
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={15} style={{ color: "var(--accent-color)" }} /> {personal.location}
        </span>
      </div>
    </section>
  );
}

export function MinimalTemplate({ data }: MinimalTemplateProps) {
  return (
    <div className="min-h-screen">
      <MinimalNav personal={data.personal} />
      <MinimalHero personal={data.personal} social={data.social} />
      <MinimalSkills skills={data.skills} />
      <MinimalExperience experience={data.experience} />
      <MinimalProjects projects={data.projects} />
      <MinimalContact personal={data.personal} />
      <footer className="max-w-3xl mx-auto px-6 py-8 border-t border-border">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {data.personal.name}
        </p>
      </footer>
    </div>
  );
}
