import AppCard from "@/components/AppCard";
import { listedApps } from "@/data/apps";
import { site } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="eyebrow">INDEPENDENT APPS · MADE WITH CARE</span>
          <h1>Little ideas.<br /><em>Useful worlds.</em></h1>
          <p>From running a shop to taking a moment to play, we make thoughtful apps for everyday life.</p>
          <Link className="button button-dark" href="#apps">Explore our apps <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <span className="art-star star-one">✳</span><span className="art-star star-two">✳</span>
          {listedApps.map((app, i) => (
            <span className={`art-tile art-tile-${i + 1}`} key={app.slug}>
              <Image src={app.icon} alt="" width={132} height={132} />
              <span className="tile-caption">{app.name.toUpperCase()}</span>
            </span>
          ))}
        </div>
      </section>
      <section className="directory" id="apps">
        <div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Our apps<span className="heading-period">.</span></h2></div><p>Find the right app, get help, and see how your information is handled.</p></div>
        <div className="apps-grid">
          {listedApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </section>
      <section className="contact-banner"><div><span className="eyebrow">QUESTIONS OR FEEDBACK?</span><h2>We’re here to help.</h2><p>For anything about our apps, get in touch directly.</p></div><a className="button button-light" href={`mailto:${site.supportEmail}`}>Email us <span aria-hidden="true">↗</span></a></section>
    </>
  );
}
