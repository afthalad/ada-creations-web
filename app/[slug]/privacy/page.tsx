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
}: PageProps<"/[slug]/privacy">): Promise<Metadata> {
  const { slug } = await params;
  const app = findApp(slug);
  return app ? { title: `${app.name} Privacy Policy` } : {};
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[slug]/privacy">) {
  const { slug } = await params;
  const app = findApp(slug);
  if (!app) {
    notFound();
  }

  return (
    <article className="document-page">
      <Link className="back-link" href={`/${app.slug}/`}>← Back to {app.name}</Link>
      <span className="eyebrow">{app.name.toUpperCase()} / LEGAL</span>
      <h1>Privacy policy<span className="heading-period">.</span></h1>
      <p className="effective">Effective date: {app.privacyDate}</p>
      <p>{app.privacyIntro}</p>
      {app.privacySections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <h2>Contact us</h2>
      <p>
        Email: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
        <br />
        Developer: {site.name}
        {site.country ? `, ${site.country}` : ""}
      </p>
    </article>
  );
}
