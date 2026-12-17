"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type ShowcaseService = {
  number: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  description: string;
};

type ServicesShowcaseProps = {
  title?: string;
  count?: string;
  services: ShowcaseService[];
  scopeNoticeText?: string;
  id?: string;
};

export function ServicesShowcase({
  title = "Services",
  count,
  services,
  scopeNoticeText,
  id = "services-showcase",
}: ServicesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      if (bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: bodyRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeService = services[activeIndex] || services[0];

  return (
    <section ref={sectionRef} className="section services-showcase-section" id={id}>
      <div className="container">
        {/* Top Header matching "Research & Workforce" text: clamp(44px,7.2vw,108px), SF Pro, 400 weight, 0.95 line-height */}
        <div ref={headerRef} className="services-showcase__header will-change-transform">
          <h2
            style={{
              fontWeight: 400,
              lineHeight: 0.95,
              fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
            }}
            className="services-showcase__title m-0 text-[clamp(44px,7.2vw,108px)] font-normal !font-normal tracking-[-0.04em] text-[#000000]"
          >
            {title}
          </h2>
        </div>

        {/* Two-column layout */}
        <div ref={bodyRef} className="services-showcase__body will-change-transform">
          {/* Left Column: Numbered Service List */}
          <div className="services-showcase__list" role="tablist" aria-label="Services List">
            {services.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  type="button"
                  key={service.title}
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`services-showcase__item ${isActive ? "services-showcase__item--active" : ""}`}
                >
                  <span className="services-showcase__item-number">{service.number}</span>
                  <span className="services-showcase__item-title">{service.title}</span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Preview */}
          <div className="services-showcase__preview">
            <div className="services-showcase__image-wrap">
              <img
                key={activeService.image}
                src={activeService.image}
                alt={activeService.imageAlt}
                loading="lazy"
                decoding="async"
                className="services-showcase__image"
              />
            </div>

            <p className="services-showcase__description">
              {activeService.description}
            </p>

            <div className="services-showcase__action">
              <Link href={activeService.href} className="services-showcase__button group">
                <span>Explore {activeService.title}</span>
                <ArrowRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="services-showcase__button-icon"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesShowcase;
