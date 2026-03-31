"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Calendar } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Certification } from "@/types";

interface CertificationsProps {
  certifications: Certification[];
}

export function Certifications({ certifications }: CertificationsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 sm:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent-color)" }}>
            Credentials
          </p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Certifications &{" "}
            <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-16 h-1 rounded-full mx-auto" style={{ background: "var(--accent-color)" }} />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 border border-border flex flex-col gap-4 hover:border-accent group"
              style={{ "--hover-accent": "var(--accent-color)" } as React.CSSProperties}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                style={{ background: "color-mix(in srgb, var(--accent-color) 15%, transparent)" }}
              >
                {cert.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm leading-snug mb-1">{cert.title}</h3>
                <p className="text-sm font-medium" style={{ color: "var(--accent-color)" }}>
                  {cert.issuer}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar size={11} />
                  {formatDate(cert.date)}
                </span>
                <ExternalLink
                  size={14}
                  className="text-muted-foreground group-hover:text-foreground transition-colors"
                />
              </div>
              <div className="text-xs text-muted-foreground font-mono truncate">
                ID: {cert.credentialId}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
