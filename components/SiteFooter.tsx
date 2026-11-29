import Link from "next/link";
import { apps } from "@/data/apps";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav>
        <Link href="/">{site.name}</Link>
        {apps.map((app) => (
          <Link key={app.slug} href={`/${app.slug}/`}>
            {app.name}
          </Link>
        ))}
      </nav>
      <p>&copy; {site.name}</p>
    </footer>
  );
}
