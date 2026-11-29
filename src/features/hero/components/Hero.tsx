"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, motionQueries, whenIdle } from "@/shared/lib/gsap";
import { Button } from "@/shared/ui/atoms/Button";
import { Badge } from "@/shared/ui/atoms/Badge";
import { Container } from "@/shared/ui/atoms/Container";
import { Doodle } from "@/shared/ui/atoms/Doodle";
import { Icon } from "@/shared/ui/atoms/Icon";
import { site } from "@/shared/config/site";
import { HeroScene } from "./HeroScene";
import styles from "./Hero.module.css";

const trust = [
  { icon: "users", text: "جروبات صغيرة" },
  { icon: "calendar", text: "حصتين في الاسبوع" },
  { icon: "gamepad", text: "مشاريع والعاب حقيقية" },
  { icon: "wallet", text: "اشتراك شهري من غير باكدجات" },
] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // Build the scene's timelines once the browser is idle, after the page is interactive.
      const setup = contextSafe!(() => mm.add(motionQueries, (ctx) => {
        const { reduceMotion, isDesktop } = ctx.conditions as Record<string, boolean>;

        // Final, static state of the scene (also what reduced-motion users get).
        gsap.set(q(".cursor"), { autoAlpha: 0 });
        gsap.set(q(".screen-off"), { autoAlpha: reduceMotion ? 0 : 1 });
        gsap.set(q("[data-hero]"), { autoAlpha: 1 });
        if (reduceMotion) return;

        /* ---------- the game on the laptop (loops, driven by the blocks) ---------- */
        let score = 0;
        const scoreEl = q(".score-value")[0];
        const game = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "none" } });
        game
          .fromTo(q(".obstacle"), { x: 0 }, { x: -300, duration: 2.4 }, 0)
          .set(q(".blk-highlight"), { attr: { y: 180 } }, 0)
          .to(q(".blk-highlight"), { opacity: 1, duration: 0.15 }, 1.2)
          .to(q(".blk-jump"), { x: -6, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 1.2)
          .to(q(".player"), { y: -62, duration: 0.32, ease: "power2.out", yoyo: true, repeat: 1 }, 1.3)
          .to(q(".player"), { rotate: -360, transformOrigin: "50% 50%", duration: 0.64, ease: "power1.inOut" }, 1.3)
          .to(q(".coin"), { scale: 1.8, autoAlpha: 0, y: -16, transformOrigin: "50% 50%", duration: 0.3, ease: "power2.out" }, 1.58)
          .call(() => { score += 1; if (scoreEl) scoreEl.textContent = String(score); }, undefined, 1.6)
          .to(q(".blk-highlight"), { attr: { y: 224 }, duration: 0.18, ease: "power2.inOut" }, 1.6)
          .to(q(".blk-score"), { x: -6, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 1.65)
          .fromTo(q(".hud"), { scale: 1 }, { scale: 1.15, transformOrigin: "0% 50%", duration: 0.12, yoyo: true, repeat: 1 }, 1.62)
          .to(q(".blk-highlight"), { opacity: 0, duration: 0.25 }, 2.0)
          .set(q(".coin"), { scale: 1, autoAlpha: 1, y: 0 }, 2.39);

        const ground = gsap.to(q(".ground"), { strokeDashoffset: 24, duration: 0.19, ease: "none", repeat: -1, paused: true });

        /* ---------- ambient loops ---------- */
        const orbit = root.current!.querySelector<SVGPathElement>("#orbit")!;
        const ambient = [
          gsap.to(q(".chip-code"), { y: -14, rotate: 4, duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut" }),
          gsap.to(q(".chip-braces"), { y: 12, rotate: -6, duration: 3.1, yoyo: true, repeat: -1, ease: "sine.inOut" }),
          gsap.to(q(".chip-print"), { y: -10, duration: 2.2, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 0.4 }),
          gsap.to(q(".blob"), { scale: 1.03, transformOrigin: "50% 50%", duration: 3.5, yoyo: true, repeat: -1, ease: "sine.inOut" }),
          gsap.to(q(".ring"), { rotate: 360, svgOrigin: "330 300", duration: 40, repeat: -1, ease: "none" }),
          gsap.to(q(".spark"), { opacity: 0.3, scale: 0.6, rotate: 45, transformOrigin: "50% 50%", duration: 1.2, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: { each: 0.35, from: "random" } }),
          gsap.to(q(".flame"), { scaleX: 1.6, transformOrigin: "100% 50%", duration: 0.12, yoyo: true, repeat: -1, ease: "sine.inOut" }),
          gsap.to(q(".antenna"), { y: -3, duration: 0.5, yoyo: true, repeat: -1, ease: "sine.inOut" }),
          gsap.to(q(".rocket"), {
            motionPath: { path: orbit, align: orbit, alignOrigin: [0.5, 0.5], autoRotate: true },
            duration: 16,
            repeat: -1,
            ease: "none",
          }),
          gsap.to(q("[data-float]"), { y: -10, duration: 2.8, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: 0.9 }),
        ];

        /* ---------- intro ----------
         * The text column animates with CSS from the first paint (it is the LCP element,
         * so it must not wait for JS). GSAP drives the illustration. */
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(q(".glow"), { autoAlpha: 0, duration: 1.2 }, 0)
          .from(q(".blob"), { scale: 0, transformOrigin: "50% 50%", duration: 1.3, ease: "elastic.out(1, 0.65)" }, 0.1)
          .from(q(".orbit"), { drawSVG: "0%", duration: 1.6, ease: "power2.inOut" }, 0.35)
          .from(q(".ring"), { autoAlpha: 0, duration: 0.8 }, 0.5)
          .from(q(".dots"), { autoAlpha: 0, duration: 0.8, stagger: 0.2 }, 0.4)
          .from(q(".laptop"), { y: 90, autoAlpha: 0, duration: 1 }, 0.45)
          .from(
            q(".blk"),
            {
              x: -170,
              y: () => gsap.utils.random(-70, 70),
              rotate: () => gsap.utils.random(-28, 28),
              autoAlpha: 0,
              stagger: 0.14,
              duration: 0.8,
              ease: "back.out(1.7)",
            },
            0.9,
          )
          .from(q(".chip"), { scale: 0, autoAlpha: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.6, ease: "back.out(2.2)" }, 1.3)
          .from(q(".spark"), { autoAlpha: 0, duration: 0.4, stagger: 0.08 }, 1.4)
          .from(q("[data-float]"), { scale: 0.6, autoAlpha: 0, stagger: 0.15, duration: 0.6, ease: "back.out(2)" }, 1.5)
          // the cursor clicks the green flag
          .fromTo(q(".cursor"), { x: 560, y: 520, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 1.9)
          .to(q(".cursor"), { x: 46, y: 112, duration: 1, ease: "power2.inOut" }, 1.9)
          .to(q(".cursor path"), { scale: 0.82, transformOrigin: "0% 0%", duration: 0.1, yoyo: true, repeat: 1 }, ">")
          .fromTo(q(".click-ripple"), { scale: 0.3, opacity: 1, transformOrigin: "50% 50%" }, { scale: 1.8, opacity: 0, duration: 0.55 }, "<")
          .to(q(".blk-hat"), { x: -8, duration: 0.12, yoyo: true, repeat: 1 }, "<")
          .to(q(".screen-off"), { autoAlpha: 0, duration: 0.25 }, "<0.15")
          .fromTo(q(".flash"), { opacity: 0.85 }, { opacity: 0, duration: 0.5 }, "<")
          .from(q(".player"), { y: -90, duration: 0.7, ease: "bounce.out" }, "<0.1")
          .to(q(".cursor"), { x: 640, y: 620, autoAlpha: 0, duration: 0.9, ease: "power2.in" }, ">0.1")
          .add(() => {
            game.play();
            ground.play();
          }, "<");

        /* ---------- pause loops when the hero is off screen ---------- */
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            // Leaving the viewport pauses every loop; coming back resumes them (the game only once the intro has started it).
            ambient.forEach((t) => (self.isActive ? t.resume() : t.pause()));
            if (intro.progress() === 1) [game, ground].forEach((t) => (self.isActive ? t.resume() : t.pause()));
          },
        });

        /* ---------- depth: scroll + pointer parallax (desktop) ---------- */
        let cleanupPointer = () => {};
        if (isDesktop) {
          gsap.to(q("[data-hero-visual]"), {
            yPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });

          const layers = q("[data-depth]") as HTMLElement[];
          const setters = layers.map((el) => ({
            depth: Number(el.dataset.depth),
            x: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" }),
          }));
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            setters.forEach((s) => {
              s.x(nx * 40 * s.depth);
              s.y(ny * 30 * s.depth);
            });
          };
          window.addEventListener("pointermove", onMove);
          cleanupPointer = () => window.removeEventListener("pointermove", onMove);
        }

        return () => {
          cleanupPointer();
          st.kill();
        };
      }));
      const cancel = whenIdle(setup);
      return () => {
        cancel();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="home" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.bg} aria-hidden>
        <Doodle kind="squiggle" color="var(--lilac-300)" size={90} motion="drift" style={{ top: "14%", insetInlineStart: "4%" }} parallax={0.4} />
        <Doodle kind="plus" color="var(--yellow-400)" size={34} motion="spin" style={{ top: "70%", insetInlineStart: "46%" }} parallax={0.6} />
        <Doodle kind="ring" color="var(--violet-200)" size={70} motion="spin" style={{ bottom: "8%", insetInlineEnd: "3%" }} parallax={0.3} />
        <Doodle kind="binary" color="var(--violet-200)" size={80} motion="float" style={{ top: "6%", insetInlineEnd: "40%" }} parallax={0.5} />
        <Doodle kind="triangle" color="var(--lilac-300)" size={30} motion="drift" style={{ top: "40%", insetInlineEnd: "1%" }} />
      </div>

      <Container className={styles.inner}>
        <div className={styles.copy}>
          <div data-hero-eyebrow>
            <Badge tone="violet" icon={<Icon name="sparkles" size={18} />}>
              اكاديمية برمجة اونلاين للاطفال
            </Badge>
          </div>

          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineInner}>ابنك بيحب الالعاب؟</span>
            </span>{" "}
            <span className={`${styles.line} ${styles.accent}`}>
              <span className={styles.lineInner}>خليه يبرمجها بنفسه</span>
              <svg className={`${styles.underline} hero-underline`} viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden>
                <path d="M4 14C60 4 120 4 170 10s90 6 126-4" />
              </svg>
            </span>
          </h1>

          <p className={styles.sub} data-hero-sub>
            حصص لايف اونلاين من {site.ages.min} لـ{site.ages.max} سنة، ابنك بيتعلم فيها يفكر ويحل المشاكل ويبني العابه وتطبيقاته بايده، من
            Scratch لحد Python والذكاء الاصطناعي.
          </p>

          <div className={styles.ctas} data-hero-cta>
            <Button href="#subscribe" size="lg" icon={<Icon name="arrowLeft" size={22} />}>
              احجز الحصة الاولى مجانا
            </Button>
            <Button href="#path" size="lg" variant="ghost">
              شوف المسار
            </Button>
          </div>

          <ul role="list" className={styles.trust} data-hero-trust>
            {trust.map((t) => (
              <li key={t.text}>
                <Icon name={t.icon} size={20} />
                {t.text}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual} data-hero data-hero-visual>
          <div className={styles.sceneWrap} data-depth="0.4">
            <HeroScene />
          </div>
          <div className={`${styles.floatCard} ${styles.cardAge}`} data-float data-depth="1.2">
            <span className={styles.floatIcon}>
              <Icon name="users" size={20} />
            </span>
            <span>
              من <b>{site.ages.min}</b> لـ<b>{site.ages.max}</b> سنة
            </span>
          </div>
          <div className={`${styles.floatCard} ${styles.cardFree}`} data-float data-depth="0.9">
            <span className={`${styles.floatIcon} ${styles.floatIconYellow}`}>
              <Icon name="award" size={20} />
            </span>
            <span>الحصة الاولى مجانا</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
