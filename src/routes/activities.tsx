import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, Pending, Section, btnPrimary } from "@/components/site/parts";
import { ACTIVITIES } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/activities")({
  head: () =>
    pageHead(
      "Activities and Programmes",
      "Five years of Qur’an learning, Salah training, workshops, Ramadan programmes and online community activities.",
    ),
  component: Activities,
});

function Activities() {
  return (
    <>
      <PageHero
        eyebrow="Activities and programmes"
        title="Five years of activities and community impact"
        intro="A record of the courses, workshops and online programmes the institution has delivered. Figures are as reported by the institution."
      />
      {ACTIVITIES.map((group, i) => (
        <Section
          key={group.title}
          tone={i % 2 === 1 ? "muted" : "plain"}
          className="py-12 sm:py-14"
        >
          <h2 className="text-3xl">{group.title}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {group.items.map(([title, text]) => (
              <li key={title} className="rounded-lg border border-border bg-card p-5">
                <h3 className="text-xl text-primary">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Section className="py-12 sm:py-14">
        <h2 className="text-3xl">Photo and media gallery</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Approved photographs, event posters and programme materials will appear here once
          permission has been obtained.
        </p>
        <p className="mt-4">
          <Pending>Awaiting approved photos</Pending>
        </p>
        <div className="mt-10 rounded-lg border border-border bg-muted p-7">
          <h2 className="text-2xl">Enquire about upcoming courses</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            The activities above are a record of past work. To ask about a new batch, get in touch.
          </p>
          <Link to="/contact" className={`${btnPrimary} mt-5`}>
            Enquire now
          </Link>
        </div>
      </Section>
    </>
  );
}
