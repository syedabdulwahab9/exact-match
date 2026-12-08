import { createFileRoute, Link } from "@tanstack/react-router";

import { DraftNote, PageHero, Section } from "@/components/site/parts";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Disclaimer",
      "Terms for using this website and a disclaimer about its educational content.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Terms & Disclaimer"
        intro="How this website may be used, and what its content is for."
      />
      <Section>
        <div className="mx-auto max-w-2xl space-y-8 [&_h2]:text-2xl [&_p]:mt-3 [&_p]:text-muted-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_ul]:text-muted-foreground">
          <DraftNote>
            Draft for review — this page must be reviewed and approved by the institution before
            launch.
          </DraftNote>
          <div>
            <h2>Using this website</h2>
            <p>
              This website provides information about Lover of Deen Institution Online, its
              programmes and its resources. Please use it lawfully and respectfully.
            </p>
          </div>
          <div>
            <h2>Educational content</h2>
            <p>
              Content on this website is provided for general educational purposes. It is not a
              religious ruling (fatwa), legal advice or counselling. For questions about your
              personal circumstances, please consult a qualified scholar or professional.
            </p>
          </div>
          <div>
            <h2>Programme information</h2>
            <p>
              Dates, fees and availability are confirmed directly with learners. Programmes
              described as previously delivered may not currently be open for registration.
            </p>
          </div>
          <div>
            <h2>Copyright</h2>
            <p>
              Text and materials on this website belong to the institution or are used with
              permission. Please ask before reusing them.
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
