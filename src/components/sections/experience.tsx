"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { formatDate, getDuration } from "@/lib/utils";
import type { Experience as ExperienceType } from "@/types";

interface ExperienceProps {
  experience: ExperienceType[];
}

export function Experience({ experience }: ExperienceProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedId, setExpandedId] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <section id="experience" className="py-24 sm:py-32" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent-color)" }}>
            Work History
          </p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            My <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-16 h-1 rounded-full mx-auto" style={{ background: "var(--accent-color)" }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connector line */}
          <div
            className="absolute left-6 sm:left-8 top-0 bottom-0 w-px"
            style={{ background: "color-mix(in srgb, var(--accent-color) 30%, transparent)" }}
          />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15 }}
                className="relative pl-16 sm:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-3 sm:left-4 top-6 w-6 h-6 rounded-full border-2 flex items-center justify-center"
                  style={{
                    borderColor: "var(--accent-color)",
                    background: exp.current
                      ? "var(--accent-color)"
                      : "hsl(var(--background))",
                  }}
                >
                  {exp.current && (
                    <span className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>

                {/* Card */}
                <div
                  className={`glass rounded-2xl border border-border overflow-hidden hover-card transition-all cursor-pointer ${
                    expandedId === exp.id ? "border-accent" : ""
                  }`}
                  style={expandedId === exp.id ? { borderColor: "color-mix(in srgb, var(--accent-color) 50%, transparent)" } : {}}
                  onClick={() =>
                    setExpandedId(expandedId === exp.id ? null : exp.id)
                  }
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Role & Current badge */}
                        <div className="flex items-center gap-3 flex-wrap mb-1">
                          <h3 className="text-lg font-bold">{exp.role}</h3>
                          {exp.current && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full text-white font-medium"
                              style={{ background: "var(--accent-color)" }}
                            >
                              Current
                            </span>
                          )}
                        </div>
                        {/* Company */}
                        <p className="font-semibold" style={{ color: "var(--accent-color)" }}>
                          {exp.company}
                        </p>
                        {/* Meta */}
                        <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {formatDate(exp.startDate)} – {formatDate(exp.endDate)} ·{" "}
                            {getDuration(exp.startDate, exp.endDate)}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-muted">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                      <div className="text-muted-foreground mt-1">
                        {expandedId === exp.id ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded content */}
                  <motion.div
                    initial={false}
                    animate={{ height: expandedId === exp.id ? "auto" : 0, opacity: expandedId === exp.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-border pt-4">
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      <ul className="space-y-2 mb-5">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="flex gap-3 text-sm">
                            <span
                              className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ background: "var(--accent-color)" }}
                            />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-3 py-1.5 rounded-xl border border-border font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
