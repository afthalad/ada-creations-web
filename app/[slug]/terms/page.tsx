import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { apps, findApp } from "@/data/apps";
import { site } from "@/lib/site";
import Link from "next/link";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.filter((app) => app.termsSections).map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]/terms">): Promise<Metadata> {
  const { slug } = await params;
  const app = findApp(slug);
  return app?.termsSections ? { title: `${app.name} Terms of Use` } : {};
}

export default async function TermsPage({
  params,
}: PageProps<"/[slug]/terms">) {
  const { slug } = await params;
  const app = findApp(slug);
  if (!app?.termsSections) {
    notFound();
  }

  return (
    <article className="document-page">
      <Link className="back-link" href={`/${app.slug}/`}>← Back to {app.name}</Link>
      <span className="eyebrow">{app.name.toUpperCase()} / LEGAL</span>
      <h1>Terms of use<span className="heading-period">.</span></h1>
      <p className="effective">Effective date: {app.termsDate}</p>
      {app.termsIntro ? <p>{app.termsIntro}</p> : null}
      {app.termsSections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <section>
        <h2>Contact us</h2>
        <p>
          Questions about these Terms? Email{" "}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
          <br />
          Developer: {site.name}
          {site.country ? `, ${site.country}` : ""}
          <br />
          See also the <Link href={`/${app.slug}/privacy/`}>{app.name} privacy policy</Link>.
        </p>
      </section>
    </article>
  );
}
