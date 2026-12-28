"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, LayoutDashboard, Menu, Play, X } from "lucide-react";
import { LogInLink } from "@/components/auth/LogInLink";
import { useSignedInHint } from "@/components/auth/useSignedInHint";
import { BrandMark } from "@/components/brand/BrandMark";
import { FeatureShowcase } from "./FeatureShowcase";
import { WorkspacePreview, features, type Feature } from "./WorkspacePreview";
import styles from "./landing.module.css";

function WhatsAppMark() {
  return (
    <span className={styles.whatsapp} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M16 2a13.8 13.8 0 0 0-12 20.6L2 30l7.6-2a13.8 13.8 0 1 0 6.4-26Zm0 2.5a11.3 11.3 0 1 1-5.6 21.1l-.5-.3-4.4 1.2 1.2-4.3-.3-.5A11.3 11.3 0 0 1 16 4.5Z"
        />
        <path
          d="M12.2 9.7c-.3-.7-.5-.7-1-.7h-.8c-.3 0-.7.1-1.1.5-.4.5-1.5 1.5-1.5 3.5s1.5 4.1 1.7 4.4c.3.3 3 4.6 7.4 6.1 3.7 1.3 4.5.7 5.3.6.8-.1 2.5-1.1 2.8-2.1.4-1 .4-1.9.3-2.1-.1-.2-.4-.3-.8-.5l-3-1.4c-.4-.1-.7-.2-1 .2l-1.4 1.7c-.2.3-.5.3-.9.1a11.5 11.5 0 0 1-5.5-4.8c-.3-.5 0-.7.2-.9l1-1.2c.2-.3.1-.6 0-.9Z"
          transform="translate(.9 .4) scale(.91)"
        />
      </svg>
    </span>
  );
}

const tour: { name: Feature; hint: string }[] = [
  { name: "Conversations", hint: "See how the shop assistant turns a question about a tote into a pickup order." },
  { name: "Chat Agents", hint: "The shop asks its agent to confirm the item and pickup time." },
  { name: "Knowledge Base", hint: "Open the product catalog to see where the agent found the $45 price." },
  { name: "Orders", hint: "Sarah’s tote is now order #1042. You can update it here." },
  { name: "Follow-ups", hint: "Emily hasn’t ordered yet. Try personalizing her reminder." },
];

export function LandingHero() {
  const [selected, setSelected] = useState<Feature>("Conversations");
  const [menu, setMenu] = useState<"features" | "mobile" | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const signedIn = useSignedInHint();
  const section = step === null ? selected : tour[step].name;
  const header = useRef<HTMLElement>(null);
  const preview = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menu) return;
    const trigger = header.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
    if (menu === "mobile") header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus();
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(null);
        trigger?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);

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
        <link rel="preload" as="image" href="/landing/meadow-mobile.webp" media="(max-width: 780px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/landing/meadow.webp" media="(width > 780px)" fetchPriority="high" />
        <picture className={styles.scene}>
          <source media="(max-width: 780px)" srcSet="/landing/meadow-mobile.webp" />
          <Image src="/landing/meadow.webp" alt="" fill unoptimized loading="eager" fetchPriority="high" />
        </picture>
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

        <div className={styles.intro}>
          <h1>
            <span className="notranslate">
              <WhatsAppMark /> WhatsApp
            </span>{" "}
            AI chatbot <em>for your business.</em>
          </h1>
          <p>Wapzora answers questions using your catalog, takes orders in chat and follows up with customers.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/dashboard/chat" prefetch={false}>
              Get started free <ArrowRight size={19} />
            </Link>
            <button className={styles.secondary} onClick={() => showFeature("Conversations", true)}>
              <Play size={16} fill="currentColor" /> See it in action
            </button>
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
