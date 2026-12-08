import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, ProgrammeCard, Section, btnPrimary } from "@/components/site/parts";
import { PROGRAMMES } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/programmes/")({
  head: () =>
    pageHead(
      "Programmes",
      "Islamic learning programmes including Tajweed and Nazirah, Qur’an with translation, Juz 30 memorisation, Namaz training and workshops.",
    ),
  component: Programmes,
});

function Programmes() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title="Courses and learning programmes"
        intro="Browse our programmes. Dates, fees and availability are shared once a new batch is confirmed."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((p) => (
            <ProgrammeCard key={p.slug} p={p} />
          ))}
        </div>
        <div className="mt-10 rounded-lg border border-border bg-muted p-7">
          <h2 className="text-2xl">Enquire about upcoming courses</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Some programmes shown here were delivered in earlier batches and may not be open for
            registration right now. Send us a message and we will let you know what is coming up.
          </p>
          <Link to="/contact" className={`${btnPrimary} mt-5`}>
            Enquire now
          </Link>
        </div>
      </Section>
    </>
  );
}
