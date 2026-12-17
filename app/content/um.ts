export const umLinks = [
  { href: "/um/members", label: "For members" },
  { href: "/um/providers", label: "For providers" },
  { href: "/um/clients", label: "For health plans" },
  { href: "/um/criteria", label: "Clinical review criteria" },
  { href: "/um/appeals", label: "Appeals & complaints" },
  { href: "/um/reports", label: "Transparency reports" },
] as const;

export const affirmativeStatement = "Freedom Health Club Corp makes utilization management decisions based only on the appropriateness of care and service and the existence of coverage. We do not reward anyone for issuing denials and we do not offer financial incentives that encourage underutilization.";

export const umPages = {
  members: {
    title: "For members",
    intro: "A review checks whether requested care meets your health plan's coverage rules and clinical standards. Your plan and the notice you receive give the rules for your case.",
    sections: [
      { heading: "When your doctor asks for approval", paragraphs: ["Your doctor sends a request and the needed records through the approved secure channel. A qualified reviewer checks the request against your plan's rules and clinical criteria. You and your doctor receive a decision and next steps.", "Do not send medical records through this website's general contact form. Ask your provider or health plan which secure channel to use."] },
      { heading: "Your rights", paragraphs: ["You may ask for the reason for a decision and a free copy of the criteria used. You may ask how to appeal, request an urgent appeal when a delay could harm your health, name a representative, and file a complaint.", "You may request free language assistance, auxiliary aids, or an alternate format. You may also raise a discrimination concern."], link: { href: "/language-assistance", label: "Language and accessibility help" } },
      { heading: "If care is not approved", paragraphs: ["Read the decision notice first. It should explain the reason, the appeal route, where to send your appeal, and the deadline that applies to your plan. Keep a copy of the notice and any records you send.", "The outline lists program baselines of 72 hours for urgent appeals, 30 calendar days for standard pre-service appeals, and 60 calendar days for post-service appeals. Shorter plan or state rules may apply. Confirm the deadline on your own notice."], link: { href: "/um/appeals", label: "Appeals and complaints" } },
      { heading: "Questions and complaints", paragraphs: ["Call (502) 377-6786 or TTY 711 for general guidance. For an urgent care need, contact your treating provider or health plan at the number on your plan card. The dedicated toll-free UM number is not yet published.", "You can make a complaint at any time. Your concern should not affect the care or service you receive."], link: { href: "/report-a-concern", label: "Report a concern" } },
    ],
  },
  providers: {
    title: "For providers",
    intro: "Use a secure channel for clinical records and authorization requests. The general website form is for nonclinical inquiries only.",
    sections: [
      { heading: "Submit a request", paragraphs: ["Call (502) 377-6786 to confirm the applicable intake route and required information. Secure clinical fax: (502) 406-6151. Verify the receiving team and product line before transmitting records.", "A provider portal and electronic prior authorization channel are not yet listed as live. Do not assume this website accepts clinical submissions."] },
      { heading: "Hours and urgent requests", paragraphs: ["Published UM hours are Monday–Friday, 8:00 a.m.–6:00 p.m. Eastern (7:00 a.m.–5:00 p.m. Central for Texas callers), including most federal holidays except New Year's Day, Thanksgiving Day, and Christmas Day.", "For a time-sensitive case outside these hours, use the patient's health plan instructions and call the main number for current FHC routing. Do not submit urgent medical details in a public form."] },
      { heading: "Criteria and peer discussion", paragraphs: ["Ask for the specific criteria used for a decision at no charge. A treating provider may ask to speak with a physician reviewer. Call the main number to arrange a peer discussion and confirm availability."], link: { href: "/um/criteria", label: "How criteria are selected" } },
      { heading: "Decision and appeal notices", paragraphs: ["The written notice for a nonapproval should explain the principal clinical and coverage reasons and the relevant appeal route. A provider acting for a member should follow the member's plan instructions and authorization requirements."], link: { href: "/um/appeals", label: "Appeal information" } },
    ],
  },
  clients: {
    title: "For health plans and clients",
    intro: "Explore how a utilization management engagement would be scoped, staffed, monitored, and documented.",
    sections: [
      { heading: "Scope a program", paragraphs: ["Prospective, concurrent, retrospective, medical, behavioral health, and pharmacy review may require different criteria, licensed reviewers, product rules, and reporting. FHC confirms its permitted scope and state registrations before accepting any delegated work."] },
      { heading: "Oversight and reporting", paragraphs: ["A proposed implementation should define client criteria, decision time frames, reviewer qualifications, appeal independence, delegation oversight, privacy responsibilities, and performance reporting. No specific contract, accreditation, or state authorization is implied by this page."] },
      { heading: "Request a proposal", paragraphs: ["Contact the team with the product line, states, volume, and requested scope. Do not include member records in a proposal inquiry."], link: { href: "/contact", label: "Start a nonclinical inquiry" } },
    ],
  },
  criteria: {
    title: "Clinical review criteria and technology",
    intro: "Review criteria should be relevant to the requested service and the member's health plan. You can request the criteria used for a specific decision without charge.",
    sections: [
      { heading: "How criteria are chosen", paragraphs: ["A client's coverage policies and specified criteria come first. Where applicable, reviewers may use nationally recognized evidence-based criteria or criteria adopted by the UM committee. Criteria require periodic review and reviewer consistency checks."] },
      { heading: "Request the criteria used", paragraphs: ["Call (502) 377-6786 or use the secure clinical fax (502) 406-6151. State the decision or reference number through the secure channel. Do not enter member identifiers in the website form."] },
      { heading: "Automation", paragraphs: ["The policy outline describes approval-only automated review with physician oversight. An automated tool must not make a denial. The exact tools and use cases have not been confirmed for public disclosure, so this site does not claim that a tool is currently in use."] },
      { heading: "Prior authorization lists", paragraphs: ["The applicable health plan's published list and step-therapy protocols govern its members. FHC will add verified client links here as they are supplied. Ask the plan or call the number above if you cannot find the list."] },
    ],
  },
  appeals: {
    title: "Appeals and complaints",
    intro: "A decision notice should tell you why a request was not approved and how to challenge it. Follow the deadline and address in your own notice.",
    sections: [
      { heading: "Appeal a decision", paragraphs: ["Keep the decision notice. Include the reason you disagree, supporting information from your provider, and any required representative authorization. Ask for an expedited appeal if waiting could seriously harm your health.", "The outline lists 72 hours for urgent appeals, 30 calendar days for standard pre-service appeals, and 60 calendar days for post-service appeals as program baselines. Your plan or state may require a shorter period. The deadline in the case notice controls."] },
      { heading: "Independent review", paragraphs: ["If an internal appeal does not resolve the issue, your notice should explain any independent external review available under your plan and state rules. Some urgent cases have an earlier external route. Ask your plan for the correct process."] },
      { heading: "File a complaint", paragraphs: ["You may complain about a delay, communication, reviewer conduct, privacy, language access, or quality concern. Call (502) 377-6786, TTY 711, or write to Freedom Health Club Corp at the Louisville address shown below. Do not send clinical records through the general contact form."] , link: { href: "/report-a-concern", label: "Ways to report a concern" } },
    ],
  },
  reports: {
    title: "Prior authorization transparency reports",
    intro: "This page will hold annual, de-identified prior authorization measures when reportable activity and approved data are available.",
    sections: [
      { heading: "Reporting status", paragraphs: ["No verified FHC prior authorization data set has been supplied for publication. Approval, denial, appeal, extension, and decision-time figures are therefore not displayed. We will not present zeroes as though they were measured results.", "The website outline targets a first report by March 31, 2027 for 2026 activity, where applicable. The reporting obligation and product lines require confirmation before publication."] },
      { heading: "Planned measures", paragraphs: ["The planned report will identify items and services requiring prior authorization; standard and expedited approval and denial rates; approvals after appeal; extensions; and average and median decision times. A future report should state the product lines and methodology and offer accessible HTML plus machine-readable data."] },
    ],
  },
} as const;
