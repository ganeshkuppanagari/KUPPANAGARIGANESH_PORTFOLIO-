"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import type { ResumeData, Experience, Project, Certification, Achievement, Education, BlogPost, SocialLink, SkillCategory, Skill } from "@/types";

// ─── Constants ─────────────────────────────────────────────────────────────────
const ADMIN_ID = "KGANESHREDDY";
const ADMIN_PASSWORD = "Kuppanagari345";

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, type, onClose }: { message: string; type: "success" | "error"; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className={`admin-toast ${type === "success" ? "toast-success" : "toast-error"}`}>
      <span>{type === "success" ? "✓" : "✕"}</span>
      {message}
    </div>
  );
}

// ─── Password Gate ─────────────────────────────────────────────────────────────
function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [userId, setUserId] = useState("");
  const [pwd, setPwd] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userId === ADMIN_ID && pwd === ADMIN_PASSWORD) {
      sessionStorage.setItem("admin_auth", "true");
      onUnlock();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setPwd("");
    }
  };

  return (
    <div className="admin-gate">
      <div className={`admin-gate-card ${shake ? "shake" : ""}`}>
        <div className="admin-gate-icon">⚙</div>
        <h1 className="admin-gate-title">Admin Panel</h1>
        <p className="admin-gate-sub">Resume Manager — Secure Access</p>
        <form onSubmit={submit} className="admin-gate-form">
          <div className="admin-field">
            <label className="admin-label">User ID</label>
            <input
              className={`admin-input ${error ? "input-error" : ""}`}
              type="text"
              value={userId}
              onChange={(e) => { setUserId(e.target.value); setError(false); }}
              placeholder="Enter admin ID"
              autoFocus
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Password</label>
            <input
              className={`admin-input ${error ? "input-error" : ""}`}
              type="password"
              value={pwd}
              onChange={(e) => { setPwd(e.target.value); setError(false); }}
              placeholder="Enter admin password"
            />
            {error && <p className="admin-gate-error">Incorrect ID or password. Please try again.</p>}
          </div>
          <button type="submit" className="admin-action-btn primary" style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}>
            🔓 Unlock Admin Panel
          </button>
        </form>
        <a href="/" className="admin-gate-back">← Back to Portfolio</a>
      </div>
    </div>
  );
}

// ─── Section Wrapper ──────────────────────────────────────────────────────────
function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <span className="admin-section-icon">{icon}</span>
        <h2 className="admin-section-title">{title}</h2>
      </div>
      <div className="admin-section-body">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="admin-field">
      <label className="admin-label">{label}</label>
      {children}
    </div>
  );
}

