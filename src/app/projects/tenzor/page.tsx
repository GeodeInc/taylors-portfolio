"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/theme-context";

const webScreens = [
  { src: "/projects/tenzor/dashboard.png",       caption: "Owner dashboard: KPIs, alerts, transactions, staff performance" },
  { src: "/projects/tenzor/pos.png",             caption: "Point of sale: product grid and live order cart" },
  { src: "/projects/tenzor/members.png",         caption: "Member profile with tabbed details and in-profile POS" },
  { src: "/projects/tenzor/sms-builder.png",     caption: "SMS builder with variables and live message preview" },
  { src: "/projects/tenzor/business-select.png", caption: "Multi-business selector" },
];

const detailScreens = [
  { src: "/projects/tenzor/receipt.png", caption: "Receipt modal" },
  { src: "/projects/tenzor/sidebar.png", caption: "Grouped navigation sidebar" },
];

const marketingScreens = [
  { src: "/projects/tenzor/landing.png",          caption: "Marketing landing page" },
  { src: "/projects/tenzor/landing-features.png", caption: "Feature bento grid with an animated analytics chart" },
];

const mobileScreens = [
  { src: "/projects/tenzor/mobile-home.png",          caption: "Home: digital membership card*" },
  { src: "/projects/tenzor/mobile-classes.png",       caption: "Class booking" },
  { src: "/projects/tenzor/mobile-wallet-locked.png", caption: "Face ID–locked wallet" },
  { src: "/projects/tenzor/mobile-wallet.png",        caption: "Wallet: cards and renewals" },
  { src: "/projects/tenzor/mobile-profile.png",       caption: "Profile and membership" },
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export default function TenzorCaseStudy() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const heading = isLight ? "var(--navy)" : "#ffffff";

  return (
    <main className="min-h-screen bg-black px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Link href="/#projects" className="text-sm text-neutral-500 hover:opacity-70">← Back</Link>

        {/* Hero */}
        <motion.section {...fade} className="mt-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl"
              style={{ fontFamily: "var(--font-sub)", color: heading }}>
              Tenzor POS
            </h1>
            <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-neutral-400">
              Prototype
            </span>
          </div>
          <p className="text-neutral-400">Co-founder · Front-end &amp; UX Lead · Web + Mobile</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image src="/projects/tenzor/dashboard.png" alt="Tenzor POS mockup" fill className="object-cover" priority />
          </div>
        </motion.section>

        {/* Overview */}
        <motion.section {...fade} className="mt-16 max-w-3xl">
          <h2 className="mb-4 text-2xl font-semibold" style={{ fontFamily: "var(--font-sub)", color: heading }}>Overview</h2>
          <p className="text-neutral-400">
            Tenzor POS was a point-of-sale and CRM platform for gyms: a web app for front-desk staff and owners,
            and a mobile app for members. I designed the UX and built the front-end prototypes for both platforms.
          </p>
          <p className="mt-4 text-sm text-neutral-500">
            Tenzor later pivoted from gym software to data aggregation, so the POS was shelved at the prototype stage.
          </p>
        </motion.section>

        {/* Web */}
        <motion.section {...fade} className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold" style={{ fontFamily: "var(--font-sub)", color: heading }}>Web app</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {webScreens.map((s) => (
              <figure key={s.src}>
                <Image src={s.src} alt={s.caption} width={1600} height={1000}
                  className="h-auto w-full rounded-xl border border-white/[0.06]" />
                <figcaption className="mt-2 text-sm text-neutral-500">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        {/* UI details */}
        <motion.section {...fade} className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold" style={{ fontFamily: "var(--font-sub)", color: heading }}>UI details</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-start">
            {detailScreens.map((s) => (
              <figure key={s.src}>
                <Image src={s.src} alt={s.caption} width={1600} height={1000}
                  className="h-auto w-full rounded-xl border border-white/[0.06]" />
                <figcaption className="mt-2 text-sm text-neutral-500">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        {/* Marketing site */}
        <motion.section {...fade} className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold" style={{ fontFamily: "var(--font-sub)", color: heading }}>Marketing site</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 items-start">
            {marketingScreens.map((s) => (
              <figure key={s.src}>
                <Image src={s.src} alt={s.caption} width={1600} height={1000}
                  className="h-auto w-full rounded-xl border border-white/[0.06]" />
                <figcaption className="mt-2 text-sm text-neutral-500">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </motion.section>

        {/* Mobile */}
        <motion.section {...fade} className="mt-16">
          <h2 className="mb-6 text-2xl font-semibold" style={{ fontFamily: "var(--font-sub)", color: heading }}>Member mobile app</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {mobileScreens.map((s) => (
              <figure key={s.src}>
                <Image src={s.src} alt={s.caption} width={1185} height={2576}
                  className="h-auto w-full rounded-[1.75rem] border border-white/[0.08]" />
                <figcaption className="mt-2 text-center text-sm text-neutral-500">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs text-neutral-600">
            *The check-in QR code is blank because the app blocks screenshots of it, a security feature to prevent sharing member passes.
          </p>
        </motion.section>

        {/* Takeaways */}
        <motion.section {...fade} className="mt-16 max-w-3xl">
          <h2 className="mb-4 text-2xl font-semibold" style={{ fontFamily: "var(--font-sub)", color: heading }}>What I took away</h2>
          {/* TODO: write 2–3 real takeaways */}
          <ul className="list-disc space-y-2 pl-5 text-neutral-400">
            <li>Designing one product across two platforms with a shared visual system.</li>
            <li>Working with backend teammates on API contracts while the architecture was changing.</li>
            <li>Scoping UX for two very different users: busy front-desk staff and gym members.</li>
          </ul>
        </motion.section>
      </div>
    </main>
  );
}
