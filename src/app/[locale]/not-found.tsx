import { getDictionary } from "@/i18n/dictionaries";
import { NotFoundView } from "@/components/sections/not-found-view";

/** This file receives no params, so the view picks the language from the address. */
export default function NotFound() {
  return <NotFoundView text={{ en: getDictionary("en").notFound, km: getDictionary("km").notFound }} />;
}
