import { createFileRoute } from "@tanstack/react-router";

import { DraftNote, PageHero, PostCard, Section } from "@/components/site/parts";
import { POSTS } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead(
      "Blog",
      "Updates, reflections, announcements and news from Lover of Deen Institution Online.",
    ),
  component: Blog,
});

function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="News and updates"
        intro="Updates, reflections, announcements and news from the institution."
      />
      <Section>
        <DraftNote>
          These are draft posts awaiting approval. Publication dates and authors will be added once
          confirmed.
        </DraftNote>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {POSTS.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
