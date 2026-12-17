import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { CardHeader } from "./CardHeader";
import { CtaButton } from "./CtaButton";

export function SectionHeading({ eyebrow, title, text, align = "left" }: { eyebrow?: string; title: string; text?: string; align?: "left" | "center" }) {
  return <div className={`section-heading section-heading--${align}`}><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export function ServiceCard({ icon: Icon, number, title, text, href }: { icon?: LucideIcon; number?: string; title: string; text: string; href?: string }) {
  return (
    <article className="service-card">
      {number ? (
        <span className="service-card__number">{number}</span>
      ) : Icon ? (
        <span className="icon-tile" aria-hidden="true"><Icon size={24} strokeWidth={1.8} /></span>
      ) : null}
      <h3>{title}</h3>
      <p>{text}</p>
      {href && <Link className="text-link" href={href}>Learn more <ArrowRight size={16} aria-hidden="true" /></Link>}
    </article>
  );
}

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export function AudienceCard({
  label,
  title,
  text,
  href = "/contact",
  linkLabel,
  image,
}: {
  label: string;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
  image?: string;
}) {
  return (
    <article className="relative flex min-h-[548px] w-full flex-col items-start justify-between overflow-clip bg-[#ccd7e0] p-6 sm:p-9 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl group">
      {image && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_36.981%,#ffffff_71.341%)]" />
        </div>
      )}

      <CardHeader
        label={label}
        href={href}
        ariaLabel={linkLabel || `Explore ${title}`}
      />

      <div className="relative z-10 flex w-full flex-col items-start gap-4 text-justify">
        <h3
          style={{ fontWeight: 400, fontFamily: SF_PRO }}
          className="m-0 w-full max-w-[445px] text-[clamp(24px,2.2vw,28px)] font-normal !font-normal leading-[1.15] tracking-[-0.035em] text-black break-words"
        >
          {title}
        </h3>
        <p
          style={{ fontWeight: 400, fontFamily: SF_PRO }}
          className="m-0 w-full max-w-[445px] text-[15px] sm:text-[16px] font-normal leading-[1.4] tracking-[-0.02em] text-black"
        >
          {text}
        </p>
      </div>
    </article>
  );
}

export type AudienceItem = {
  label: string;
  title: string;
  text: string;
  image?: string;
  href?: string;
  linkLabel?: string;
};

export function AudienceSection({
  eyebrow,
  title,
  text,
  items,
  cta,
  variant = "soft",
  id = "audiences",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  items: AudienceItem[];
  cta?: { label: string; href: string };
  variant?: "soft" | "white" | "tint";
  id?: string;
}) {
  const bgClass = {
    soft: "section--soft",
    white: "bg-white",
    tint: "section--tint",
  }[variant];

  return (
    <section className={`section ${bgClass}`} id={id}>
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} text={text} />
        <div className="audience-grid">
          {items.map((item) => (
            <AudienceCard
              key={item.title}
              label={item.label}
              title={item.title}
              text={item.text}
              image={item.image}
              href={item.href || "/contact"}
              linkLabel={item.linkLabel}
            />
          ))}
        </div>
        {cta && (
          <div className="audience-cta-row">
            <Link
              href={cta.href}
              style={{ color: "#fff" }}
              className="audience-cta-btn group"
            >
              <span>{cta.label}</span>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return <ol className="process-steps">{steps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>;
}

export function CheckList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return <ul className={`check-list check-list--${columns}`}>{items.map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}

export function ResponsibilityPanel({ columns }: { columns: { title: string; items: string[] }[] }) {
  return <div className="responsibility-panel">{columns.map((column) => <section key={column.title}><h3>{column.title}</h3><ul>{column.items.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul></section>)}</div>;
}

export function StatementCard({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text: string;
  light?: boolean;
}) {
  return (
    <div className={`statement-card ${light ? "statement-card--light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export function TeamCard({
  name,
  title,
  initials,
  biography,
  responsibilities,
}: {
  name: string;
  title: string;
  initials: string;
  biography: string;
  responsibilities: readonly string[];
}) {
  return (
    <article className="team-card">
      <div className="team-card__avatar" aria-hidden="true">
        {initials}
      </div>
      <div className="team-card__body">
        <p className="eyebrow">{title}</p>
        <h2>{name}</h2>
        <p>{biography}</p>
        <h3>Areas of responsibility</h3>
        <ul>
          {responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="faq-list">{items.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

export function CTASection({ eyebrow = "Start a conversation", title, text, label = "Request information", href = "/contact" }: { eyebrow?: string; title: string; text: string; label?: string; href?: string }) {
  return (
    <section className="cta-section">
      <div className="container cta-section__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <CtaButton href={href} variant="light">
          {label}
        </CtaButton>
      </div>
    </section>
  );
}
