import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageLayout } from "./components/PageLayout";

export default function NotFound() {
  return (
    <PageLayout>
      <section className="not-found info-hero">
        <div className="container narrow" style={{ padding: "80px 0" }}>
          <p className="eyebrow">Page not found</p>
          <h1>We couldn’t find that page.</h1>
          <p className="lead" style={{ marginBottom: "32px" }}>
            The link may be outdated, or the page may have moved.
          </p>
          <Link className="button button--primary" href="/">
            Return to the homepage <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}

