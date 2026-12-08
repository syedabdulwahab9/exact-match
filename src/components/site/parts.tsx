import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import type { Post, Programme } from "@/content/site";
import { cn } from "@/lib/utils";

/** Clearly marked placeholder for details the institution has not confirmed yet. */
export function Pending({ children = "To be confirmed" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-dashed border-brass-foreground/50 bg-brass-soft px-2 py-0.5 text-sm font-medium text-brass-foreground">
      {children}
    </span>
  );
}

export function DraftNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-md border border-dashed border-brass-foreground/40 bg-brass-soft px-4 py-3 text-sm text-brass-foreground">
      {children}
    </p>
  );
}

export function Arch({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 260" fill="none" aria-hidden="true" className={className}>
      <path
        d="M10 258V110C10 62 48 30 100 4c52 26 90 58 90 106v148"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M30 258V114c0-38 30-64 70-86 40 22 70 48 70 86v144"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".6"
      />
      <path
        d="M52 258V120c0-28 20-46 48-62 28 16 48 34 48 62v138"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".35"
      />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="flex items-center gap-3 text-brass" aria-hidden="true">
      <span className="h-px w-10 bg-current" />
      <svg viewBox="0 0 16 16" className="size-3" fill="currentColor">
        <path d="M8 0l2.3 5.7L16 8l-5.7 2.3L8 16l-2.3-5.7L0 8l5.7-2.3z" />
      </svg>
      <span className="h-px w-10 bg-current" />
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-sm font-semibold uppercase tracking-[0.18em] text-primary", className)}>
      {children}
    </p>
  );
}

export function Section({
  children,
  className,
  tone = "plain",
}: {
  children: ReactNode;
  className?: string;
  tone?: "plain" | "muted";
}) {
  return (
    <section className={cn("py-16 sm:py-20", tone === "muted" && "bg-muted", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="relative overflow-hidden bg-primary-deep text-primary-foreground">
      <div className="absolute inset-0 bg-geo" aria-hidden="true" />
      <Arch className="absolute -right-6 top-6 hidden h-[130%] text-brass/40 md:block" />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brass">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-primary-foreground/85">{intro}</p>
      </div>
    </div>
  );
}

const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-base font-semibold transition-colors";
export const btnPrimary = cn(btn, "bg-primary text-primary-foreground hover:bg-primary-deep");
export const btnBrass = cn(btn, "bg-brass text-brass-foreground hover:bg-brass/85");
export const btnOutline = cn(btn, "border border-primary text-primary hover:bg-secondary");
export const btnOutlineLight = cn(
  btn,
  "border border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/10",
);

export function ProgrammeCard({ p }: { p: Programme }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-card p-6 shadow-soft">
      <p className="text-sm font-medium text-muted-foreground">{p.category}</p>
      <h3 className="mt-2 text-2xl">{p.title}</h3>
      <p className="mt-3 flex-1 text-muted-foreground">{p.summary}</p>
      <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-sm">
        <dt className="font-semibold">Suitable for</dt>
        <dd>
          <Pending />
        </dd>
        <dt className="font-semibold">Format</dt>
        <dd>
          <Pending />
        </dd>
      </dl>
      <Link
        to="/programmes/$slug"
        params={{ slug: p.slug }}
        className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
      >
        Learn more<span className="sr-only"> about {p.title}</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-card p-6">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-sm bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
          {post.category}
        </span>
        <Pending>Date to be confirmed</Pending>
      </div>
      <h3 className="mt-3 text-2xl">
        <Link
          to="/blog/$slug"
          params={{ slug: post.slug }}
          className="underline-offset-4 hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-muted-foreground">{post.excerpt}</p>
    </article>
  );
}

export function ContactCta() {
  return (
    <Section>
      <div className="rounded-lg border border-border bg-card px-6 py-10 text-center sm:px-12">
        <div className="flex justify-center">
          <Divider />
        </div>
        <h2 className="mt-5 text-3xl sm:text-4xl">Have a question?</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Ask us anything, or enquire about upcoming courses. We are glad to help.
        </p>
        <Link to="/contact" className={cn(btnPrimary, "mt-6")}>
          Contact us
        </Link>
      </div>
    </Section>
  );
}
