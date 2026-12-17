import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialHeader } from "../../components/EditorialHeader";
import { PageLayout } from "../../components/PageLayout";
import { UMSidebar } from "../../components/UMSidebar";
import { umPages } from "../../content/um";

type Slug = keyof typeof umPages;

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export function generateStaticParams() {
  return Object.keys(umPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = umPages[slug as Slug];
  return {
    title: page?.title ?? "UM information",
    alternates: { canonical: `/um/${slug}` },
  };
}

export default async function UMDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!(slug in umPages)) notFound();
  const page = umPages[slug as Slug];

  return (
    <PageLayout>
      <EditorialHeader
        ariaLabel={`${page.title} Hero`}
        title={page.title}
        intro={page.intro}
      />

      {/* Main Content Section with Options Sidebar */}
      <section
        style={{ fontFamily: SF_PRO }}
        className="w-full bg-white py-12 sm:py-16 text-black"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
            {/* Sidebar aligned with content */}
            <UMSidebar currentPath={`/um/${slug}`} />

            {/* Right Content Area */}
            <div className="flex-1 max-w-[840px] prose">
              {page.sections.map((section) => (
                <section key={section.heading} className="um-section mb-10">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {"link" in section && section.link && (
                    <p>
                      <Link className="text-link" href={section.link.href}>
                        {section.link.label} →
                      </Link>
                    </p>
                  )}
                </section>
              ))}
              <p className="review-note">
                Content basis: FHC URAC-Ready Website Outline, October 19, 2026. Confirm the applicable plan, state, and case notice before relying on a time frame or submission route.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
