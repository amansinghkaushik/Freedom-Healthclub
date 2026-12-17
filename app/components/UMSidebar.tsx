import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { umLinks } from "../content/um";

type UMSidebarProps = {
  currentPath?: string;
};

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export function UMSidebar({ currentPath = "/um" }: UMSidebarProps) {
  return (
    <aside
      aria-label="Utilization Management Navigation"
      style={{ fontFamily: SF_PRO }}
      className="w-full lg:w-[280px] xl:w-[320px] shrink-0 lg:sticky lg:top-[120px] self-start"
    >
      <div className="flex flex-col gap-3 rounded-2xl bg-[#f8fafc] p-4 sm:p-5 border-0 shadow-xs">
        <div className="px-3 py-1">
          <p className="m-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
            UM Navigation
          </p>
        </div>

        <nav className="flex flex-col gap-1.5" aria-label="Utilization management options">
          {(() => {
            const isOverviewActive = currentPath === "/um";
            return (
              <Link
                href="/um"
                style={{
                  backgroundColor: isOverviewActive ? "#003563" : "transparent",
                  color: isOverviewActive ? "#ffffff" : "#0c1822",
                }}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[15px] leading-tight no-underline transition-all duration-150 ${
                  isOverviewActive
                    ? "!text-white shadow-sm font-medium"
                    : "text-[#0c1822] hover:bg-[#e2e8f0]/70 font-normal"
                }`}
              >
                <span
                  style={{ color: isOverviewActive ? "#ffffff" : "#0c1822" }}
                  className={isOverviewActive ? "!text-white font-medium" : "text-[#0c1822]"}
                >
                  Overview
                </span>
                <ChevronRight
                  size={16}
                  color={isOverviewActive ? "#ffffff" : "#94a3b8"}
                  className={`shrink-0 transition-transform duration-150 ${
                    isOverviewActive
                      ? "text-white translate-x-0.5"
                      : "text-[#94a3b8] group-hover:text-[#003563] group-hover:translate-x-0.5"
                  }`}
                />
              </Link>
            );
          })()}

          {umLinks.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  backgroundColor: isActive ? "#003563" : "transparent",
                  color: isActive ? "#ffffff" : "#0c1822",
                }}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[15px] leading-tight no-underline transition-all duration-150 ${
                  isActive
                    ? "!text-white shadow-sm font-medium"
                    : "text-[#0c1822] hover:bg-[#e2e8f0]/70 font-normal"
                }`}
              >
                <span
                  style={{ color: isActive ? "#ffffff" : "#0c1822" }}
                  className={isActive ? "!text-white font-medium" : "text-[#0c1822]"}
                >
                  {link.label}
                </span>
                <ChevronRight
                  size={16}
                  color={isActive ? "#ffffff" : "#94a3b8"}
                  className={`shrink-0 transition-transform duration-150 ${
                    isActive
                      ? "text-white translate-x-0.5"
                      : "text-[#94a3b8] group-hover:text-[#003563] group-hover:translate-x-0.5"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

export default UMSidebar;
