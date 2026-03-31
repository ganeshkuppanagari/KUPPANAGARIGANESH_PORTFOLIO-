"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Code2, ExternalLink, Star, GitFork } from "lucide-react";
import type { Project } from "@/types";

interface ProjectsProps {
  projects: Project[];
}

// Get unique categories from projects
function getCategories(projects: Project[]): string[] {
  const cats = Array.from(new Set(projects.map((p) => p.category)));
  return ["All", ...cats];
}

// Color palette for project cards
const CARD_GRADIENTS = [
  "from-violet-500/20 to-purple-600/10",
  "from-blue-500/20 to-cyan-500/10",
  "from-emerald-500/20 to-teal-500/10",
  "from-rose-500/20 to-pink-500/10",
  "from-orange-500/20 to-amber-500/10",
  "from-indigo-500/20 to-blue-500/10",
];

export function Projects({ projects }: ProjectsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const categories = getCategories(projects);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-muted/20" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: "var(--accent-color)" }}>
            Selected Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 rounded-full mx-auto" style={{ background: "var(--accent-color)" }} />
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeCategory === cat
                  ? "text-white border-transparent"
                  : "border-border text-muted-foreground hover:text-foreground glass"
              }`}
              style={
                activeCategory === cat
                  ? { background: "var(--accent-color)" }
                  : {}
              }
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ delay: i * 0.1 }}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              className={`glass rounded-2xl border border-border overflow-hidden hover-card flex flex-col ${
                project.featured ? "ring-2" : ""
              }`}
              style={
                project.featured
                  ? { boxShadow: `0 0 0 2px color-mix(in srgb, var(--accent-color) 40%, transparent)` }
                  : {}
              }
            >
              {/* Project image / gradient header */}
              <div
                className={`relative h-44 bg-gradient-to-br ${CARD_GRADIENTS[i % CARD_GRADIENTS.length]} flex items-center justify-center overflow-hidden`}
              >
                {project.featured && (
                  <span
                    className="absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full text-white font-semibold"
                    style={{ background: "var(--accent-color)" }}
                  >
                    Featured
                  </span>
                )}
                <span className="text-5xl font-black opacity-30">
                  {project.title.slice(0, 2)}
                </span>

                {/* Hover overlay with links */}
                <motion.div
                  animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Code2 size={20} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={20} />
                  </a>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-base leading-tight">{project.title}</h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full ml-2 flex-shrink-0"
                    style={{
                      background: "color-mix(in srgb, var(--accent-color) 15%, transparent)",
                      color: "var(--accent-color)",
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-lg bg-muted text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats + links */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star size={12} className="text-yellow-400" />
                      {project.stats.stars.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} />
                      {project.stats.forks}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    >
                      <Code2 size={15} />
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
