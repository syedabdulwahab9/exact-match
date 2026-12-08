import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import {
  Arch,
  ContactCta,
  Divider,
  Eyebrow,
  Pending,
  PostCard,
  ProgrammeCard,
  Section,
  btnBrass,
  btnOutline,
  btnOutlineLight,
  btnPrimary,
} from "@/components/site/parts";
import { HERO, POSTS, PROGRAMMES, RESOURCES, VALUES } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Learn, Grow and Strengthen Your Deen",
      "Lover of Deen Institution Online makes Islamic learning more accessible through educational programmes, practical guidance and learning resources.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <div className="relative overflow-hidden bg-primary-deep text-primary-foreground">
        <div className="absolute inset-0 bg-geo" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brass">
              Lover of Deen Institution Online
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl">{HERO.headline}</h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">{HERO.support}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/programmes" className={btnBrass}>
                Explore Our Programmes
              </Link>
              <Link to="/donate" className={btnOutlineLight}>
                Support Our Work
              </Link>
            </div>
          </div>
          <div className="relative mx-auto hidden h-80 w-64 lg:block" aria-hidden="true">
            <Arch className="absolute inset-0 h-full w-full text-brass" />
            <div className="absolute inset-x-0 bottom-10 text-center">
              <p className="font-display text-6xl text-brass">5</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em]">
                Years of service
              </p>
            </div>
          </div>
        </div>
      </div>

      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <Eyebrow>Welcome</Eyebrow>
            <h2 className="mt-3 text-3xl sm:text-4xl">A welcoming place to learn the Deen</h2>
          </div>
          <div>
            <p className="text-lg text-muted-foreground">
              Lover of Deen Institution Online delivers Islamic courses, workshops, educational
              activities and online awareness programmes for learners, parents, families and the
              wider community — from Qur’an recitation and Tajweed to practical Salah training.
            </p>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
            >
              Read more about us <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <Eyebrow>Our impact</Eyebrow>
        <h2 className="mt-3 text-3xl sm:text-4xl">Five years of activities, Alhamdulillah</h2>
        <dl className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            ["5", "Years of service"],
            ["1,000+", "Students reached"],
            ["15", "Programmes and activities delivered"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-lg border border-border bg-card p-6">
              <dd className="font-display text-5xl text-primary">{n}</dd>
              <dt className="mt-2 font-medium text-muted-foreground">{l}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted-foreground">
          Figures as reported by the institution across all its programmes; final verification is
          pending.
        </p>
        <Link to="/activities" className={`${btnOutline} mt-6`}>
          See our activities
        </Link>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>Mission &amp; values</Eyebrow>
            <h2 className="mt-3 text-3xl sm:text-4xl">What guides our work</h2>
            <p className="mt-4 text-muted-foreground">
              Our mission is to make Islamic learning more accessible through educational
              programmes, practical guidance and useful learning resources.
            </p>
            <Link to="/mission-values" className={`${btnOutline} mt-6`}>
              Our mission and values
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {VALUES.slice(0, 4).map((v) => (
              <li key={v.title} className="rounded-lg border border-border bg-card p-5">
                <h3 className="text-xl text-primary">{v.title}</h3>
                <p className="mt-2 text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="muted">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Featured programmes</Eyebrow>
            <h2 className="mt-3 text-3xl sm:text-4xl">Courses and learning programmes</h2>
          </div>
          <Link
            to="/programmes"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            View all programmes
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.slice(0, 6).map((p) => (
            <ProgrammeCard key={p.slug} p={p} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Learning resources</Eyebrow>
            <h2 className="mt-3 text-3xl sm:text-4xl">Guides and materials</h2>
          </div>
          <Link
            to="/resources"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            View all resources
          </Link>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {RESOURCES.map((r) => (
            <li key={r.title} className="rounded-lg border border-border bg-card p-6">
              <p className="text-sm font-medium text-muted-foreground">{r.category}</p>
              <h3 className="mt-2 text-xl">{r.title}</h3>
              <p className="mt-3">
                <Pending>In preparation</Pending>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Latest news</Eyebrow>
            <h2 className="mt-3 text-3xl sm:text-4xl">From the blog</h2>
          </div>
          <Link
            to="/blog"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            View All Articles
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <div className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-geo" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8">
          <div className="flex justify-center">
            <Divider />
          </div>
          <h2 className="mt-5 text-3xl sm:text-4xl">Support our work</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/85">
            Your support helps the institution continue its educational work — from teaching
            resources and digital tools to delivering programmes for learners.
          </p>
          <Link to="/donate" className={`${btnBrass} mt-7`}>
            How you can support us
          </Link>
        </div>
      </div>

      <ContactCta />
    </>
  );
}
