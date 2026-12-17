"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapTextAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect user's motion preferences or mobile viewport
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    let ctx: gsap.Context | null = null;
    let timer: NodeJS.Timeout;
    let refreshTimer: NodeJS.Timeout;

    // Small delay to allow Next.js DOM to settle after route navigation
    timer = setTimeout(() => {
      ctx = gsap.context(() => {
        // Collect all potential text elements within <main> and <footer>
        const rawElements = Array.from(
          document.querySelectorAll<HTMLElement>(
            "main h1, main h2, main h3, main h4, main h5, main h6, main p, main li, main blockquote, main .eyebrow, main .lead, main .page-intro, main .service-card__number, main dt, main dd, footer h2, footer h3, footer h4, footer p, footer li"
          )
        );

        // Filter to valid text nodes
        const validElements = rawElements.filter((el) => {
          // Never animate inside header, nav, or interactive buttons
          if (
            el.closest("header") ||
            el.closest("nav") ||
            el.closest("button") ||
            el.closest(".no-gsap") ||
            el.hasAttribute("data-no-gsap") ||
            el.getAttribute("aria-hidden") === "true"
          ) {
            return false;
          }

          // If element has nested heading or paragraph, let the child animate instead of parent
          if (el.querySelector("h1, h2, h3, h4, h5, h6, p")) {
            return false;
          }

          // Check if there is actual visible text
          const text = el.textContent?.trim();
          if (!text || text.length === 0) return false;

          return true;
        });

        if (validElements.length === 0) return;

        // Group text elements by their logical container or card
        // This ensures cards and section headers animate independently as they scroll into view
        const triggerGroups = new Map<HTMLElement, HTMLElement[]>();

        validElements.forEach((el) => {
          const trigger =
            (el.closest(
              "article, .service-card, .statement-card, .audience-card, .section-heading, .statement-grid, .service-grid, .card, .team-card, .prose, .cta-section, .process-steps li, .responsibility-panel section, .faq-list details, form, section, footer"
            ) as HTMLElement) ||
            el.parentElement ||
            el;

          const group = triggerGroups.get(trigger) || [];
          group.push(el);
          triggerGroups.set(trigger, group);
        });

        // Setup GSAP animation for each group
        triggerGroups.forEach((elements, trigger) => {
          const rect = trigger.getBoundingClientRect();
          const isAboveTheFold = rect.top < window.innerHeight * 0.85;

          if (isAboveTheFold) {
            // Above-the-fold content: animate with smooth, visible cadence
            gsap.fromTo(
              elements,
              {
                opacity: 0,
                y: 32,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.85,
                ease: "power2.out",
                stagger: 0.08,
                clearProps: "transform",
                overwrite: "auto",
                delay: 0.1,
              }
            );
          } else {
            // Below-the-fold content: initialize at starting position and trigger when well in view
            gsap.set(elements, { opacity: 0, y: 38 });

            ScrollTrigger.create({
              trigger: trigger,
              start: "top 74%",
              once: true,
              onEnter: () => {
                gsap.to(elements, {
                  opacity: 1,
                  y: 0,
                  duration: 0.85,
                  ease: "power2.out",
                  stagger: 0.1,
                  clearProps: "transform",
                  overwrite: "auto",
                });
              },
            });
          }
        });

        // Re-calculate scroll positions once any asynchronous images load
        refreshTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 300);

        // Safety fallback: ensure no text remains hidden under any unexpected scroll/route edge case
        setTimeout(() => {
          validElements.forEach((el) => {
            if (window.getComputedStyle(el).opacity === "0") {
              gsap.to(el, {
                opacity: 1,
                y: 0,
                duration: 0.5,
                clearProps: "transform,opacity",
              });
            }
          });
        }, 2500);
      });
    }, 50);

    return () => {
      clearTimeout(timer);
      clearTimeout(refreshTimer);
      if (ctx) ctx.revert();
    };
  }, [pathname]);

  return null;
}

export default GsapTextAnimator;
