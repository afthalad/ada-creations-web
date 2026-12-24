import Link from "next/link";
import { listedApps } from "@/data/apps";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top"><div><Link className="footer-brand" href="/"><span className="brand-symbol" aria-hidden="true">✳</span>{site.name}</Link><p>Independent apps for the things you do every day.</p></div><a href={`mailto:${site.supportEmail}`}>{site.supportEmail} ↗</a></div>
      <nav className="footer-nav" aria-label="Footer navigation">
        <div className="footer-col"><span className="footer-col-title">Studio</span><Link href="/">Home</Link><Link href="/#apps">Our apps</Link><a href={`mailto:${site.supportEmail}`}>Contact</a></div>
        {listedApps.map((app) => (
          <div className="footer-col footer-app-links" key={app.slug}><Link className="footer-col-title" href={`/${app.slug}/`}>{app.name}</Link><Link href={`/${app.slug}/privacy/`}>Privacy</Link>{app.termsSections ? <Link href={`/${app.slug}/terms/`}>Terms</Link> : null}<Link href={`/${app.slug}/support/`}>Support</Link></div>
        ))}
      </nav>
      <p className="copyright">&copy; {new Date().getFullYear()} {site.name}. Made with care.</p>
    </footer>
  );
}
