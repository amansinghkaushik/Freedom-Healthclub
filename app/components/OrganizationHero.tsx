"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CtaButton } from "./CtaButton";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type OrganizationHeroProps = {
  title: string;
  intro: string;
  actionLabel?: string;
  actionHref?: string;
  image: string;
  imageAlt?: string;
};

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export function OrganizationHero({
  title,
  intro,
  actionLabel = "Explore an Organizational needs",
  actionHref = "/contact",
  image,
  imageAlt = "",
}: OrganizationHeroProps) {
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imgElementRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Entrance timeline on load with smooth, elegant pacing
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        delay: 0.1,
      });

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 44 },
          { opacity: 1, y: 0, duration: 0.85, clearProps: "transform" }
        );
      }

      if (introRef.current) {
        tl.fromTo(
          introRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.75, clearProps: "transform" },
          "-=0.5"
        );
      }

      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
          "-=0.4"
        );
      }

      if (imageContainerRef.current) {
        tl.fromTo(
          imageContainerRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, clearProps: "transform" },
          "-=0.45"
        );
      }

      // Ultra-prominent Parallax effect on hero image: scrolls deeply along Y axis with user scroll
      if (imgElementRef.current && imageContainerRef.current) {
        gsap.fromTo(
          imgElementRef.current,
          {
            yPercent: -22,
            scale: 1.12,
          },
          {
            yPercent: 22,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: imageContainerRef.current,
              start: "clamp(top bottom)",
              end: "clamp(bottom top)",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );

        // Ensure ScrollTrigger calibrates exact offsets once image is decoded/loaded
        const img = imgElementRef.current;
        if (!img.complete) {
          img.addEventListener("load", () => {
            ScrollTrigger.refresh();
          }, { once: true });
        } else {
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [image, pathname]);

  return (
    <section
      ref={sectionRef}
      aria-label={`${title} Hero`}
      data-no-gsap="true"
      className="no-gsap w-full bg-white pt-10 pb-12 sm:pt-14 sm:pb-16 text-black"
      style={{ fontFamily: SF_PRO }}
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
        {/* Main Title: SF Pro Regular, tracking -4%, tight line-height matching Figma reference */}
        <h1
          ref={titleRef}
          style={{
            fontWeight: 400,
            lineHeight: 0.95,
            fontFamily: SF_PRO,
          }}
          className="m-0 text-[clamp(44px,7.2vw,108px)] font-normal !font-normal tracking-[-0.04em] text-[#000000] will-change-transform"
        >
          {title}
        </h1>

        {/* Intro Paragraph: Max ~440px wide, clean 3-4 line block */}
        <p
          ref={introRef}
          style={{
            fontWeight: 400,
            fontFamily: SF_PRO,
          }}
          className="mt-5 max-w-[440px] text-left text-[clamp(15px,1.2vw,18px)] leading-[1.38] text-[#000000] will-change-transform"
        >
          {intro}
        </p>

        {/* Action CTA Button: Dark navy, white text, arrow right */}
        <div ref={ctaRef} className="mt-7 will-change-transform">
          <CtaButton href={actionHref}>
            {actionLabel}
          </CtaButton>
        </div>

        {/* Full Container Width Hero Visual with Y-axis Scroll Parallax */}
        <div
          ref={imageContainerRef}
          className="mt-10 sm:mt-14 w-full h-[340px] sm:h-[480px] md:h-[580px] lg:h-[640px] overflow-hidden relative rounded-none will-change-transform"
        >
          <img
            ref={imgElementRef}
            src={image}
            alt={imageAlt || title}
            className="absolute inset-x-0 -top-[40%] w-full h-[180%] object-cover object-center select-none will-change-transform rounded-none"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

export default OrganizationHero;
