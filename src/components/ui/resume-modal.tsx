"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { IconX, IconDownload } from "@tabler/icons-react";
import { useTheme } from "@/contexts/theme-context";

const H = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mt-6 mb-2 border-b border-[var(--rm-border)] pb-1 text-xs font-semibold uppercase tracking-widest text-[var(--rm-muted)]">
    {children}
  </h3>
);

const Row = ({ left, right }: { left: React.ReactNode; right: React.ReactNode }) => (
  <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:gap-4">
    <span>{left}</span>
    <span className="shrink-0 text-[var(--rm-muted)]">{right}</span>
  </div>
);

export function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === "light";
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 z-[10000] flex items-center justify-center p-4 backdrop-blur-sm ${isLight ? "bg-black/30" : "bg-black/70"}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label="Resume"
            className={`relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--rm-border)] text-sm ${
              isLight ? "bg-white text-neutral-800 shadow-[0_24px_64px_rgba(0,0,0,0.25)]" : "bg-[#0b0b0b] text-neutral-200 shadow-2xl"
            }`}
            style={(isLight
              ? { "--rm-strong": "#111827", "--rm-body": "#374151", "--rm-muted": "#6b7280", "--rm-border": "rgba(0,0,0,0.1)", "--rm-hover": "rgba(0,0,0,0.05)" }
              : { "--rm-strong": "#ffffff", "--rm-body": "#d4d4d4", "--rm-muted": "#a3a3a3", "--rm-border": "rgba(255,255,255,0.1)", "--rm-hover": "rgba(255,255,255,0.05)" }
            ) as React.CSSProperties}
            initial={{ y: 24, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 24, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--rm-border)] px-5 py-3">
              <span className="font-semibold text-[var(--rm-strong)]" style={{ fontFamily: "var(--font-sub)" }}>Resume</span>
              <div className="flex items-center gap-2">
                <a href="/resume.pdf" download="Taylor_Houghtaling_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--rm-border)] px-3 py-1.5 text-xs hover:bg-[var(--rm-hover)]">
                  <IconDownload size={14} /> Download
                </a>
                <button onClick={onClose} aria-label="Close resume"
                  className="rounded-full p-1.5 text-[var(--rm-muted)] hover:bg-[var(--rm-hover)] hover:text-[var(--rm-strong)]">
                  <IconX size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto px-6 py-6 md:px-10 [scrollbar-width:thin]"
              onWheel={(e) => e.stopPropagation()}>
              <div className="text-center">
                <h2 className="text-2xl font-bold tracking-wide text-[var(--rm-strong)]" style={{ fontFamily: "var(--font-sub)" }}>
                  TAYLOR HOUGHTALING
                </h2>
                <p className="mt-1 text-[var(--rm-muted)]">Galloway, NJ</p>
                <p className="text-[var(--rm-muted)]">
                  <a href="mailto:houghtalingtaylor07@gmail.com" className="hover:text-[var(--rm-strong)]">houghtalingtaylor07@gmail.com</a>
                  {" · "}
                  <a href="https://www.linkedin.com/in/taylor-houghtaling-19b333382/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--rm-strong)]">LinkedIn</a>
                </p>
              </div>

              <H>Education</H>
              <Row left={<b className="text-[var(--rm-strong)]">Rutgers University, School of Engineering — New Brunswick, NJ</b>} right="Expected May 2029" />
              <p className="text-[var(--rm-muted)]">Bachelor of Science in Electrical and Computer Engineering</p>

              <H>Work Experience</H>
              <Row left={<b className="text-[var(--rm-strong)]">Petrosh&apos;s Big Top LLC</b>} right="Egg Harbor City, NJ" />
              <Row left={<i>Structural Engineer</i>} right="May 2023 – Present" />
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[var(--rm-body)]">
                <li>Install and inspect temporary structures including tents, inflatable systems, and load-bearing installations</li>
                <li>Assess site conditions, anchor and stabilize structures, and ensure compliance with safety standards</li>
                <li>Deliver reliable, on-time solutions that support event safety and customer satisfaction</li>
              </ul>

              <H>Projects</H>
              <Row left={<b className="text-[var(--rm-strong)]">GeodeInc Website — Personal Project</b>} right="2024 – Present" />
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[var(--rm-body)]">
                <li>Built and deployed a personal portfolio site with React and Next.js, rebuilding an earlier static HTML, CSS, and JavaScript version</li>
                <li>Developed a project gallery that catalogs individual builds spanning several programming languages and problem areas</li>
                <li>Applied responsive design principles and managed version control and deployment through Git and GitHub</li>
              </ul>

              <H>Certifications</H>
              <ul className="list-disc space-y-1 pl-5 text-[var(--rm-body)]">
                <li>IT Specialist — Cybersecurity</li>
                <li>IT Specialist — HTML and CSS</li>
                <li>IT Specialist — JavaScript</li>
                <li>Onshape Introduction to Sketching</li>
              </ul>

              <H>Skills</H>
              <p className="text-[var(--rm-body)]"><b className="text-[var(--rm-strong)]">Technical:</b> Python, Java, SQL, JavaScript, HTML/CSS; React, Next.js; Git, GitHub, VS Code, Onshape CAD; Linux and Windows environments</p>
              <p className="mt-1 text-[var(--rm-body)]"><b className="text-[var(--rm-strong)]">Cybersecurity:</b> Risk assessment, security principles, IT security fundamentals</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
