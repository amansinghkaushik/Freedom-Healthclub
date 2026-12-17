import Link from "next/link";
import { PageLayout } from "./PageLayout";
import { EditorialHeader } from "./EditorialHeader";

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export function InformationPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <PageLayout>
      <EditorialHeader eyebrow={eyebrow} title={title} intro={intro} />

      <section
        className="section bg-white text-black py-16 sm:py-20"
        style={{ fontFamily: SF_PRO }}
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
          <div className="max-w-[880px] prose">
            {children}
            <div className="mt-14 pt-8 border-t border-[#e2e8f0] text-[15px] leading-relaxed text-[#405b66]">
              For questions or another format, call{" "}
              <a
                href="tel:+15023776786"
                className="text-[#003563] underline font-medium"
              >
                (502) 377-6786
              </a>{" "}
              or use TTY 711.{" "}
              <Link
                href="/contact"
                className="text-[#003563] underline font-medium"
              >
                General contact information
              </Link>
              .
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
