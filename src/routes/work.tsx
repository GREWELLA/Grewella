import { createFileRoute } from "@tanstack/react-router";
import { BeforeAfter, FinalCTA, PageHero, Portfolio } from "@/components/site/Sections";
import { PUBLIC_SITE_URL, seo } from "@/lib/seo";

export const Route = createFileRoute("/work")({
  head: () => seo("Website Concepts & Portfolio | Grewella", "Explore Grewella's illustrative website concepts for healthcare, retail and professional services. These are concepts, not client projects.", "/work", `${PUBLIC_SITE_URL}/og-grewella.jpg`),
  component: () => (
    <>
      <PageHero eyebrow="Our work" title="Concepts that show how we think." intro="All projects on this page are concept designs created by Grewella, not client work." />
      <Portfolio />
      <BeforeAfter />
      <FinalCTA />
    </>
  ),
});
