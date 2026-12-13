import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
      <Link className="brand" href="/"><span className="brand-symbol" aria-hidden="true">✳</span><span>{site.name}<small>APPS & EXPERIENCES</small></span></Link>
      <nav className="header-nav" aria-label="Main navigation"><Link href="/#apps">Our apps</Link><a href={`mailto:${site.supportEmail}`}>Contact <span aria-hidden="true">↗</span></a></nav>
      </div>
    </header>
  );
}
