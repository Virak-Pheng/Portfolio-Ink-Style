import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { locales } from "@/i18n/config";

export const alt = `${site.name}, ${site.roles.en.join(", ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

// English in both languages: the image renderer cannot shape Khmer script.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#000", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 700, lineHeight: 1, textTransform: "uppercase", letterSpacing: -4 }}>{site.name}</div>
        <div style={{ display: "flex", width: 620, height: 22, margin: "38px 0", background: "#e3170f", transform: "rotate(-1.5deg)" }} />
        <div style={{ display: "flex", fontSize: 38 }}>{site.roles.en.join(" / ")}</div>
      </div>
    ),
    size,
  );
}
