export const SITE_NAME = "Lover of Deen Institution Online";

/** Per-page head tags: every content route passes its own title and description. */
export function pageHead(title: string, description: string) {
  const full = `${title} | ${SITE_NAME}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
