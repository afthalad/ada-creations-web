import type { AppListing } from "./types";

export const reposide: AppListing = {
  slug: "reposide",
  name: "Reposide",
  tagline: "Your GitHub repos, in Finder",
  icon: "/apps/reposide/icon.png",
  theme: "ink",
  cardLabel: "MAC APP",
  cardWord: "IN FINDER",
};

export const reposideDisclaimer = "Reposide is not made by, endorsed by or connected to GitHub.";

export const reposideFeatures = [
  {
    title: "Open a file. Only that file downloads.",
    text: "Everything else stays on GitHub, so your disk stays free.",
    image: "2-open-files.webp",
    alt: "A file from a repo opened from Finder",
  },
  {
    title: "Start with your latest work.",
    text: "The Recently updated folder keeps your 10 latest repos in one place.",
    image: "3-recently-updated.webp",
    alt: "The Recently updated folder in Finder",
  },
  {
    title: "Right-click to copy the clone command.",
    text: "You can open Terminal in the same step, ready to paste.",
    image: "4-clone.webp",
    alt: "The right-click menu with Copy Clone Command",
  },
  {
    title: "Switch branches in Finder.",
    text: "Pick a branch and Finder shows its files.",
    image: "5-switch-branch.webp",
    alt: "The Switch branch window in Finder",
  },
  {
    title: "Read-only, and in your control.",
    text: "Choose which repos to share, and clear downloads whenever you like.",
    image: "6-control.webp",
    alt: "The Reposide window with access and download settings",
  },
];
