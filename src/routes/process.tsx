import { createFileRoute } from "@tanstack/react-router";
import { FinalCTA, PageHero, Process } from "@/components/site/Sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/process")({
  head: () => seo("Website Project Process | Grewella", "See how Grewella moves a small-business website from discovery and design through development, testing and launch.", "/process"),
  component: () => (
    <>
      <PageHero eyebrow="Process" title="Simple steps, clear agreements." intro="Timelines depend on your project's scope and are agreed with you before work begins." />
      <Process />
      <FinalCTA />
    </>
  ),
});
