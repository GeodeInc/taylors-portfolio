"use client";
import { motion, useInView, useReducedMotion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { IconBrandGithub, IconBuildingStore, IconBrain, IconCube, IconX, IconChevronLeft, IconChevronRight, IconFlame } from "@tabler/icons-react";
import { Magnetic } from "@/components/ui/magnetic";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { useTheme } from "@/contexts/theme-context";

export const TenzorSmallIcon = () => (
  <svg width="30" height="30" viewBox="0 0 308 479" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M217.193 10.0027C229.649 46.7203 255.79 65.6079 288.587 81.3969" stroke="white" strokeWidth="35" strokeLinecap="round"/>
    <path d="M24.8409 82.0027H289.841" stroke="white" strokeWidth="35" strokeLinecap="round"/>
    <path d="M5.48363e-06 478.094V114.457H84.0909V142.298H31.8182V450.253H84.0909V478.094H5.48363e-06ZM307.99 114.457V478.094H223.899V450.253H276.172V142.298H223.899V114.457H307.99Z" fill="white" strokeWidth="10" paintOrder="stroke fill"/>
    <path d="M140.421 211.706H96.4757L87.3936 236.608L72.8917 235.29L75.089 192.809H233.585L235.636 235.29L221.28 236.608L212.052 211.706H168.253V371.667L190.665 376.647L187.735 391.003H120.939L118.009 376.647L140.421 371.667V211.706Z" fill="white" strokeWidth="10" paintOrder="stroke fill"/>
  </svg>
);

export const TenzorFullLogo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/tenzorllc-logo-full.svg" alt="Tenzor LLC Solutions" className="h-full w-full object-contain" />
);

export const POSHeader = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [targetX, setTargetX] = useState(260);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const width = el.offsetWidth;
      const cartLeftEdge = width - width * 0.28 - 32;
      setTargetX(Math.max(60, cartLeftEdge - 40 - 10));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
  <div ref={containerRef} className="relative flex h-full w-full overflow-hidden rounded-xl bg-[#080d14]">
    {/* Grid background */}
    <svg className="absolute inset-0 h-full w-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="pos-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#4a6080" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pos-grid)"/>
    </svg>

    {/* Static shelf products — pure SVG, no motion */}
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 520 128" preserveAspectRatio="xMidYMid meet">
      {[
        { x: 40, accent: "#4a6080", bg: "#1c2a3a" },
        { x: 64, accent: "#364d63", bg: "#162030" },
        { x: 88, accent: "#2a3d52", bg: "#101820" },
      ].map(({ x, accent, bg }) => (
        <g key={x} transform={`translate(${x}, 44)`}>
          <rect width="18" height="26" rx="3" fill={bg} stroke="rgba(255,255,255,0.1)" strokeWidth="0.8"/>
          <rect width="18" height="5" rx="1.5" fill={accent}/>
          <rect x="3" y="10" width="12" height="1.2" rx="0.6" fill="rgba(255,255,255,0.2)"/>
          <rect x="3" y="14" width="8" height="1.2" rx="0.6" fill="rgba(255,255,255,0.1)"/>
        </g>
      ))}
      {/* Receipt decoration */}
      <g opacity="0.15">
        <rect x="420" y="38" width="60" height="52" rx="4" fill="#1c2a3a" stroke="#4a6080" strokeWidth="0.8"/>
        <rect x="426" y="44" width="48" height="6" rx="1" fill="#4a6080" opacity="0.5"/>
        {[52,58,64,70,76].map((y, i) => (
          <rect key={y} x="426" y={y} width={[36,28,40,24,32][i]} height="1.5" rx="0.75" fill="rgba(255,255,255,0.4)"/>
        ))}
        <rect x="426" y="80" width="18" height="4" rx="1" fill="#4a6080" opacity="0.6"/>
      </g>
    </svg>

    {/* Animated product — HTML div avoids SVG transform conflicts */}
    <motion.div
      className="absolute w-[18px] h-[26px] rounded-[3px] overflow-hidden border"
      style={{ left: 40, top: "50%", marginTop: -13, borderColor: "rgba(74,96,128,0.9)", backgroundColor: "rgba(74,96,128,0.25)" }}
      animate={{ x: [0,0,targetX,targetX+30], y: [0,-16,-16,-2], opacity: [1,1,0.85,0], scale: [1,1,0.88,0.4] }}
      transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 0.9, ease: "easeInOut", times: [0,0.1,0.76,1] }}
    >
      <div className="h-[5px] w-full" style={{ backgroundColor: "#4a6080" }}/>
      <div className="px-[3px] pt-[5px] space-y-[3px]">
        <div className="h-[1.2px] rounded-full bg-white/35"/>
        <div className="h-[1.2px] w-2/3 rounded-full bg-white/25"/>
      </div>
    </motion.div>

    {/* Cart — HTML div so rotate/scale transform-origin works correctly */}
    <motion.div
      className="absolute"
      style={{ right: "28%", top: "50%", marginTop: -16 }}
      animate={{ rotate: [0,0,-7,7,-4,3,0], scale: [1,1,1.08,1.08,1,1,1] }}
      transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 0.9, times: [0,0.73,0.78,0.85,0.91,0.95,1] }}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" strokeLinejoin="round"/>
        <line x1="3" y1="6" x2="21" y2="6" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5"/>
        <path d="M16 10a4 4 0 01-8 0" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5"/>
      </svg>
      {/* +1 badge */}
      <motion.div
        className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold text-white"
        style={{ backgroundColor: "#4a6080" }}
        animate={{ scale: [0,0,1.4,1,1], opacity: [0,0,1,1,1] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 0.9, times: [0,0.73,0.82,0.92,1] }}
      >
        +1
      </motion.div>
    </motion.div>

    <div className="absolute bottom-3 left-4 text-[9px] font-mono" style={{ color: "rgba(255,255,255,0.22)" }}>
      POS · CRM
    </div>
  </div>
  );
};

