import type { Metadata } from "next";
import { InformationPage } from "../components/InformationPage";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" } };
export default function TermsPage() { return <InformationPage eyebrow="Website terms" title="Terms of use" intro="This site offers general information about Freedom Health Club Corp and ways to reach the team."><h2>Information only</h2><p>Website content is not medical advice, a coverage decision, an offer of care, or a guarantee of services. Your health plan documents and case notices control coverage, review, and appeal rights.</p><h2>Safe communication</h2><p>Do not use the public form for medical records, urgent requests, or emergencies. In a U.S. medical emergency, call 911.</p><h2>Updates</h2><p>Content may change as services, registrations, and policies are confirmed. A comprehensive counsel-approved terms document is pending.</p></InformationPage>; }

