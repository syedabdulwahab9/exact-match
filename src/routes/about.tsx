import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ContactCta,
  Eyebrow,
  PageHero,
  Pending,
  Section,
  btnOutline,
} from "@/components/site/parts";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Who Lover of Deen Institution Online is, whom it serves and how it approaches Islamic learning.",
    ),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Serving the community through Islamic learning"
        intro="Lover of Deen Institution Online has been serving the community for five years, Alhamdulillah."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="mt-3 text-3xl">Five years of courses, workshops and awareness</h2>
              <p className="mt-4 text-muted-foreground">
                During this time, the institution has delivered Islamic courses, workshops,
                educational activities and online awareness programmes. The institution reports that
                it has reached and educated more than 1,000 students through its activities.
              </p>
            </div>
            <div>
              <Eyebrow>Who we serve</Eyebrow>
              <h2 className="mt-3 text-3xl">Learners, families and the wider community</h2>
              <p className="mt-4 text-muted-foreground">
                Our programmes are for learners and prospective students, parents and families, and
                community members who want to read, learn and share beneficial knowledge. We also
                welcome volunteers, teachers and partners who wish to contribute.
              </p>
            </div>
            <div>
              <Eyebrow>Our approach to learning</Eyebrow>
              <h2 className="mt-3 text-3xl">Structured, practical and accessible</h2>
              <p className="mt-4 text-muted-foreground">
                We combine structured courses — such as Tajweed, Qur’an learning with translation
                and Juz 30 memorisation — with practical training in Salah, workshops delivered with
                teachers and Islamic scholars, and regular online lessons and awareness content.
              </p>
              <Link to="/programmes" className={`${btnOutline} mt-6`}>
                Explore our programmes
              </Link>
            </div>
          </div>
          <aside className="h-fit rounded-lg border border-border bg-card p-6">
            <h2 className="text-2xl">Leadership and team</h2>
            <p className="mt-3 text-muted-foreground">
              Team names, biographies and photographs will be shown here once approved for
              publication by the institution.
            </p>
            <p className="mt-4">
              <Pending>Awaiting approved team details</Pending>
            </p>
          </aside>
        </div>
      </Section>
      <ContactCta />
    </>
  );
}
