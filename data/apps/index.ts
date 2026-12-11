import { slimeShelf } from "./slime-shelf";
import { serendipPos } from "./serendip-pos";
import { mila } from "./mila";
import { threadline } from "./threadline";
import type { App } from "./types";

export const apps: App[] = [threadline, serendipPos, mila, slimeShelf];

export function findApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}