export const SWATCHES = [
  ["#e63946","#e76f51","#f4a261"],
  ["#2a9d8f","#457b9d","#1d3557"],
  ["#8338ec","#3a86ff","#06d6a0"],
  ["#ffb703","#fb8500","#023047"],
  ["#d62828","#a8dadc","#457b9d"],
];

export const ColorPaletteHeader = () => (
  <div className="relative flex h-full w-full overflow-hidden rounded-xl bg-[#0a0a0a]">
    {/* Animated swatch columns */}
    {Array.from({ length: 5 }).map((_, col) => (
      <div key={col} className="flex flex-1 flex-col">
        {SWATCHES[col].map((color, row) => (
          <motion.div
            key={`${col}-${row}`}
            className="flex-1"
            style={{ backgroundColor: color }}
            animate={{ backgroundColor: SWATCHES[(col + row + 1) % SWATCHES.length][row] }}
            transition={{ duration: 2.5, delay: col * 0.3 + row * 0.15, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
        ))}
      </div>
    ))}
    {/* frosted label */}
    <div className="pointer-events-none absolute inset-0 flex items-end justify-start p-3">
      <span className="rounded-md bg-black/50 px-2 py-0.5 text-[10px] font-mono text-white/60 backdrop-blur-sm">
        #e63946 · #2a9d8f · #8338ec
      </span>
    </div>
  </div>
);

const THERMAL_COLORMAP = ["#1d3fbf", "#1aa7d8", "#3fd0a0", "#f2d14b", "#f08a2a", "#d8361f"];
const THERMAL_FINS = Array.from({ length: 7 }, (_, i) => 28 + i * 36);

/** Heat-sink cross-section: base plate + fins (shared by the gray and thermal layers). */
const HeatSink = ({ fill }: { fill: string }) => (
  <g fill={fill}>
    <rect x="14" y="128" width="272" height="34" rx="4" />
    {THERMAL_FINS.map((x) => (
      <rect key={x} x={x} y={22 + Math.abs(3 - (x - 28) / 36) * 6} width="16" height="110" rx="3" />
    ))}
    <rect x="110" y="162" width="80" height="14" rx="3" />
  </g>
);

const SWEEP_CYCLE = 6.5; // seconds: sweep in → hold → sweep out → loop
const SWEEP_EASE = [0.65, 0, 0.35, 1] as const;

/** Looping thermal sweep: a cool→hot colormap wipes across a grayscale heat sink, holds, then wipes off. */
export const HeatTransferHeader = () => {
  const reduce = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gray = `thermal-gray-${uid}`;
  const heat = `thermal-heat-${uid}`;
  const hot = `thermal-hot-${uid}`;
  const svgProps = { viewBox: "0 0 300 190", preserveAspectRatio: "xMidYMid meet", className: "absolute inset-0 h-full w-full p-5" };

  return (
    <div className="relative flex h-full w-full overflow-hidden rounded-xl bg-[#0a0a0a]">
      <svg {...svgProps} aria-hidden>
        <defs>
          <linearGradient id={gray} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#e5e5e5" />
            <stop offset="45%" stopColor="#8a8a8a" />
            <stop offset="100%" stopColor="#2e2e2e" />
          </linearGradient>
          <linearGradient id={heat} x1="0" y1="1" x2="0" y2="0">
            {THERMAL_COLORMAP.slice().reverse().map((c, i) => (
              <stop key={c} offset={`${(i / (THERMAL_COLORMAP.length - 1)) * 100}%`} stopColor={c} />
            ))}
          </linearGradient>
          <radialGradient id={hot} cx="50%" cy="88%" r="45%">
            <stop offset="0%" stopColor="#fff2b0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fff2b0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <HeatSink fill={`url(#${gray})`} />
      </svg>

      <motion.div
        className="absolute inset-0"
        style={{ clipPath: reduce ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }}
        animate={
          reduce
            ? undefined
            : { clipPath: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 0%)", "inset(0% 0% 0% 100%)"] }
        }
        transition={{ duration: SWEEP_CYCLE, times: [0, 0.38, 0.62, 1], ease: [SWEEP_EASE, "linear", SWEEP_EASE], repeat: Infinity }}
      >
        <svg {...svgProps} aria-hidden>
          <HeatSink fill={`url(#${heat})`} />
          <HeatSink fill={`url(#${hot})`} />
        </svg>
      </motion.div>

      {!reduce && (
        <motion.span
          aria-hidden
          className="absolute inset-y-0 w-[3px] rounded-full"
          style={{ background: "#f2cd72", boxShadow: "0 0 18px 6px rgba(242,205,114,0.55)" }}
          animate={{
            left: ["0%", "100%", "100%", "0%", "0%", "100%"],
            opacity: [0, 1, 0, 0, 1, 0],
          }}
          transition={{
            duration: SWEEP_CYCLE,
            times: [0, 0.38, 0.39, 0.61, 0.62, 1],
            ease: [SWEEP_EASE, "linear", "linear", "linear", SWEEP_EASE],
            repeat: Infinity,
          }}
        />
      )}

      <div className="pointer-events-none absolute inset-0 flex items-end justify-start p-3">
        <span className="rounded-md bg-black/50 px-2 py-0.5 text-[10px] font-mono text-white/60 backdrop-blur-sm">
          230°F → 59°F
        </span>
      </div>
    </div>
  );
};

const projects = [
  {
    title: "Tenzor LLC",
    learned: "A product needs a real market. Talking to gyms showed us the data was the bigger opportunity, and that good data takes discipline: a blank field beats a wrong one.",
    description: "Tenzor LLC is a B2B data company I co-founded. Our product, Tenzor Solutions, is a master database of gyms and fitness facilities, built for the companies that sell to them.\nWe started as a software studio and pivoted to data after seeing how scattered and outdated gym data was. I now work on data operations, validating records and helping build the internal tools that automate it.",
    icon: <TenzorSmallIcon />,
    tags: ["Next.js","TypeScript","Prisma","Supabase","Data","2025-Present"],
    className: "col-span-1",
    badge: "Co-Founder",
    header: (
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl relative"
        style={{ background: "linear-gradient(160deg, #1c2a3a 0%, #0d1520 100%)" }}>
        {/* Dot grid texture */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.12]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="tenzor-dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="#7a9ab5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tenzor-dots)"/>
        </svg>
        {/* Subtle radial vignette so logo stays readable */}
        <div className="absolute inset-0 rounded-xl" style={{ background: "radial-gradient(ellipse 70% 80% at 50% 50%, transparent 30%, #0d1520 100%)" }}/>
        <div className="absolute inset-0 flex items-center justify-center px-4 py-3">
          <TenzorFullLogo />
        </div>
      </div>
    ),
    link: "https://tenzorllc.com",
  },
  {
    title: "TenzorPOS — Gym POS & CRM",
    learned: "Designing one product across web and mobile with a shared visual system, and shaping UX for two very different users: busy front-desk staff and gym members.",
    description: "Front-end prototypes for a gym point-of-sale and CRM platform: a staff web app and a member mobile app. As co-founder and front-end/UX lead, I designed and built dashboards, POS checkout, member management, an SMS builder, and a mobile app with class booking and a Face ID–locked wallet.\nTenzor later pivoted from gym software to data aggregation, so the POS was shelved at the prototype stage.",
    icon: <IconBuildingStore size={20} />,
    tags: ["React","Next.js","TypeScript","Tailwind CSS","Framer Motion","Recharts","GitHub Actions","Vercel","Mobile","2025-2026"],
    className: "col-span-1",
    badge: "Prototype",
    header: <POSHeader />,
    link: "/projects/tenzor",
  },
  {
    title: "Color Palette Generator",
    learned: "Perceptual color spaces like OKLCH keep lightness and contrast consistent in a way RGB and HSL can't, which made the palettes reliably usable.",
    description: "A browser-based color palette tool built with vanilla JavaScript. Generates cohesive 5-color palettes using the OKLCH perceptual color space and a randomized harmony engine — choosing between shades, analogous, and tonal shift structures on each generation.\nColors are balanced across lightness and chroma, so palettes make a strong starting point for UI design, branding, or interior work. Palettes are shareable via URL hash, individual hex codes are click-to-copy, and colors can be locked while the rest regenerate.",
    icon: <IconBrain size={20} />,
    tags: ["HTML","JavaScript","CSS","2022"],
    className: "col-span-1",
    header: <ColorPaletteHeader />,
    link: "https://geodeinc.github.io/color-palette-generator/",
    repo: "https://github.com/GeodeInc/color-palette-generator",
  },
  {
    title: "Heat Transfer Dashboard",
    learned: "Porting lab MATLAB code to the browser, and how propagating uncertainty changes what a measurement actually tells you.",
    description: "Built for an engineering design class, where our team measured heat flow through stacks of materials (acrylic, PVC, pine, aluminum, copper, steel) on a hotplate with a FLIR thermal camera. The analysis started as MATLAB scripts; I pushed to give it a web interface so anyone could upload a thermal image and see results without MATLAB.\nThe app estimates a temperature profile from the image, then applies a 1-D steady-state Fourier conduction model to report heat flow, flux, thermal resistance and contact resistance for each layer, plus a steady-state index showing how well the layers agree. It runs entirely in the browser and exports results to CSV and PDF. Temperatures are estimated from image brightness, so results are best for comparing materials rather than as precise measurements.",
    icon: <IconFlame size={20} />,
    tags: ["Next.js 14","TypeScript","Canvas API","Recharts","jsPDF","Physics","2025"],
    className: "col-span-1",
    badge: "Research",
    header: <HeatTransferHeader />,
    link: "/heat-transfer/",
    repo: "https://github.com/GeodeInc/heat-transfer-dashboard",
  },
];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const isLight = theme === "light";
  const cardBorder  = isLight ? "rgba(0,0,0,0.07)"  : "rgba(255,255,255,0.06)";
  const cardBg      = isLight ? "rgba(0,0,0,0.02)"   : "rgba(255,255,255,0.02)";
  const tagBorder   = isLight ? "rgba(0,0,0,0.1)"    : "rgba(255,255,255,0.08)";
  const tagColor    = isLight ? "rgba(0,0,0,0.5)"    : "rgba(255,255,255,0.5)";
  const modalBg     = isLight ? "#f0eeea"             : "#111111";
  const headingColor = isLight ? "var(--navy)"        : "#ffffff";
  const [openedFromIdx, setOpenedFromIdx] = useState<number | null>(null);
  const [currentIdx, setCurrentIdx] = useState<number | null>(null);
  const touchStartX = useRef(0);
  const id = useId();
  const cardRef = useRef<HTMLDivElement>(null);
  const [domReady, setDomReady] = useState(false);
  const [spillReady, setSpillReady] = useState(true);
  const triggerRef = useRef<HTMLElement | null>(null);

  const active = currentIdx !== null ? projects[currentIdx] : null;
  const isModalOpen = openedFromIdx !== null;

  const openAt = (i: number, trigger?: HTMLElement) => {
    triggerRef.current = trigger ?? null;
    setOpenedFromIdx(i);
    setCurrentIdx(i);
  };
  const close  = () => { setOpenedFromIdx(null); setCurrentIdx(null); };
  const goNext = () => setCurrentIdx(i => i !== null ? (i + 1) % projects.length : null);
  const goPrev = () => setCurrentIdx(i => i !== null ? (i - 1 + projects.length) % projects.length : null);

  useEffect(() => { setDomReady(true); }, []);

  useEffect(() => {
    const onHide = () => setSpillReady(false);
    const onDone = () => setSpillReady(true);
    window.addEventListener("projects-spill-hide", onHide);
    window.addEventListener("projects-spill-done", onDone);
    return () => {
      window.removeEventListener("projects-spill-hide", onHide);
      window.removeEventListener("projects-spill-done", onDone);
    };
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (isModalOpen && e.key === "ArrowRight") goNext();
      if (isModalOpen && e.key === "ArrowLeft")  goPrev();

      // Focus trap — keep Tab/Shift+Tab inside the modal
      if (isModalOpen && e.key === "Tab" && cardRef.current) {
        const focusable = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last  = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

  useOutsideClick(cardRef, close);

  // Move focus into modal on open; restore to trigger on close
  useEffect(() => {
    if (isModalOpen) {
      const first = cardRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      first?.focus();
    } else {
      triggerRef.current?.focus();
      triggerRef.current = null;
    }
  }, [isModalOpen]);

  const modal = domReady && createPortal(
    <AnimatePresence>
      {isModalOpen && active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active ? `${active.title} project details` : "Project details"}
          className="fixed inset-0 grid place-items-center z-[9999]"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 backdrop-blur-sm"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={cardRef}
            layoutId={`card-${openedFromIdx}-${id}`}
            className="w-full max-w-[500px] h-full md:h-fit md:max-h-[90%] flex flex-col sm:rounded-3xl overflow-hidden border border-white/[0.12] relative"
            style={{ backgroundColor: modalBg }}
            exit={{ opacity: 0, scale: 0.94, y: 16, transition: { duration: 0.18 } }}
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const delta = touchStartX.current - e.changedTouches[0].clientX;
              if (Math.abs(delta) > 50) delta > 0 ? goNext() : goPrev();
            }}
          >
              {/* Close button — inside cardRef so touchstart doesn't trigger useOutsideClick */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="flex absolute top-2 right-2 items-center justify-center rounded-full z-10"
                style={{ width: 44, height: 44 }}
                aria-label="Close project details"
                onClick={close}
              >
                <span className="flex items-center justify-center bg-neutral-800 hover:bg-neutral-700 rounded-full w-8 h-8 transition-colors">
                  <IconX size={14} className="text-white" />
                </span>
              </motion.button>

              {/* Header with prev/next arrows */}
              <div className="relative w-full h-64">
                <motion.div
                  key={`hc-${currentIdx}`}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  {active.header}
                </motion.div>
                <button
                  aria-label="Previous project"
                  className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center justify-center text-white"
                  style={{ zIndex: 20, width: 44, height: 44 }}
                  onClick={(e) => { e.stopPropagation(); goPrev(); }}
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm transition-colors">
                    <IconChevronLeft size={16} />
                  </span>
                </button>
                <button
                  aria-label="Next project"
                  className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center justify-center text-white"
                  style={{ zIndex: 20, width: 44, height: 44 }}
                  onClick={(e) => { e.stopPropagation(); goNext(); }}
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm transition-colors">
                    <IconChevronRight size={16} />
                  </span>
                </button>
              </div>

              {/* Content */}
              <motion.div
                key={`content-${currentIdx}`}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}
              >
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-lg" style={{ color: headingColor }}>
                        {active.title}
                        {active.badge && (
                          <span className="ml-2 rounded-full px-2 py-0.5 text-xs font-normal align-middle"
                            style={{ backgroundColor: "var(--navy-fill-md)", color: "var(--navy)" }}>
                            {active.badge}
                          </span>
                        )}
                      </h3>
                      <p className="text-neutral-400 text-sm mt-1">{active.description}</p>
                      {"learned" in active && active.learned && (
                        <p className="text-sm mt-3 leading-relaxed" style={{ color: tagColor }}>
                          <span className="font-semibold" style={{ color: headingColor }}>What I learned: </span>
                          {active.learned}
                        </p>
                      )}
                    </div>
                    <div className="ml-4 flex shrink-0 flex-col gap-2">
                      <a
                        href={active.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-center text-sm rounded-full font-medium border text-white"
                        style={{ borderColor: "var(--navy-border)", backgroundColor: "var(--navy-fill-sm)" }}
                      >
                        Visit
                      </a>
                      {"repo" in active && active.repo && (
                        <a
                          href={active.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm rounded-full font-medium border text-white"
                          style={{ borderColor: "var(--navy-border)" }}
                        >
                          <IconBrandGithub size={14} /> Code
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {active.tags.map((tag) => (
                      <span key={tag} className="rounded-full px-2.5 py-0.5 text-xs border"
                        style={{ borderColor: tagBorder, color: tagColor }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Project dot indicators */}
                <div className="flex justify-center pb-2">
                  {projects.map((p, i) => (
                    <button
                      key={i}
                      aria-label={`View ${p.title}`}
                      aria-current={currentIdx === i ? "true" : undefined}
                      onClick={() => setCurrentIdx(i)}
                      style={{
                        width: 44,
                        height: 44,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: currentIdx === i ? "default" : "pointer",
                        flexShrink: 0,
                      }}
                    >
                      <motion.div
                        animate={{
                          width: currentIdx === i ? 18 : 6,
                          background: currentIdx === i ? "var(--navy)" : "rgba(255,255,255,0.22)",
                        }}
                        transition={{ type: "spring", stiffness: 480, damping: 28 }}
                        style={{ height: 6, borderRadius: 9999 }}
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    ,
    document.body
  );

  return (
    <section id="projects" className="relative bg-black py-8 lg:py-16 overflow-hidden min-h-screen flex flex-col justify-center">
      {modal}
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--navy-glow-sm) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--navy-fill-xs) 0%, transparent 70%)" }} />
      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 md:px-6 pt-4 md:pt-8 lg:pt-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-4 md:mb-8 text-center">
          <span className="mb-4 inline-block rounded-full border px-4 py-1.5 text-sm font-medium"
            style={{ borderColor: "var(--navy-border)", backgroundColor: "var(--navy-fill-sm)", color: "var(--navy)" }}>
            Projects
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl lg:text-5xl tracking-tight" style={{ fontFamily: "var(--font-sub)", color: headingColor }}>
            Things I&apos;ve Built
          </h2>
        </motion.div>

        <div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {projects.map((p, i) => (
              <motion.li
                key={p.title}
                role="button"
                tabIndex={0}
                aria-label={`Open ${p.title} project`}
                onClick={(e) => openAt(i, e.currentTarget as HTMLElement)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openAt(i, e.currentTarget as HTMLElement)}
                className="rounded-2xl border cursor-pointer overflow-hidden flex flex-col"
                style={{
                  borderColor: cardBorder,
                  backgroundColor: cardBg,
                  // Stage 1: card shell (border + bg) fades in first
                  opacity: isInView && spillReady ? 1 : 0,
                  transition: isInView && spillReady
                    ? `opacity 0.45s ease-out ${i * 0.18}s, border-color 150ms`
                    : "border-color 150ms",
                }}
                whileHover={{ scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                {/* Stage 2: content fades in after the shell is visible */}
                <div
                  className="flex flex-col flex-1"
                  style={{
                    opacity: isInView && spillReady ? 1 : 0,
                    transition: isInView && spillReady
                      ? `opacity 0.9s ease-out ${i * 0.18 + 0.2}s`
                      : "none",
                  }}
                >
                  <div className="flex-1 min-h-40">
                    <div className="w-full h-full" data-project-header="true">
                      {p.header}
                    </div>
                  </div>
                  <div className="p-4 flex-shrink-0">
                    <h3 className="font-semibold text-base" style={{ color: headingColor }}>
                      {p.title}
                      {p.badge && (
                        <span className="ml-2 rounded-full px-2 py-0.5 text-xs font-normal align-middle"
                          style={{ backgroundColor: "var(--navy-fill-md)", color: "var(--navy)" }}>
                          {p.badge}
                        </span>
                      )}
                    </h3>
                    <p className="text-neutral-500 text-sm mt-1 line-clamp-2">{p.description}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div
          className="mt-6 md:mt-12 text-center"
          style={{
            opacity: isInView && spillReady ? 1 : 0,
            transition: isInView && spillReady ? "opacity 1s ease-in 0.54s" : "none",
          }}
        >
          <Magnetic>
            <a href="https://github.com/GeodeInc" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-6 py-3 text-sm font-medium text-neutral-400 transition-all hover:text-white hover:bg-white/[0.07] hover:scale-[1.05] hover:border-white/[0.15] active:scale-[0.97]">
              <IconBrandGithub size={16} />
              View All on GitHub
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};
