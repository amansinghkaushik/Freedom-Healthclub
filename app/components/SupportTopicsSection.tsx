"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Support topics section — Figma node 19:1519 ("Desktop - 8").
 *
 * White background, max 1440px wide, with dedicated GSAP ScrollTrigger
 * text and card appearance animations for the heading and 6 topic cards.
 */

type Topic = {
  number: string;
  label: string;
  image: string;
  /** Position and width on the desktop stage (Figma ml / mt / width). */
  placement: string;
  /** Card fill. Cards 03 and 04 sit on white darkened by 30%, as in Figma. */
  fill: string;
};

const TOPICS: Topic[] = [
  {
    number: "01",
    label: "Community support",
    image: "/SupportCommunity.png",
    placement: "lg:left-0 lg:top-0 lg:w-[29.889%]",
    fill: "bg-white",
  },
  {
    number: "02",
    label: "Home-based support",
    image: "/SupportHomeBased.png",
    placement: "lg:left-[5.756%] lg:top-[330px] lg:w-[29.963%]",
    fill: "bg-white",
  },
  {
    number: "03",
    label: "Care coordination",
    image: "/SupportCareCoordination.png",
    placement: "lg:left-[31.439%] lg:top-0 lg:w-[29.963%]",
    fill: "bg-[#b3b3b3]",
  },
  {
    number: "04",
    label: "Medication support",
    image: "/SupportMedication.png",
    placement: "lg:left-[37.934%] lg:top-[330px] lg:w-[29.889%]",
    fill: "bg-[#b3b3b3]",
  },
  {
    number: "05",
    label: "Rehabilitation support",
    image: "/SupportRehabilitation.png",
    placement: "lg:left-[62.952%] lg:top-0 lg:w-[29.963%]",
    fill: "bg-white",
  },
  {
    number: "06",
    label: "Wellness support",
    image: "/SupportWellness.png",
    placement: "lg:left-[70.111%] lg:top-[330px] lg:w-[29.889%]",
    fill: "bg-white",
  },
];

export function SupportTopicsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRowRef = useRef<HTMLDivElement>(null);
  const cardsListRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Heading row appearance
      if (headingRowRef.current) {
        gsap.fromTo(
          headingRowRef.current.children,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: headingRowRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      // 2. The 6 topic cards cascading appearance
      if (cardsListRef.current) {
        gsap.fromTo(
          cardsListRef.current.children,
          {
            opacity: 0,
            y: 44,
            scale: 0.94,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: cardsListRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="support-topics-title"
      data-no-gsap="true"
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
      }}
      className="no-gsap w-full bg-white font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-black"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-20 px-6 py-20 sm:px-[45px] lg:gap-[175px] lg:py-[169px]">
        {/* Heading row: 187px tall, title top aligned, note bottom aligned */}
        <div
          ref={headingRowRef}
          className="flex w-full flex-col items-start gap-6 lg:h-[187px] lg:flex-row lg:items-center lg:justify-between"
        >
          <h2
            id="support-topics-title"
            style={{
              fontWeight: 400,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
            }}
            className="m-0 w-full max-w-[544px] text-[clamp(36px,7vw,64px)] font-normal !font-normal leading-none tracking-[-0.04em] lg:h-full lg:w-[544px] lg:shrink-0 will-change-transform"
          >
            Questions you can bring to Freedom.
          </h2>
          <div className="flex w-full max-w-[373px] flex-col justify-end lg:h-full lg:w-[373px] lg:shrink-0">
            <p
              style={{
                fontWeight: 400,
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
              }}
              className="m-0 text-justify text-[16px] font-normal leading-none tracking-[-0.04em] will-change-transform"
            >
              Helping individuals, families, and healthcare organizations
              navigate care options with greater clarity and confidence.
            </p>
          </div>
        </div>

        {/* Cards: 312px tall, 16px radius, 36px padding */}
        <ol
          ref={cardsListRef}
          className="m-0 grid w-full list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:relative lg:block lg:h-[642px] min-[1440px]:w-[1355px]"
        >
          {TOPICS.map((topic) => (
            <li
              key={topic.number}
              className={`relative flex h-[312px] flex-col items-start justify-between overflow-clip rounded-[16px] p-9 lg:absolute will-change-transform ${topic.placement} ${topic.fill}`}
            >
              {/* Natural 1:1 image framing — no artificial zoom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <img
                  src={topic.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={406}
                  height={312}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/25" />
              </div>

              <span
                style={{
                  fontWeight: 400,
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                }}
                className="relative block w-full text-[36px] font-normal leading-none tracking-[-0.04em] text-white will-change-transform"
              >
                {topic.number}
              </span>
              <h3
                style={{
                  fontWeight: 400,
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                }}
                className="relative m-0 w-full text-[36px] font-normal !font-normal leading-none tracking-[-0.04em] text-white will-change-transform"
              >
                {topic.label}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default SupportTopicsSection;
