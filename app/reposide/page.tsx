import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { reposideDisclaimer, reposideFeatures } from "@/data/apps/reposide";

const title = "Reposide: your GitHub repos in Finder";
const description = "Browse your GitHub repos in the Mac Finder sidebar. Open files without cloning. Read-only and private.";
const shareImage = "/og/reposide.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/reposide/" },
  openGraph: {
    title,
    description,
    url: "/reposide/",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "GitHub repos listed in a Finder window" }],
  },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export default function ReposidePage() {
  return (
    <>
      <section className="app-hero app-hero-playful reposide-hero">
        <div className="app-hero-copy">
          <Link className="back-link" href="/#apps">← All apps</Link>
          <span className="eyebrow">Reposide</span>
          <Image className="app-icon" src="/apps/reposide/icon.png" alt="Reposide app icon" width={86} height={86} priority />
          <h1>Your GitHub repos, in Finder</h1>
          <p className="app-summary">Reposide puts your repos in the Finder sidebar, so you can browse them like normal folders. No cloning needed.</p>
          <p className="coming-soon">Coming soon to the Mac App Store</p>
          <p className="small-print">Needs macOS 14 or later and a GitHub account.</p>
        </div>
        <div className="app-hero-image">
          <Image src="/apps/reposide/1-browse.webp" alt="GitHub repos listed in a Finder window" width={1440} height={900} priority />
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading"><h2>Features<span className="heading-period">.</span></h2></div>
        <ul className="feature-rows">
          {reposideFeatures.map((feature) => (
            <li key={feature.image}>
              <div><h3>{feature.title}</h3><p>{feature.text}</p></div>
              <Image src={`/apps/reposide/${feature.image}`} alt={feature.alt} width={1440} height={900} loading="lazy" />
            </li>
          ))}
        </ul>
      </section>

      <section className="info-band">
        <div>
          <h2>Private by design</h2>
          <ul>
            <li>Reposide can read files, but never change them.</li>
            <li>Your sign-in stays in your Mac’s Keychain.</li>
            <li>There are no analytics, ads or tracking.</li>
          </ul>
        </div>
        <div className="info-actions"><Link href="/reposide/privacy/">Read the Privacy Policy <span aria-hidden="true">↗</span></Link></div>
      </section>

      <div className="reposide-end">
        <div className="hero-links"><Link href="/reposide/support/">Support</Link><Link href="/reposide/privacy/">Privacy Policy</Link></div>
        <p className="small-print">{reposideDisclaimer}</p>
      </div>
    </>
  );
}
