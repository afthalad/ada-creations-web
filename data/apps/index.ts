import { slimeShelf } from "./slime-shelf";
import { serendipPos } from "./serendip-pos";
import { mila } from "./mila";
import { reposide } from "./reposide";
import { threadline } from "./threadline";
import type { App, AppListing } from "./types";

// Apps whose pages are built by app/[slug].
export const apps: App[] = [threadline, serendipPos, mila, slimeShelf];

// Every app shown on the home page, footer and sitemap. Reposide has its own pages in app/reposide.
export const listedApps: AppListing[] = [...apps, reposide];

export function findApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}
