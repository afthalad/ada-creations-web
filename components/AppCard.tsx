import Image from "next/image";
import Link from "next/link";
import type { AppListing } from "@/data/apps/types";

export default function AppCard({ app }: { app: AppListing }) {
  return (
    <Link className={`app-card ${app.theme === "ink" ? "app-card-ink" : "app-card-playful"}`} href={`/${app.slug}/`}>
      <div className="app-card-visual"><span className="card-index">{app.cardLabel ?? (app.theme === "ink" ? "01 / BUSINESS" : "02 / PLAY")}</span><Image src={app.icon} alt="" width={116} height={116} /><span className="card-visual-word">{app.cardWord ?? (app.theme === "ink" ? "SELL SIMPLY" : "PLAY FREELY")}</span></div>
      <div className="app-card-info"><div><h3>{app.name}</h3><p>{app.tagline}</p></div><span className="round-arrow" aria-hidden="true">↗</span></div>
    </Link>
  );
}
