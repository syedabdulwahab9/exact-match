import { createFileRoute } from "@tanstack/react-router";

import { ContactCta, DraftNote, Eyebrow, PageHero, Section } from "@/components/site/parts";
import { VALUES } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mission-values")({
  head: () =>
    pageHead(
      "Mission & Values",
      "The mission, vision and values of Lover of Deen Institution Online: sincerity, knowledge, service, respect, accessibility and trust.",
    ),
  component: MissionValues,
});

function MissionValues() {
  return (
    <>
      <PageHero
        eyebrow="Mission & values"
        title="What we stand for"
        intro="The purpose behind our programmes, and the values that shape how we teach and serve."
      />
      <Section>
        <DraftNote>
          Draft wording for approval — the institution’s management will confirm the final mission,
          vision and values.
        </DraftNote>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-7">
            <Eyebrow>Our mission</Eyebrow>
            <p className="mt-3 font-display text-2xl leading-snug">
              To make Islamic learning more accessible through educational programmes, practical
              guidance and useful learning resources.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-7">
            <Eyebrow>Our vision</Eyebrow>
            <p className="mt-3 font-display text-2xl leading-snug">
              A community where learners and families can learn, grow and strengthen their Deen.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="muted">
        <Eyebrow>Our values</Eyebrow>
        <h2 className="mt-3 text-3xl sm:text-4xl">Six values that guide us</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v) => (
            <li key={v.title} className="rounded-lg border border-border bg-card p-6">
              <h3 className="text-2xl text-primary">{v.title}</h3>
              <p className="mt-2 text-muted-foreground">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <ContactCta />
    </>
  );
}
