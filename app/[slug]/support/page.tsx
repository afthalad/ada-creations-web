import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { apps, findApp } from "@/data/apps";
import { site } from "@/lib/site";
import Link from "next/link";

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]/support">): Promise<Metadata> {
  const { slug } = await params;
  const app = findApp(slug);
  return app ? { title: `${app.name} Support` } : {};
}

export default async function SupportPage({
  params,
}: PageProps<"/[slug]/support">) {
  const { slug } = await params;
  const app = findApp(slug);
  if (!app) {
    notFound();
  }

  return (
    <article className="document-page support-page">
      <Link className="back-link" href={`/${app.slug}/`}>← Back to {app.name}</Link>
      <span className="eyebrow">{app.name.toUpperCase()} / SUPPORT</span>
      <h1>How can we help<span className="heading-period">?</span></h1>
      <p className="document-intro">Need a hand with {app.name}? Send us an email and tell us what happened.</p>
      <a className="support-email" href={`mailto:${site.supportEmail}?subject=${encodeURIComponent(`${app.name} support`)}`}><span>EMAIL SUPPORT</span><strong>{site.supportEmail}</strong><span aria-hidden="true">↗</span></a>
      <h2>Common questions</h2>
      {app.questions.map((item) => (
        <section className="faq-item" key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></section>
      ))}
    </article>
  );
}
