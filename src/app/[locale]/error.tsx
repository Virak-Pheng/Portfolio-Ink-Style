"use client";

import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { en } from "@/i18n/dictionaries/en";
import { km } from "@/i18n/dictionaries/km";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const labels = (useParams().locale === "km" ? km : en).error;
  return (
    <section data-ink className="block-ink grid min-h-svh content-center justify-items-center text-center">
      <div className="d">
        <h1 className="display type-2">{labels.title}</h1>
        <p className="mt-4">{labels.lead}</p>
        <Button className="mt-7" onClick={reset}>{labels.retry}</Button>
      </div>
    </section>
  );
}
