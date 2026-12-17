import type { Metadata } from "next";
import { EditorialHeader } from "../components/EditorialHeader";
import { PageLayout } from "../components/PageLayout";
import { UMSidebar } from "../components/UMSidebar";
import { affirmativeStatement } from "../content/um";

export const metadata: Metadata = {
  title: "Utilization Management",
  description: "A public guide to review requests, criteria, appeals, and contact routes.",
  alternates: { canonical: "/um" },
};

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export default function UMPage() {
  return (
    <PageLayout>
      <EditorialHeader
        ariaLabel="Utilization Management Hero"
        title="How care requests are reviewed."
        intro="Utilization management checks whether care requested by a provider meets a health plan's coverage rules and accepted medical standards. The plan and state rules for your case govern the final process."
      />

      {/* Main Content Section with Options Sidebar */}
      <section
        style={{ fontFamily: SF_PRO }}
        className="w-full bg-white py-12 sm:py-16 text-black"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
            {/* Sidebar aligned with the content below */}
            <UMSidebar currentPath="/um" />

            {/* Right Content Area */}
            <div className="flex-1 max-w-[840px] prose">
              <h2>What a review may cover</h2>
              <p>
                Reviews may happen before care, during care, after care, or for a medication request. Qualified nurses and pharmacists may perform initial review. A physician makes a clinical nonapproval decision under the program described in the website outline.
              </p>

              <h2>Decision time frames</h2>
              <p>
                The outline lists baseline targets of 72 hours for urgent pre-service requests, 15 calendar days for nonurgent pre-service requests, 24 hours for urgent concurrent requests, and 30 calendar days for retrospective requests. Some products and states require faster decisions. For example, affected Medicare Advantage and Medicaid prior authorization requests generally have a seven-calendar-day standard and 72-hour expedited limit under{" "}
                <a
                  href="https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CMS-0057-F
                </a>
                . Your plan&apos;s rules and the case notice control.
              </p>

              <h2>How to reach us</h2>
              <p>
                Call <a href="tel:+15023776786">(502) 377-6786</a>, TTY 711, or use secure clinical fax (502) 406-6151. Hours: Monday–Friday, 8:00 a.m.–6:00 p.m. Eastern. The dedicated toll-free UM line and provider portal have not yet been assigned for publication.
              </p>

              <h2>How decisions are made</h2>
              <p>{affirmativeStatement}</p>

              <p>
                FHC does not claim URAC accreditation. Any future accreditation claim or seal requires confirmation of the award and approved details.
              </p>

              <p className="review-note">
                Content basis: FHC URAC-Ready Website Outline, October 19, 2026. Clinical and regulatory wording requires the organization&apos;s formal content review before use as a controlling policy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
