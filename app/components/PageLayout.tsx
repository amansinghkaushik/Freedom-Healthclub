import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const SF_PRO_FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export function PageLayout({
  children,
  header,
}: {
  children: React.ReactNode;
  header?: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-[#0c1822]"
      style={{ fontFamily: SF_PRO_FONT }}
    >
      {header !== undefined ? header : <Navbar />}
      <main id="main-content" style={{ fontFamily: SF_PRO_FONT }}>{children}</main>
      <Footer />
    </div>
  );
}
