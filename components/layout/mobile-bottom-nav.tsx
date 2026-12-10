"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/theme/theme-toggle";
import { legalNav, mainNav } from "@/lib/site";

type IconName = "home" | "services" | "portfolio" | "contact" | "more";

function NavIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" /><path d="M9 21v-8h6v8" /></>,
    services: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18M12 12v9" /></>,
    portfolio: <><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M8 12v4m4-5v5m4-3v3" /></>,
    contact: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    more: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const primaryLinks: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Services", href: "/services", icon: "services" },
  { label: "Portfolio", href: "/portfolio", icon: "portfolio" },
  { label: "Contact", href: "/contact", icon: "contact" },
];

const moreLinks = mainNav.filter(({ href }) => !primaryLinks.some((link) => link.href === href));

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export default function MobileBottomNav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreActive = open || moreLinks.some(({ href }) => isActive(pathname, href)) || legalNav.some(({ href }) => isActive(pathname, href));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        moreButtonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {primaryLinks.map(({ label, href, icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link key={href} href={href} className="mobile-bottom-link" data-active={active} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
              <NavIcon name={icon} />
              <span>{label}</span>
            </Link>
          );
        })}
        <button ref={moreButtonRef} type="button" className="mobile-bottom-link" data-active={moreActive} aria-expanded={open} aria-controls="mobile-more-menu" onClick={() => setOpen((value) => !value)}>
          <NavIcon name="more" />
          <span>More</span>
        </button>
      </nav>
      {open && (
        <>
          <button type="button" className="mobile-more-backdrop" aria-label="Close More menu" tabIndex={-1} onClick={() => setOpen(false)} />
          <nav id="mobile-more-menu" className="mobile-more-menu" aria-label="More pages">
            <div className="mobile-more-links">
              {moreLinks.map(({ label, href }) => (
                <Link key={href} href={href} aria-current={isActive(pathname, href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
              ))}
              {legalNav.map(({ label, href }) => (
                <Link key={href} href={href} aria-current={isActive(pathname, href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
              ))}
            </div>
            <ThemeToggle inline className="mt-3" />
          </nav>
        </>
      )}
    </>
  );
}
