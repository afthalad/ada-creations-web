import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Screenshots from "@/components/Screenshots";
import StoreButtons from "@/components/StoreButtons";
import { apps, findApp } from "@/data/apps";

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const app = findApp(slug);
  if (!app) {
    return {};
  }
  const image = app.heroImage ?? `/og/${app.slug}.png`;
  return {
    title: app.name,
    description: app.description,
    alternates: { canonical: `/${app.slug}/` },
    openGraph: {
      title: app.name,
      description: app.description,
      url: `/${app.slug}/`,
      images: [{ url: image, width: app.heroImage ? 1800 : 1200, height: app.heroImage ? 771 : 630 }],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function AppPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const app = findApp(slug);
  if (!app) {
    notFound();
  }

  return (
    <>
      <section className={`app-hero ${app.theme === "ink" ? "app-hero-ink" : "app-hero-playful"}`}>
        <div className="app-hero-copy"><Link className="back-link" href="/#apps">← All apps</Link><span className="eyebrow">{app.eyebrow ?? "A LITTLE JOY, ANYTIME"}</span><Image className="app-icon" src={app.icon} alt={`${app.name} icon`} width={86} height={86} priority /><h1>{app.name}<span className="heading-period">.</span></h1><p className="app-tagline">{app.tagline}</p><p className="app-summary">{app.summary}</p><StoreButtons app={app} /><div className="hero-links"><Link href={`/${app.slug}/privacy/`}>Privacy policy ↗</Link>{app.termsSections ? <Link href={`/${app.slug}/terms/`}>Terms of use ↗</Link> : null}<Link href={`/${app.slug}/support/`}>Get support ↗</Link></div></div>
        <div className="app-hero-image"><Image src={app.heroImage ?? `/apps/${app.slug}/header.png`} alt={`${app.name} artwork`} width={1600} height={900} priority /></div>
      </section>
      <section className="page-section"><div className="section-heading"><div><span className="eyebrow">A CLOSER LOOK</span><h2>Inside the app<span className="heading-period">.</span></h2></div><p>A look at how {app.name} works.</p></div><Screenshots app={app} /></section>
      <section className="page-section features-section"><div><span className="eyebrow">THE DETAILS</span><h2>Made to make<br />things easier<span className="heading-period">.</span></h2></div><ul className="features">
          {app.features.map((feature, i) => (
            <li key={feature}><span className="feature-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><span>{feature}</span></li>
          ))}
        </ul>
      </section>
      <section className="info-band"><div><span className="eyebrow">GOOD TO KNOW</span><h2>Everything in one place.</h2><p>{app.notes}</p></div><div className="info-actions"><Link href={`/${app.slug}/privacy/`}>Read privacy policy <span>↗</span></Link>{app.termsSections ? <Link href={`/${app.slug}/terms/`}>Read terms of use <span>↗</span></Link> : null}<Link href={`/${app.slug}/support/`}>Visit support <span>↗</span></Link></div></section>
    </>
  );
}
