import { createFileRoute, Link } from "@tanstack/react-router";

import { DraftNote, PageHero, Section } from "@/components/site/parts";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/accessibility")({
  head: () =>
    pageHead(
      "Accessibility",
      "Our commitment to an accessible website and how to report a barrier.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Accessibility"
        intro="We want everyone to be able to use this website."
      />
      <Section>
        <div className="mx-auto max-w-2xl space-y-8 [&_h2]:text-2xl [&_p]:mt-3 [&_p]:text-muted-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_ul]:text-muted-foreground">
          <DraftNote>
            Draft for review — this page must be reviewed and approved by the institution before
            launch.
          </DraftNote>
          <div>
            <h2>Our commitment</h2>
            <p>
              We aim to follow WCAG 2.2 AA accessibility practices where feasible. This includes:
            </p>
            <ul>
              <li>Full keyboard navigation with visible focus</li>
              <li>Readable colour contrast and text sizes</li>
              <li>Labelled forms with clear error messages</li>
              <li>A layout that works on phones, tablets and computers</li>
              <li>No flashing or distracting motion</li>
            </ul>
          </div>
          <div>
            <h2>Safeguarding</h2>
            <p>
              We do not publish photographs, testimonials or personal stories of learners —
              especially children — without documented consent. The institution’s safeguarding
              information will be published here once approved.
            </p>
          </div>
          <div>
            <h2>Report a barrier</h2>
            <p>
              If something on this website is difficult to use, please tell us through the contact
              form so we can put it right.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              For any question about this page, please use our{" "}
              <Link
                to="/contact"
                className="font-semibold text-primary underline underline-offset-4"
              >
                contact form
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
