import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { HERO } from "@/content/site";
import { Pending, btnBrass } from "./parts";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/mission-values", label: "Mission & Values" },
  { to: "/programmes", label: "Programmes" },
  { to: "/activities", label: "Activities" },
  { to: "/resources", label: "Resources" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

function Logo() {
  return (
    <Link
      to="/"
      className="flex min-w-0 items-center gap-3"
      aria-label="Lover of Deen Institution Online — Home"
    >
      <img
        src="/favicon.svg"
        alt=""
        width={40}
        height={40}
        className="size-10 shrink-0 rounded-md"
      />
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-xl font-semibold text-primary-deep">
          Lover of Deen
        </span>
        <span className="block truncate text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Institution Online
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 sm:px-8">
        <Logo />
        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    activeOptions={{ exact: n.to === "/" }}
                    className="rounded-md px-3 py-2 text-[0.95rem] font-medium text-foreground/80 hover:bg-secondary hover:text-foreground data-[status=active]:text-primary data-[status=active]:underline data-[status=active]:decoration-brass data-[status=active]:decoration-2 data-[status=active]:underline-offset-8"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link to="/donate" className={`${btnBrass} hidden sm:inline-flex`}>
            Donate
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground hover:bg-secondary xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-border bg-background xl:hidden"
        >
          <ul className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 font-medium hover:bg-secondary data-[status=active]:text-primary"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/donate" onClick={() => setOpen(false)} className={`${btnBrass} w-full`}>
                Donate
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

const linkCls =
  "text-primary-foreground/85 underline-offset-4 hover:text-primary-foreground hover:underline";

export function SiteFooter() {
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-2xl">Lover of Deen</p>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
            Institution Online
          </p>
          <p className="mt-4 text-[0.95rem] text-primary-foreground/85">{HERO.footer}</p>
        </div>
        <nav aria-label="Quick links">
          <h2 className="text-base font-semibold text-brass">Quick links</h2>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            {NAV.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/donate" className={linkCls}>
                Donate / Support us
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Policies">
          <h2 className="text-base font-semibold text-brass">Policies</h2>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            <li>
              <Link to="/privacy" className={linkCls}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={linkCls}>
                Terms &amp; Disclaimer
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className={linkCls}>
                Accessibility
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-semibold text-brass">Contact</h2>
          <dl className="mt-3 space-y-2 text-[0.95rem]">
            <div className="flex flex-wrap items-center gap-2">
              <dt>Email:</dt>
              <dd>
                <Pending />
              </dd>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <dt>Phone:</dt>
              <dd>
                <Pending />
              </dd>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <dt>Social media:</dt>
              <dd>
                <Pending />
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-[0.95rem]">
            <Link to="/contact" className={linkCls}>
              Send us a message
            </Link>
          </p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-primary-foreground/75 sm:px-8">
          © {new Date().getFullYear()} Lover of Deen Institution Online. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
