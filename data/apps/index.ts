import { slimeShelf } from "./slime-shelf";
import { serendipPos } from "./serendip-pos";
import type { App } from "./types";

export const apps: App[] = [serendipPos, slimeShelf];

export function findApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}
