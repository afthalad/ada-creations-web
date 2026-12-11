import type { MetadataRoute } from "next";
import { apps } from "@/data/apps";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    ...apps.flatMap((app) => [
      `/${app.slug}/`,
      `/${app.slug}/privacy/`,
      `/${app.slug}/support/`,
      ...(app.termsSections ? [`/${app.slug}/terms/`] : []),
    ]),
  ];
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}
