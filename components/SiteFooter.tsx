import Link from "next/link";
import { apps } from "@/data/apps";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top"><div><Link className="footer-brand" href="/">✳ {site.name}</Link><p>Independent apps for the things you do every day.</p></div><a href={`mailto:${site.supportEmail}`}>{site.supportEmail} ↗</a></div>
      <nav aria-label="Footer navigation">
        <Link href="/">Home</Link>
        {apps.map((app) => (
          <span className="footer-app-links" key={app.slug}><Link href={`/${app.slug}/`}>{app.name}</Link><Link href={`/${app.slug}/privacy/`}>Privacy</Link>{app.termsSections ? <Link href={`/${app.slug}/terms/`}>Terms</Link> : null}<Link href={`/${app.slug}/support/`}>Support</Link></span>
        ))}
      </nav>
      <p className="copyright">&copy; {new Date().getFullYear()} {site.name}. Made with care.</p>
    </footer>
  );
}
