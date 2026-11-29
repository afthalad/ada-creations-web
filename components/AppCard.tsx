import Image from "next/image";
import Link from "next/link";
import type { App } from "@/data/apps/types";

export default function AppCard({ app }: { app: App }) {
  return (
    <Link className="app-card" href={`/${app.slug}/`}>
      <Image src={app.icon} alt={`${app.name} icon`} width={96} height={96} />
      <h3>{app.name}</h3>
      <p>{app.tagline}</p>
    </Link>
  );
}
