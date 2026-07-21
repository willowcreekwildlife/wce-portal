import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TripPlanner from "@/components/TripPlanner";
import { getMedia } from "@/lib/media";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Plan Your Hunt — Build a Custom Trip Quote",
  description:
    "Build your own Willow Creek Wildlife trip — pick your hunt, shooting, and lodging, see live pricing, and send us your plan. We'll confirm availability within one business day.",
};

export default async function PlanYourHuntPage() {
  const media = await getMedia();
  return (
    <>
      <PageHero
        eyebrow="Build Your Trip"
        title="Plan your hunt."
        subtitle="Pick your experiences, see pricing update live, and send us your plan — we'll confirm availability and lock in your dates."
        img={media.hunt}
        alt="Guided pheasant hunt at Willow Creek Wildlife"
      />

      <section className="bg-[var(--bg)]">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <TripPlanner />
        </div>
      </section>
    </>
  );
}
