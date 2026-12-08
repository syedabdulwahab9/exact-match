import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, Pending, Section, btnOutline } from "@/components/site/parts";
import { RESOURCES } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/resources")({
  head: () =>
    pageHead(
      "Resources",
      "Educational articles, downloadable resources and learning materials from Lover of Deen Institution Online.",
    ),
  component: Resources,
});

function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Learning resources"
        intro="Educational articles, guides and downloadable materials. Every resource is reviewed before it is published."
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-3">
          {RESOURCES.map((r) => (
            <li key={r.title} className="rounded-lg border border-border bg-card p-6">
              <p className="text-sm font-medium text-muted-foreground">{r.category}</p>
              <h2 className="mt-2 text-2xl">{r.title}</h2>
              <p className="mt-3 text-muted-foreground">
                This resource is being prepared and reviewed.
              </p>
              <p className="mt-4">
                <Pending>In preparation</Pending>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-lg border border-border bg-muted p-7">
          <h2 className="text-2xl">Looking for news and updates?</h2>
          <p className="mt-2 text-muted-foreground">
            Announcements and programme updates are published on our blog.
          </p>
          <Link to="/blog" className={`${btnOutline} mt-5`}>
            Visit the blog
          </Link>
        </div>
      </Section>
    </>
  );
}
