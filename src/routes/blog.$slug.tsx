import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Pending, Section, btnPrimary } from "@/components/site/parts";
import { POSTS } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.title, loaderData.excerpt)
      : { meta: [{ title: "Article not found" }, { name: "robots", content: "noindex" }] },
  component: PostPage,
  notFoundComponent: () => (
    <Section>
      <h1 className="text-3xl">Article not found</h1>
      <p className="mt-3 text-muted-foreground">We couldn’t find that article.</p>
      <Link to="/blog" className={`${btnPrimary} mt-6`}>
        View all articles
      </Link>
    </Section>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <Section>
      <h1 className="text-3xl">This page didn’t load</h1>
      <p className="mt-3 text-muted-foreground">{error instanceof Error ? "Please try again in a moment." : "Please try again."}</p>
    </Section>
  ),
});

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug);
  return (
    <Section>
      <article className="mx-auto max-w-2xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All articles
        </Link>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          {post.category}
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{post.title}</h1>
        <div className="mt-5 flex flex-wrap gap-2">
          <Pending>Date to be confirmed</Pending>
          <Pending>Author to be confirmed</Pending>
        </div>
        <div className="mt-8 space-y-5 text-lg">
          {post.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <h2 className="text-2xl">Related articles</h2>
          <ul className="mt-4 space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: r.slug }}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Section>
  );
}
