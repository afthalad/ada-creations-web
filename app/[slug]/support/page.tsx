import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { apps, findApp } from "@/data/apps";
import { site } from "@/lib/site";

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
    <article className="card">
      <h1>{app.name} Support</h1>
      <p>We are happy to help. Write to us and we will reply as soon as we can.</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
      </p>
      <h2>Common questions</h2>
      {app.questions.map((item) => (
        <p key={item.question}>
          <strong>{item.question}</strong>
          <br />
          {item.answer}
        </p>
      ))}
    </article>
  );
}
