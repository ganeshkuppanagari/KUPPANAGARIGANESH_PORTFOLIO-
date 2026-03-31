"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { Personal, Achievement, Education } from "@/types";

interface AboutProps {
  personal: Personal;
  achievements: Achievement[];
  education: Education[];
}

export function About({ personal, achievements, education }: AboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 sm:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent-color)" }}>
            About Me
          </p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Passionate about{" "}
            <span className="gradient-text">great products</span>
          </h2>
          <div className="w-16 h-1 rounded-full mx-auto" style={{ background: "var(--accent-color)" }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Avatar + decoration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative inline-block">
              {/* Decorative squares */}
              <div
                className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl opacity-20 blur-sm"
                style={{ background: "var(--accent-color)" }}
              />
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl opacity-10 blur-md"
                style={{ background: "var(--accent-color)" }}
              />
              {/* Profile Photo */}
              <div
                className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-2"
                style={{ borderColor: "color-mix(in srgb, var(--accent-color) 40%, transparent)" }}
              >
                {personal.avatar && personal.avatar !== "/avatar.jpg" ? (
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center text-7xl font-black text-white"
                    style={{ background: "linear-gradient(135deg, var(--accent-color), color-mix(in srgb, var(--accent-color) 60%, #000))" }}
                  >
                    {personal.name.split(" ").map((w: string) => w[0]).join("").slice(0,2).toUpperCase()}
                  </div>
                )}
              </div>
              {/* Experience badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.7, type: "spring" }}
                className="absolute -bottom-6 -left-8 glass-heavy rounded-2xl px-4 py-3 border border-border"
              >
                <p className="text-2xl font-black" style={{ color: "var(--accent-color)" }}>6+</p>
                <p className="text-xs text-muted-foreground">Years of Experience</p>
              </motion.div>
              {/* Projects badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.9, type: "spring" }}
                className="absolute -top-6 -right-8 glass-heavy rounded-2xl px-4 py-3 border border-border"
              >
                <p className="text-2xl font-black" style={{ color: "var(--accent-color)" }}>50+</p>
                <p className="text-xs text-muted-foreground">Projects Shipped</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-4">Hi, I&apos;m {personal.name.split(" ")[0]} 👋</h3>
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              {personal.bio}
            </p>

            {/* Education */}
            {education.map((edu) => (
              <div
                key={edu.school}
                className="glass rounded-2xl p-4 border border-border mb-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-sm text-muted-foreground">{edu.school}</p>
                    <p className="text-xs text-muted-foreground mt-1">{edu.description}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm font-semibold" style={{ color: "var(--accent-color)" }}>
                      GPA {edu.gpa}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {edu.startDate} – {edu.endDate}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90"
                style={{ background: "var(--accent-color)" }}
              >
                Let&apos;s Talk
              </a>
              <a
                href="#projects"
                className="px-6 py-2.5 rounded-xl font-semibold text-sm border border-border hover:border-accent transition-colors"
              >
                My Work →
              </a>
            </div>
          </motion.div>
        </div>

        {/* Achievement stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="glass rounded-2xl p-6 border border-border text-center hover-card"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <p className="text-2xl font-black mb-1" style={{ color: "var(--accent-color)" }}>
                {item.title}
              </p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
