"use client";

import Link from "next/link";
import { useCallback, useRef, useState, type PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, LayoutDashboard, Menu, Play, X } from "lucide-react";
import { LogInLink } from "@/components/auth/LogInLink";
import { useSignedInHint } from "@/components/auth/useSignedInHint";
import { BrandMark } from "@/components/brand/BrandMark";
import { FeatureShowcase } from "./FeatureShowcase";
import { HeroCollage } from "./HeroCollage";
import { WorkspacePreview, features, type Feature } from "./WorkspacePreview";
import { useMenuDismiss } from "./useMenuDismiss";
import hero from "./hero.module.css";
import styles from "./landing.module.css";
import paper from "./paper.module.css";

const tour: { name: Feature; hint: string }[] = [
  { name: "Conversations", hint: "See how the shop assistant turns a question about a tote into a pickup order." },
  { name: "Chat Agents", hint: "The shop asks its agent to confirm the item and pickup time." },
  { name: "Knowledge Base", hint: "Open the product catalog to see where the agent found the $45 price." },
  { name: "Orders", hint: "Sarah’s tote is now order #1042. You can update it here." },
  { name: "Follow-ups", hint: "Emily hasn’t ordered yet. Try personalizing her reminder." },
];

// How far the mouse is from the middle of the panel, from -1 to 1 each way. The
// corner props read it in hero.module.css.
function followPointer({ currentTarget: panel, clientX, clientY, pointerType }: PointerEvent<HTMLDivElement>) {
  if (pointerType !== "mouse") return;
  const { left, top, width, height } = panel.getBoundingClientRect();
  panel.style.setProperty("--mx", (((clientX - left) / width) * 2 - 1).toFixed(3));
  panel.style.setProperty("--my", (((clientY - top) / height) * 2 - 1).toFixed(3));
}

function resetPointer({ currentTarget: panel }: PointerEvent<HTMLDivElement>) {
  panel.style.removeProperty("--mx");
  panel.style.removeProperty("--my");
}

export function LandingHero() {
  const [selected, setSelected] = useState<Feature>("Conversations");
  const [menu, setMenu] = useState<"features" | "mobile" | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const signedIn = useSignedInHint();
  const section = step === null ? selected : tour[step].name;
  const header = useRef<HTMLElement>(null);
  const preview = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => setMenu(null), []);
  useMenuDismiss(header, menu !== null, closeMenu, menu === "mobile");

  function selectFeature(name: Feature) {
    setStep(null);
    setSelected(name);
  }

  function showFeature(name: Feature, guided = false) {
    setSelected(name);
    setStep(guided ? 0 : null);
    setMenu(null);
    preview.current?.focus({ preventScroll: true });
    preview.current?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <div className={styles.hero}>
        <header ref={header} className={styles.header}>
          <a href="#top" className={`${styles.brand} notranslate`} onClick={() => setMenu(null)}>
            <span>
              <BrandMark priority />
            </span>
            Wapzora
          </a>
          <nav className={styles.nav} aria-label="Main" data-mobile={menu === "mobile"}>
            <div className={styles.features}>
              <button
                aria-expanded={menu === "features"}
                onClick={() => setMenu(menu === "features" ? null : "features")}
              >
                Features <ChevronDown size={15} />
              </button>
              {menu && (
                <div className={styles.dropdown}>
                  <a href="#features" onClick={() => setMenu(null)}>
                    Feature highlights <ArrowUpRight size={16} />
                  </a>
                  {features.map(({ name, icon: Icon }) => (
                    <button key={name} onClick={() => showFeature(name)}>
                      <Icon size={17} />
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a href="#use-cases" onClick={() => setMenu(null)}>
              Use cases
            </a>
            <a href="#how-it-works" onClick={() => setMenu(null)}>
              How it works
            </a>
            <a href="#calculator" onClick={() => setMenu(null)}>
              Calculator
            </a>
            <a href="#faq" onClick={() => setMenu(null)}>
              FAQ
            </a>
            <Link href="/tools" onClick={() => setMenu(null)}>
              Free tools
            </Link>
          </nav>
          <div className={styles.account}>
            {signedIn ? (
              <Link href="/dashboard" prefetch={false} className={`${styles.primary} ${styles.dashboard}`}>
                <LayoutDashboard size={17} /> Dashboard
              </Link>
            ) : (
              <>
                <LogInLink>Log in</LogInLink>
                <Link href="/dashboard/chat" prefetch={false} className={styles.primary}>
                  Get started <ArrowUpRight size={17} />
                </Link>
              </>
            )}
            <button
              className={styles.hamburger}
              aria-label="Navigation"
              aria-expanded={menu === "mobile"}
              onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
            >
              {menu === "mobile" ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        <div className={`${paper.panel} ${paper.dots} ${hero.panel}`} onPointerMove={followPointer} onPointerLeave={resetPointer}>
          <HeroCollage />
          <div className={hero.intro}>
            <div className={`${paper.tile} ${hero.mark}`} aria-hidden="true">
              <BrandMark />
            </div>
            <h1>
              <span>
                <span className="notranslate">WhatsApp</span> AI chatbot
              </span>{" "}
              <em>for your business.</em>
            </h1>
            <p>Wapzora answers questions using your catalog, takes orders in chat and follows up with customers.</p>
            <div className={hero.actions}>
              <Link className={styles.primary} href="/dashboard/chat" prefetch={false}>
                Get started free <ArrowRight size={19} />
              </Link>
              <button className={styles.secondary} onClick={() => showFeature("Conversations", true)}>
                <Play size={16} fill="currentColor" /> See it in action
              </button>
            </div>
          </div>
        </div>

        <section
          id="demo"
          ref={preview}
          tabIndex={-1}
          className={styles.preview}
          aria-labelledby="demo-heading"
          data-nosnippet=""
        >
          <h2 className="sr-only" id="demo-heading">Interactive WhatsApp chatbot demo with sample data</h2>
          {step !== null && (
            <div className={styles.tour}>
              <span aria-live="polite">
                {step + 1} / {tour.length} · {tour[step].hint}
              </span>
              <button
                onClick={() => {
                  if (step + 1 === tour.length) return selectFeature(section);
                  setStep(step + 1);
                }}
              >
                {step + 1 === tour.length ? "Finish" : "Next"}
                <ArrowRight size={16} />
              </button>
              <button aria-label="Close tour" onClick={() => selectFeature(section)}>
                <X size={18} />
              </button>
            </div>
          )}
          <WorkspacePreview section={section} onSelect={selectFeature} />
        </section>
      </div>
      <FeatureShowcase open={showFeature} />
    </>
  );
}
