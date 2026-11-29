import { slimeShelf } from "./slime-shelf";
import type { App } from "./types";

export const apps: App[] = [slimeShelf];

export function findApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}
