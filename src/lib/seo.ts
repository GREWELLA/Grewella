export const PUBLIC_SITE_URL = "https://grewella.vercel.app";

export const seo = (title: string, description: string, path: string, image?: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: `${PUBLIC_SITE_URL}${path}` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(image
      ? [
          { property: "og:image", content: image },
          { name: "twitter:image", content: image },
        ]
      : []),
  ],
  links: [{ rel: "canonical", href: `${PUBLIC_SITE_URL}${path}` }],
});
