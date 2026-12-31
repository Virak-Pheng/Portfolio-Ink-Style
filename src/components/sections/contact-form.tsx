"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { sendContactMessage } from "@/actions/contact";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Seal } from "@/components/ui/seal";
import type { Dictionary } from "@/i18n/dictionaries";
import { contactSchema, type ContactResult, type ContactValues } from "@/lib/contact-schema";

type Labels = Dictionary["contact"]["form"];
const fields = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "subject", type: "text", autoComplete: "off" },
  { name: "message", type: "textarea", autoComplete: "off" },
] as const;

export function ContactForm({ labels }: { labels: Labels }) {
  const [result, setResult] = useState<ContactResult | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setResult(null);
    // A network failure rejects, so it needs the same answer as a server failure.
    const outcome = await sendContactMessage(values).catch((): ContactResult => "failed");
    setResult(outcome);
    if (outcome === "sent") reset();
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-6 gap-y-5 text-left sm:grid-cols-2">
      {fields.map(({ name, type, autoComplete }) => {
        const key = errors[name]?.message as keyof Labels["errors"] | undefined;
        const props = {
          id: `contact-${name}`,
          autoComplete,
          "aria-invalid": Boolean(key),
          "aria-describedby": key ? `contact-${name}-error` : undefined,
          "aria-required": true,
          ...register(name),
        };
        return (
          <div key={name} className={name === "subject" || name === "message" ? "sm:col-span-2" : undefined}>
            <div className="d">
              <label htmlFor={props.id} className="mb-1.5 block font-bold">{labels[name]}</label>
              {type === "textarea" ? <Textarea rows={5} {...props} /> : <Input type={type} {...props} />}
            </div>
            {/* Outside .d, so red stays red */}
            {key && <p id={`contact-${name}-error`} className="mt-1.5 font-bold text-red">{labels.errors[key]}</p>}
          </div>
        );
      })}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <Button type="submit" disabled={isSubmitting} className="d bg-white text-black">
          {isSubmitting && <LoaderCircle aria-hidden className="animate-spin" />}
          {isSubmitting ? labels.sending : labels.send}
        </Button>
        <div role="status" className="flex min-w-0 flex-1 basis-64 items-center gap-4">
          {result === "sent" && <Seal className="seal-hit w-16 shrink-0 -rotate-6" />}
          {result && <p className={result === "sent" ? "d font-bold" : "font-bold text-red"}>{labels[result]}</p>}
        </div>
      </div>
    </form>
  );
}
