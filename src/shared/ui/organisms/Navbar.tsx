"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/shared/config/site";
import { gsap, useGSAP, ScrollTrigger, motionQueries } from "@/shared/lib/gsap";
import { cn } from "@/shared/lib/cn";
import { Logo } from "../atoms/Logo";
import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";
import styles from "./Navbar.module.css";

export function Navbar() {
  const root = useRef<HTMLElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [section, setSection] = useState<string>("/#home");
  const active = pathname === "/" ? section : pathname;
  const [scrolled, setScrolled] = useState(false);

  // Entrance + section tracking.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionQueries, (ctx) => {
        const { reduceMotion } = ctx.conditions as Record<string, boolean>;
        if (!reduceMotion) {
          gsap.from("[data-nav-item]", { y: -24, autoAlpha: 0, stagger: 0.06, duration: 0.7, delay: 0.1 });
        }
      });

      ScrollTrigger.create({ start: 24, end: "max", onToggle: (self) => setScrolled(self.isActive) });

      navLinks.forEach(({ href }) => {
        const id = href.split("#")[1];
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => self.isActive && setSection(href),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Slide the pill under the active link.
  useEffect(() => {
    const link = root.current?.querySelector<HTMLAnchorElement>(`[data-desktop-link][href="${active}"]`);
    const pill = indicator.current;
    if (!link || !pill) return;
    const parent = link.closest("nav")!.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    gsap.to(pill, { x: box.left - parent.left, width: box.width, autoAlpha: 1, duration: 0.45, ease: "power3.out" });
  }, [active]);

  // Mobile panel open/close.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    gsap.fromTo(
      "[data-mobile-link]",
      { x: 40, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, stagger: 0.05, duration: 0.45, ease: "power3.out" },
    );
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header ref={root} className={cn(styles.nav, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <div data-nav-item>
          <Logo />
        </div>

        <nav aria-label="القائمة الرئيسية" className={styles.desktop}>
          <span ref={indicator} className={styles.indicator} aria-hidden />
          <ul role="list" className={styles.links}>
            {navLinks.map((l) => (
              <li key={l.href} data-nav-item>
                <Link
                  href={l.href}
                  data-desktop-link
                  className={cn(styles.link, active === l.href && styles.active)}
                  aria-current={active === l.href ? "true" : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <div data-nav-item className={styles.cta}>
            <Button href="/#subscribe" variant="primary">
              احجز حصة مجانية
            </Button>
          </div>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "اقفل القائمة" : "افتح القائمة"}
            onClick={() => setOpen((v) => !v)}
            data-nav-item
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={cn(styles.mobile, open && styles.mobileOpen)} hidden={!open}>
        <ul role="list">
          {navLinks.map((l) => (
            <li key={l.href} data-mobile-link>
              <Link href={l.href} onClick={() => setOpen(false)}>
                {l.label}
                <Icon name="arrowLeft" size={20} />
              </Link>
            </li>
          ))}
        </ul>
        <div data-mobile-link className={styles.mobileCta}>
          <Button href="/#subscribe" size="lg" onClick={() => setOpen(false)}>
            احجز الحصة الاولى مجانا
          </Button>
        </div>
      </div>
    </header>
  );
}
