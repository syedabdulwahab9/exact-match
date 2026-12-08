import { createFileRoute, Link } from "@tanstack/react-router";

import { DraftNote, PageHero, Section } from "@/components/site/parts";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "What information this website collects, why, how long it is kept and your rights.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Privacy Policy"
        intro="What we collect, why we collect it and how we look after it."
      />
      <Section>
        <div className="mx-auto max-w-2xl space-y-8 [&_h2]:text-2xl [&_p]:mt-3 [&_p]:text-muted-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_ul]:text-muted-foreground">
          <DraftNote>
            Draft for review — this page must be reviewed and approved by the institution before
            launch.
          </DraftNote>
          <div>
            <h2>What we collect</h2>
            <p>When you use the contact form we collect:</p>
            <ul>
              <li>Your name and email address</li>
              <li>Your phone number, if you choose to give it</li>
              <li>The type of enquiry and your message</li>
            </ul>
          </div>
          <div>
            <h2>Why we collect it</h2>
            <p>We use this information only to read and respond to your enquiry.</p>
          </div>
          <div>
            <h2>Who can see it</h2>
            <p>
              Enquiries are visible only to authorised members of the institution’s team. We do not
              sell your information or share it for marketing.
            </p>
          </div>
          <div>
            <h2>How long we keep it</h2>
            <p>The retention period will be confirmed by the institution before launch.</p>
          </div>
          <div>
            <h2>Cookies and tracking</h2>
            <p>This website does not currently use advertising or analytics cookies.</p>
          </div>
          <div>
            <h2>Your rights</h2>
            <p>
              You can ask to see, correct or delete the information we hold about you by contacting
              us.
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
