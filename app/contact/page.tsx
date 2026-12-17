import type { Metadata } from "next";
import { ContactForm } from "../components/ContactForm";
import { Locations } from "../components/Locations";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageLayout } from "../components/PageLayout";
export const metadata: Metadata = { title: "Contact", description: "Contact Freedom Health Club about care information, healthcare operations, public programs, or partnership opportunities.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <PageLayout>
    <section className="contact-hero"><div className="container"><Breadcrumbs current="Contact" /><p className="eyebrow">Contact Freedom</p><h1>Tell us what kind of help you need.</h1><p>Call us about care information, healthcare operations, pharmacy, technology, public programs, research, workforce, or partnership inquiries.</p></div></section>
    <section className="section"><div className="container contact-layout"><aside className="contact-aside"><p className="eyebrow">Before you begin</p><h2>Choose the inquiry that best matches your need.</h2><ul><li><strong>Individuals &amp; families</strong><span>Questions about care information and support options.</span></li><li><strong>Organizations</strong><span>Operations, pharmacy, technology, public programs, research, workforce, or quality.</span></li><li><strong>Other inquiries</strong><span>General business or partnership conversations.</span></li></ul><div className="privacy-card"><strong>Protect private information</strong><p>Do not include diagnoses, records, insurance details, Social Security numbers, or other private health information.</p></div><div className="emergency-note"><strong>This is not an emergency service.</strong><p>In the United States, call 911 for a medical emergency.</p></div></aside><div className="form-panel"><h2>Send a general inquiry.</h2>{process.env.CONTACT_FORM_ENDPOINT ? <><p>Required fields are marked with an asterisk.</p><ContactForm /></> : <p>Online inquiry delivery is not yet available. Please call <a href="tel:+15023776786">(502) 377-6786</a> or use TTY 711. Do not send medical records through a general website inquiry.</p>}</div></div></section>
    <section className="section section--tint"><div className="container"><div className="section-heading"><p className="eyebrow">Contact details</p><h2>Louisville, Kentucky.</h2><p>Call <a href="tel:+15023776786">(502) 377-6786</a>, TTY 711. Secure clinical fax: (502) 406-6151; verify the receiving team before sending records. Utilization management hours: Monday–Friday, 8:00 a.m.–6:00 p.m. Eastern. This is a corporate address, not an advertised walk-in care location.</p></div><Locations /></div></section>
  </PageLayout>;
}