// ─── Photo Upload Frame ────────────────────────────────────────────────────────
function PhotoFrame({ currentUrl, onUpload }: { currentUrl: string; onUpload: (url: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentUrl);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploading(true);
    // Create local preview immediately
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setPreview(dataUrl);
      onUpload(dataUrl);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="photo-frame-wrapper">
      <p className="admin-label" style={{ marginBottom: "12px" }}>📸 Profile Photo</p>
      <div className="photo-frame-outer">
        <div
          className="photo-frame"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileRef.current?.click()}
        >
          {preview && preview !== "/avatar.jpg" ? (
            <img src={preview} alt="Profile" className="photo-frame-img" />
          ) : (
            <div className="photo-frame-placeholder">
              <span className="photo-frame-icon">📷</span>
              <span>Click or drag to upload photo</span>
            </div>
          )}
          {uploading && <div className="photo-frame-overlay">Uploading...</div>}
          <div className="photo-frame-edit-badge">✏ Edit</div>
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
      <p style={{ fontSize: "11px", color: "#64748b", marginTop: "8px", textAlign: "center" }}>
        JPG, PNG, WebP supported • Drag & drop or click
      </p>
      <div style={{ marginTop: "10px" }}>
        <Field label="Or enter image URL directly">
          <input
            className="admin-input"
            value={currentUrl}
            onChange={(e) => { setPreview(e.target.value); onUpload(e.target.value); }}
            placeholder="https://example.com/photo.jpg or /avatar.jpg"
          />
        </Field>
      </div>
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────
export default function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [data, setData] = useState<ResumeData | null>(null);
  const [activeTab, setActiveTab] = useState("personal");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [loading, setLoading] = useState(true);

  const showToast = (message: string, type: "success" | "error") => setToast({ message, type });
  const hideToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    const authed = sessionStorage.getItem("admin_auth") === "true";
    setAuth(authed);
    if (authed) {
      fetch("/api/resume")
        .then((r) => r.json())
        .then((d) => { setData(d); setLoading(false); })
        .catch(() => { showToast("Failed to load data", "error"); setLoading(false); });
    } else {
      setLoading(false);
    }
  }, []);

  const handleUnlock = () => {
    setAuth(true);
    setLoading(true);
    fetch("/api/resume")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => { showToast("Failed to load data", "error"); setLoading(false); });
  };

  const save = async () => {
    if (!data) return;
    setSaving(true);
    try {
      const r = await fetch("/api/resume", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await r.json();
      if (result.success) showToast("✓ Changes saved! Refresh portfolio to see updates.", "success");
      else showToast("Failed to save", "error");
    } catch {
      showToast("Network error", "error");
    }
    setSaving(false);
  };

  const update = (path: string[], value: unknown) => {
    setData((prev) => {
      if (!prev) return prev;
      const next = JSON.parse(JSON.stringify(prev)) as ResumeData;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let cur: any = next;
      for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]];
      cur[path[path.length - 1]] = value;
      return next;
    });
  };

  const TABS = [
    { id: "personal", label: "Personal", icon: "👤" },
    { id: "social", label: "Social Links", icon: "🔗" },
    { id: "skills", label: "Skills", icon: "⚡" },
    { id: "experience", label: "Experience", icon: "💼" },
    { id: "projects", label: "Projects", icon: "🚀" },
    { id: "certifications", label: "Certifications", icon: "🏆" },
    { id: "achievements", label: "Achievements", icon: "⭐" },
    { id: "education", label: "Education", icon: "🎓" },
    { id: "blog", label: "Blog Posts", icon: "📝" },
  ];

  if (!auth) return <PasswordGate onUnlock={handleUnlock} />;

  if (loading) return (
    <div className="admin-loading">
      <div className="admin-spinner" />
      <p>Loading resume data...</p>
    </div>
  );
  if (!data) return <div className="admin-loading"><p style={{ color: "#f87171" }}>Failed to load data.</p></div>;

  return (
    <div className="admin-root">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <span className="admin-logo-icon">⚙</span>
          <div>
            <p className="admin-logo-title">Admin Panel</p>
            <p className="admin-logo-sub">Resume Manager</p>
          </div>
        </div>
        <nav className="admin-nav">
          {TABS.map((tab) => (
            <button key={tab.id} className={`admin-nav-item ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <a href="/" target="_blank" className="admin-preview-btn">👁 View Portfolio</a>
          <button
            className="admin-preview-btn"
            style={{ marginTop: "8px", background: "rgba(239,68,68,0.08)", borderColor: "rgba(239,68,68,0.2)", color: "#f87171", cursor: "pointer" }}
            onClick={() => { sessionStorage.removeItem("admin_auth"); window.location.reload(); }}
          >
            🔒 Lock Panel
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Top Bar */}
        <header className="admin-header">
          <div>
            <h1 className="admin-header-title">{TABS.find((t) => t.id === activeTab)?.icon} {TABS.find((t) => t.id === activeTab)?.label}</h1>
            <p className="admin-header-sub">Edit your resume details below</p>
          </div>
          <div className="admin-header-actions">
            <a href="/" target="_blank" className="admin-action-btn secondary">👁 Preview</a>
            <button className="admin-action-btn primary" onClick={save} disabled={saving}>
              {saving ? "Saving..." : "💾 Save Changes"}
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="admin-content">

          {/* ── PERSONAL ── */}
          {activeTab === "personal" && (
            <Section title="Personal Information" icon="👤">
              {/* Photo Frame */}
              <PhotoFrame
                currentUrl={data.personal.avatar}
                onUpload={(url) => update(["personal", "avatar"], url)}
              />

              <div className="admin-grid-2">
                <Field label="Full Name"><input className="admin-input" value={data.personal.name} onChange={(e) => update(["personal", "name"], e.target.value)} /></Field>
                <Field label="Title / Role"><input className="admin-input" value={data.personal.title} onChange={(e) => update(["personal", "title"], e.target.value)} /></Field>
                <Field label="Email"><input className="admin-input" type="email" value={data.personal.email} onChange={(e) => update(["personal", "email"], e.target.value)} /></Field>
                <Field label="Phone"><input className="admin-input" value={data.personal.phone} onChange={(e) => update(["personal", "phone"], e.target.value)} /></Field>
                <Field label="Location"><input className="admin-input" value={data.personal.location} onChange={(e) => update(["personal", "location"], e.target.value)} /></Field>
                <Field label="Website URL"><input className="admin-input" value={data.personal.website} onChange={(e) => update(["personal", "website"], e.target.value)} /></Field>
              </div>
              <Field label="Resume PDF Path">
                <input className="admin-input" value={data.personal.resumeUrl} onChange={(e) => update(["personal", "resumeUrl"], e.target.value)} placeholder="/resume.pdf" />
              </Field>
              <Field label="Tagline"><input className="admin-input" value={data.personal.tagline} onChange={(e) => update(["personal", "tagline"], e.target.value)} /></Field>
              <Field label="Short Bio"><input className="admin-input" value={data.personal.shortBio} onChange={(e) => update(["personal", "shortBio"], e.target.value)} /></Field>
              <Field label="Full Bio">
                <textarea className="admin-textarea" rows={5} value={data.personal.bio} onChange={(e) => update(["personal", "bio"], e.target.value)} />
              </Field>
              <div className="admin-resume-download">
                <p className="admin-label">📥 Download Resume</p>
                <a href={data.personal.resumeUrl} download className="admin-action-btn primary" style={{ display: "inline-flex", textDecoration: "none" }}>
                  ⬇ Download Resume PDF
                </a>
                <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "6px" }}>Place your PDF in <code>/public</code> folder, e.g. <code>/resume.pdf</code></p>
              </div>
            </Section>
          )}

          {/* ── SOCIAL ── */}
          {activeTab === "social" && (
            <Section title="Social Links" icon="🔗">
              {data.social.map((s: SocialLink, i: number) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-badge">{s.platform}</span>
                    <button className="admin-delete-btn" onClick={() => update(["social"], data.social.filter((_: SocialLink, idx: number) => idx !== i))}>✕ Remove</button>
                  </div>
                  <div className="admin-grid-3">
                    <Field label="Platform"><input className="admin-input" value={s.platform} onChange={(e) => update(["social", String(i), "platform"], e.target.value)} /></Field>
                    <Field label="URL"><input className="admin-input" value={s.url} onChange={(e) => update(["social", String(i), "url"], e.target.value)} /></Field>
                    <Field label="Handle"><input className="admin-input" value={s.handle} onChange={(e) => update(["social", String(i), "handle"], e.target.value)} /></Field>
                  </div>
                </div>
              ))}
              <button className="admin-add-btn" onClick={() => update(["social"], [...data.social, { platform: "GitHub", url: "", handle: "@username" }])}>+ Add Social Link</button>
            </Section>
          )}

          {/* ── SKILLS ── */}
          {activeTab === "skills" && (
            <Section title="Skills" icon="⚡">
              <Field label="Skill Tags — Also Experienced With (comma-separated)">
                <input className="admin-input" value={data.skills.tags.join(", ")} onChange={(e) => update(["skills", "tags"], e.target.value.split(",").map((t: string) => t.trim()).filter(Boolean))} />
              </Field>
              {data.skills.categories.map((cat: SkillCategory, ci: number) => (
                <div key={ci} className="admin-card" style={{ marginTop: "16px" }}>
                  <div className="admin-card-header">
                    <span className="admin-badge">{cat.name}</span>
                    <button className="admin-delete-btn" onClick={() => update(["skills", "categories"], data.skills.categories.filter((_: SkillCategory, idx: number) => idx !== ci))}>✕ Remove Category</button>
                  </div>
                  <div className="admin-grid-2" style={{ marginBottom: "12px" }}>
                    <Field label="Category Name"><input className="admin-input" value={cat.name} onChange={(e) => update(["skills", "categories", String(ci), "name"], e.target.value)} /></Field>
                    <Field label="Icon (Lucide name)"><input className="admin-input" value={cat.icon} onChange={(e) => update(["skills", "categories", String(ci), "icon"], e.target.value)} /></Field>
                  </div>
                  <p className="admin-label" style={{ marginBottom: "8px" }}>Skills in this category:</p>
                  {cat.skills.map((skill: Skill, si: number) => (
                    <div key={si} className="admin-skill-row">
                      <input className="admin-input" placeholder="Skill name" value={skill.name} onChange={(e) => update(["skills", "categories", String(ci), "skills", String(si), "name"], e.target.value)} />
                      <div className="admin-skill-level">
                        <input type="range" min="0" max="100" value={skill.level} onChange={(e) => update(["skills", "categories", String(ci), "skills", String(si), "level"], Number(e.target.value))} className="admin-range" />
                        <span className="admin-level-badge">{skill.level}%</span>
                      </div>
                      <button className="admin-delete-btn" onClick={() => update(["skills", "categories", String(ci), "skills"], cat.skills.filter((_: Skill, idx: number) => idx !== si))}>✕</button>
                    </div>
                  ))}
                  <button className="admin-add-btn" style={{ marginTop: "8px" }} onClick={() => update(["skills", "categories", String(ci), "skills"], [...cat.skills, { name: "", level: 50 }])}>+ Add Skill</button>
                </div>
              ))}
              <button className="admin-add-btn" style={{ marginTop: "16px" }} onClick={() => update(["skills", "categories"], [...data.skills.categories, { name: "New Category", icon: "Code", skills: [] }])}>+ Add Category</button>
            </Section>
          )}

          {/* ── EXPERIENCE ── */}
          {activeTab === "experience" && (
            <Section title="Work Experience" icon="💼">
              {data.experience.map((exp: Experience, i: number) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-badge">{exp.company} — {exp.role}</span>
                    <button className="admin-delete-btn" onClick={() => update(["experience"], data.experience.filter((_: Experience, idx: number) => idx !== i))}>✕ Remove</button>
                  </div>
                  <div className="admin-grid-2">
                    <Field label="Company"><input className="admin-input" value={exp.company} onChange={(e) => update(["experience", String(i), "company"], e.target.value)} /></Field>
                    <Field label="Role"><input className="admin-input" value={exp.role} onChange={(e) => update(["experience", String(i), "role"], e.target.value)} /></Field>
                    <Field label="Type (Full-time / Contract)"><input className="admin-input" value={exp.type} onChange={(e) => update(["experience", String(i), "type"], e.target.value)} /></Field>
                    <Field label="Location"><input className="admin-input" value={exp.location} onChange={(e) => update(["experience", String(i), "location"], e.target.value)} /></Field>
                    <Field label="Start Date (YYYY-MM)"><input className="admin-input" value={exp.startDate} onChange={(e) => update(["experience", String(i), "startDate"], e.target.value)} /></Field>
                    <Field label="End Date (blank = current)"><input className="admin-input" value={exp.endDate ?? ""} onChange={(e) => update(["experience", String(i), "endDate"], e.target.value || null)} /></Field>
                  </div>
                  <div className="admin-checkbox-row">
                    <input type="checkbox" id={`cur-${i}`} checked={exp.current} onChange={(e) => update(["experience", String(i), "current"], e.target.checked)} className="admin-checkbox" />
                    <label htmlFor={`cur-${i}`} className="admin-label" style={{ marginBottom: 0 }}>Currently working here</label>
                  </div>
                  <Field label="Description">
                    <textarea className="admin-textarea" rows={3} value={exp.description} onChange={(e) => update(["experience", String(i), "description"], e.target.value)} />
                  </Field>
                  <Field label="Highlights (one per line)">
                    <textarea className="admin-textarea" rows={4} value={exp.highlights.join("\n")} onChange={(e) => update(["experience", String(i), "highlights"], e.target.value.split("\n").filter(Boolean))} />
                  </Field>
                  <Field label="Tech Stack (comma-separated)">
                    <input className="admin-input" value={exp.tech.join(", ")} onChange={(e) => update(["experience", String(i), "tech"], e.target.value.split(",").map((t: string) => t.trim()).filter(Boolean))} />
                  </Field>
                </div>
              ))}
              <button className="admin-add-btn" onClick={() => update(["experience"], [...data.experience, { id: `exp${Date.now()}`, company: "", logo: "", role: "", type: "Full-time", location: "", startDate: "", endDate: null, current: false, description: "", highlights: [], tech: [] }])}>+ Add Experience</button>
            </Section>
          )}

          {/* ── PROJECTS ── */}
          {activeTab === "projects" && (
            <Section title="Projects" icon="🚀">
              {data.projects.map((proj: Project, i: number) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-badge">{proj.title}</span>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <label className="admin-featured-toggle">
                        <input type="checkbox" checked={proj.featured} onChange={(e) => update(["projects", String(i), "featured"], e.target.checked)} />
                        <span>⭐ Featured</span>
                      </label>
                      <button className="admin-delete-btn" onClick={() => update(["projects"], data.projects.filter((_: Project, idx: number) => idx !== i))}>✕ Remove</button>
                    </div>
                  </div>
                  <div className="admin-grid-2">
                    <Field label="Title"><input className="admin-input" value={proj.title} onChange={(e) => update(["projects", String(i), "title"], e.target.value)} /></Field>
                    <Field label="Category"><input className="admin-input" value={proj.category} onChange={(e) => update(["projects", String(i), "category"], e.target.value)} /></Field>
                    <Field label="GitHub URL"><input className="admin-input" value={proj.github} onChange={(e) => update(["projects", String(i), "github"], e.target.value)} /></Field>
                    <Field label="Live URL"><input className="admin-input" value={proj.live} onChange={(e) => update(["projects", String(i), "live"], e.target.value)} /></Field>
                    <Field label="Stars"><input className="admin-input" type="number" value={proj.stats.stars} onChange={(e) => update(["projects", String(i), "stats", "stars"], Number(e.target.value))} /></Field>
                    <Field label="Forks"><input className="admin-input" type="number" value={proj.stats.forks} onChange={(e) => update(["projects", String(i), "stats", "forks"], Number(e.target.value))} /></Field>
                  </div>
                  <Field label="Short Description">
                    <textarea className="admin-textarea" rows={2} value={proj.description} onChange={(e) => update(["projects", String(i), "description"], e.target.value)} />
                  </Field>
                  <Field label="Long Description">
                    <textarea className="admin-textarea" rows={3} value={proj.longDescription} onChange={(e) => update(["projects", String(i), "longDescription"], e.target.value)} />
                  </Field>
                  <Field label="Tags (comma-separated)">
                    <input className="admin-input" value={proj.tags.join(", ")} onChange={(e) => update(["projects", String(i), "tags"], e.target.value.split(",").map((t: string) => t.trim()).filter(Boolean))} />
                  </Field>
                </div>
              ))}
              <button className="admin-add-btn" onClick={() => update(["projects"], [...data.projects, { id: `proj${Date.now()}`, title: "", category: "", description: "", longDescription: "", image: "", tags: [], github: "", live: "", featured: false, stats: { stars: 0, forks: 0 } }])}>+ Add Project</button>
            </Section>
          )}

          {/* ── CERTIFICATIONS ── */}
          {activeTab === "certifications" && (
            <Section title="Certifications" icon="🏆">
              {data.certifications.map((cert: Certification, i: number) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-badge">{cert.icon} {cert.title}</span>
                    <button className="admin-delete-btn" onClick={() => update(["certifications"], data.certifications.filter((_: Certification, idx: number) => idx !== i))}>✕ Remove</button>
                  </div>
                  <div className="admin-grid-2">
                    <Field label="Title"><input className="admin-input" value={cert.title} onChange={(e) => update(["certifications", String(i), "title"], e.target.value)} /></Field>
                    <Field label="Issuer"><input className="admin-input" value={cert.issuer} onChange={(e) => update(["certifications", String(i), "issuer"], e.target.value)} /></Field>
                    <Field label="Date (YYYY-MM)"><input className="admin-input" value={cert.date} onChange={(e) => update(["certifications", String(i), "date"], e.target.value)} /></Field>
                    <Field label="Credential ID"><input className="admin-input" value={cert.credentialId} onChange={(e) => update(["certifications", String(i), "credentialId"], e.target.value)} /></Field>
                    <Field label="URL"><input className="admin-input" value={cert.url} onChange={(e) => update(["certifications", String(i), "url"], e.target.value)} /></Field>
                    <Field label="Icon (emoji)"><input className="admin-input" value={cert.icon} onChange={(e) => update(["certifications", String(i), "icon"], e.target.value)} /></Field>
                  </div>
                </div>
              ))}
              <button className="admin-add-btn" onClick={() => update(["certifications"], [...data.certifications, { id: `cert${Date.now()}`, title: "", issuer: "", date: "", credentialId: "", url: "", icon: "🏆" }])}>+ Add Certification</button>
            </Section>
          )}

          {/* ── ACHIEVEMENTS ── */}
          {activeTab === "achievements" && (
            <Section title="Achievements" icon="⭐">
              {data.achievements.map((ach: Achievement, i: number) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-badge">{ach.icon} {ach.title}</span>
                    <button className="admin-delete-btn" onClick={() => update(["achievements"], data.achievements.filter((_: Achievement, idx: number) => idx !== i))}>✕ Remove</button>
                  </div>
                  <div className="admin-grid-3">
                    <Field label="Icon (emoji)"><input className="admin-input" value={ach.icon} onChange={(e) => update(["achievements", String(i), "icon"], e.target.value)} /></Field>
                    <Field label="Title"><input className="admin-input" value={ach.title} onChange={(e) => update(["achievements", String(i), "title"], e.target.value)} /></Field>
                    <Field label="Description"><input className="admin-input" value={ach.description} onChange={(e) => update(["achievements", String(i), "description"], e.target.value)} /></Field>
                  </div>
                </div>
              ))}
              <button className="admin-add-btn" onClick={() => update(["achievements"], [...data.achievements, { icon: "🎯", title: "", description: "" }])}>+ Add Achievement</button>
            </Section>
          )}

          {/* ── EDUCATION ── */}
          {activeTab === "education" && (
            <Section title="Education" icon="🎓">
              {data.education.map((edu: Education, i: number) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-badge">{edu.school} — {edu.degree}</span>
                    <button className="admin-delete-btn" onClick={() => update(["education"], data.education.filter((_: Education, idx: number) => idx !== i))}>✕ Remove</button>
                  </div>
                  <div className="admin-grid-2">
                    <Field label="School"><input className="admin-input" value={edu.school} onChange={(e) => update(["education", String(i), "school"], e.target.value)} /></Field>
                    <Field label="Degree"><input className="admin-input" value={edu.degree} onChange={(e) => update(["education", String(i), "degree"], e.target.value)} /></Field>
                    <Field label="Start Year"><input className="admin-input" value={edu.startDate} onChange={(e) => update(["education", String(i), "startDate"], e.target.value)} /></Field>
                    <Field label="End Year"><input className="admin-input" value={edu.endDate} onChange={(e) => update(["education", String(i), "endDate"], e.target.value)} /></Field>
                    <Field label="GPA"><input className="admin-input" value={edu.gpa} onChange={(e) => update(["education", String(i), "gpa"], e.target.value)} /></Field>
                  </div>
                  <Field label="Description"><textarea className="admin-textarea" rows={3} value={edu.description} onChange={(e) => update(["education", String(i), "description"], e.target.value)} /></Field>
                </div>
              ))}
              <button className="admin-add-btn" onClick={() => update(["education"], [...data.education, { school: "", degree: "", startDate: "", endDate: "", gpa: "", description: "" }])}>+ Add Education</button>
            </Section>
          )}

          {/* ── BLOG ── */}
          {activeTab === "blog" && (
            <Section title="Blog Posts" icon="📝">
              {data.blog.map((post: BlogPost, i: number) => (
                <div key={i} className="admin-card">
                  <div className="admin-card-header">
                    <span className="admin-badge">{post.title}</span>
                    <button className="admin-delete-btn" onClick={() => update(["blog"], data.blog.filter((_: BlogPost, idx: number) => idx !== i))}>✕ Remove</button>
                  </div>
                  <div className="admin-grid-2">
                    <Field label="Title"><input className="admin-input" value={post.title} onChange={(e) => update(["blog", String(i), "title"], e.target.value)} /></Field>
                    <Field label="Category"><input className="admin-input" value={post.category} onChange={(e) => update(["blog", String(i), "category"], e.target.value)} /></Field>
                    <Field label="Date (YYYY-MM-DD)"><input className="admin-input" value={post.date} onChange={(e) => update(["blog", String(i), "date"], e.target.value)} /></Field>
                    <Field label="Read Time"><input className="admin-input" value={post.readTime} onChange={(e) => update(["blog", String(i), "readTime"], e.target.value)} /></Field>
                    <Field label="Post URL"><input className="admin-input" value={post.url} onChange={(e) => update(["blog", String(i), "url"], e.target.value)} /></Field>
                  </div>
                  <Field label="Excerpt"><textarea className="admin-textarea" rows={3} value={post.excerpt} onChange={(e) => update(["blog", String(i), "excerpt"], e.target.value)} /></Field>
                </div>
              ))}
              <button className="admin-add-btn" onClick={() => update(["blog"], [...data.blog, { id: `blog${Date.now()}`, title: "", excerpt: "", date: "", readTime: "", category: "", image: "", url: "#" }])}>+ Add Blog Post</button>
            </Section>
          )}
        </div>

        {/* Floating Save Bar */}
        <div className="admin-save-bar">
          <span style={{ color: "#94a3b8", fontSize: "13px" }}>Auto-saves to resume.json on disk</span>
          <div style={{ display: "flex", gap: "12px" }}>
            <a href={data.personal.resumeUrl} download className="admin-action-btn secondary" style={{ textDecoration: "none" }}>⬇ Download Resume</a>
            <button className="admin-action-btn primary" onClick={save} disabled={saving}>
              {saving ? "⏳ Saving..." : "💾 Save All Changes"}
            </button>
          </div>
        </div>
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
    </div>
  );
}
