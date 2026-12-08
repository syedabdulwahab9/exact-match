import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import {
  DraftNote,
  Eyebrow,
  PageHero,
  Pending,
  Section,
  btnPrimary,
} from "@/components/site/parts";
import { PROGRAMMES } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/programmes/$slug")({
  loader: ({ params }) => {
    const programme = PROGRAMMES.find((p) => p.slug === params.slug);
    if (!programme) throw notFound();
    return programme;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.title, loaderData.summary)
      : { meta: [{ title: "Programme not found" }, { name: "robots", content: "noindex" }] },
  component: ProgrammePage,
  notFoundComponent: () => (
    <Section>
      <h1 className="text-3xl">Programme not found</h1>
      <p className="mt-3 text-muted-foreground">We couldn’t find that programme.</p>
      <Link to="/programmes" className={`${btnPrimary} mt-6`}>
        View all programmes
      </Link>
    </Section>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <Section>
      <h1 className="text-3xl">This page didn’t load</h1>
      <p className="mt-3 text-muted-foreground">{error instanceof Error ? "Please try again in a moment." : "Please try again."}</p>
    </Section>
  ),
});

const DETAILS = [
  "Who it is for",
  "Delivery mode",
  "Language",
  "Duration",
  "Schedule and start date",
  "Fees",
  "Teacher / instructor",
];

function ProgrammePage() {
  const p = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow={p.category} title={p.title} intro={p.summary} />
      <Section>
        <Link
          to="/programmes"
          className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All programmes
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-10">
            <div>
              <Eyebrow>What you can expect to learn</Eyebrow>
              {p.learn.length > 0 ? (
                <>
                  <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-brass">
                    {p.learn.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <DraftNote>Draft outline — awaiting approval by the institution.</DraftNote>
                  </div>
                </>
              ) : (
                <p className="mt-4">
                  <Pending>Course outline to be confirmed</Pending>
                </p>
              )}
            </div>
            {p.history && (
              <div>
                <Eyebrow>Previous delivery</Eyebrow>
                <p className="mt-3 text-muted-foreground">{p.history}</p>
              </div>
            )}
            {p.note && (
              <div>
                <Eyebrow>Please note</Eyebrow>
                <p className="mt-3 text-muted-foreground">{p.note}</p>
              </div>
            )}
            <div>
              <Eyebrow>What happens after you enquire</Eyebrow>
              <p className="mt-3 text-muted-foreground">
                Your message goes to the institution’s team, who will reply with details of the next
                available batch and how to join.
              </p>
            </div>
          </div>
          <aside className="h-fit rounded-lg border border-border bg-card p-6 shadow-soft">
            <h2 className="text-2xl">Programme details</h2>
            <dl className="mt-4 divide-y divide-border">
              {DETAILS.map((d) => (
                <div
                  key={d}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5"
                >
                  <dt className="font-medium">{d}</dt>
                  <dd className="text-sm text-muted-foreground">Contact us for details</dd>
                </div>
              ))}
            </dl>
            <Link to="/contact" className={`${btnPrimary} mt-6 w-full`}>
              Enquire about this programme
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}
