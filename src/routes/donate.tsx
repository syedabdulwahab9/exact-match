import { createFileRoute, Link } from "@tanstack/react-router";

import {
  DraftNote,
  Eyebrow,
  PageHero,
  Pending,
  Section,
  btnPrimary,
} from "@/components/site/parts";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/donate")({
  head: () =>
    pageHead(
      "Donate / Support Us",
      "Why support helps Lover of Deen Institution Online continue its educational work, and how you can contribute.",
    ),
  component: Donate,
});

const NEEDS = [
  ["Teaching resources", "Materials that help teachers deliver courses and workshops."],
  ["Digital tools", "The tools used to run online classes and share lessons."],
  ["Website and platform costs", "Keeping this website and our online platforms running."],
  ["Programme delivery", "Running courses, workshops and Ramadan programmes for learners."],
];

const FAQS = [
  [
    "How can I donate?",
    "Please contact us and choose “Donation” as the enquiry type. The team will reply with the approved ways to give.",
  ],
  ["Will I receive a receipt?", null],
  ["Can I give regularly?", null],
  ["Can I donate from another country?", null],
  ["Can a donation be refunded or cancelled?", null],
] as const;

function Donate() {
  return (
    <>
      <PageHero
        eyebrow="Donate / Support us"
        title="Support accessible Islamic learning"
        intro="Your support helps the institution continue its educational work for learners, families and the community."
      />
      <Section>
        <DraftNote>
          Draft text for approval — management will confirm the final wording, funding needs and
          giving methods before this page is published.
        </DraftNote>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-12">
            <div>
              <Eyebrow>Current needs</Eyebrow>
              <h2 className="mt-3 text-3xl">Where support may help</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {NEEDS.map(([t, d]) => (
                  <li key={t} className="rounded-lg border border-border bg-card p-5">
                    <h3 className="text-xl text-primary">{t}</h3>
                    <p className="mt-2 text-muted-foreground">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>Use of funds</Eyebrow>
              <h2 className="mt-3 text-3xl">How donations are intended to be used</h2>
              <p className="mt-4 text-muted-foreground">
                Donations are intended to support the categories above. We do not promise a specific
                outcome from any single gift, and we will publish updates or financial information
                only when it is accurate and authorised.
              </p>
            </div>
            <div>
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-3 text-3xl">Donation FAQs</h2>
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {FAQS.map(([q, a]) => (
                  <div key={q} className="py-4">
                    <dt className="font-semibold">{q}</dt>
                    <dd className="mt-1.5 text-muted-foreground">{a ?? <Pending />}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <aside className="h-fit rounded-lg border border-border bg-card p-6 shadow-soft">
            <h2 className="text-2xl">Ways to support</h2>
            <p className="mt-3 text-muted-foreground">
              To make a donation, please get in touch with the team. We will share the approved ways
              to give. We never ask for card details through this website.
            </p>
            <Link to="/contact" className={`${btnPrimary} mt-5 w-full`}>
              Contact us about donating
            </Link>
            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              <div>
                <dt className="font-semibold">Online giving</dt>
                <dd className="mt-1">
                  <Pending>Payment method to be confirmed</Pending>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Legal and registration details</dt>
                <dd className="mt-1">
                  <Pending />
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>
    </>
  );
}
