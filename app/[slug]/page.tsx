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
  const image = `/og/${app.slug}.png`;
  return {
    title: app.name,
    description: app.description,
    alternates: { canonical: `/${app.slug}/` },
    openGraph: {
      title: app.name,
      description: app.description,
      url: `/${app.slug}/`,
      images: [{ url: image, width: 1200, height: 630 }],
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
      <Image
        className="header-image"
        src={`/apps/${app.slug}/header.png`}
        alt={`${app.name} – ${app.tagline}`}
        width={1600}
        height={500}
        priority
      />
      <section className="hero">
        <Image
          className="app-icon"
          src={app.icon}
          alt={`${app.name} icon`}
          width={128}
          height={128}
          priority
        />
        <h1>{app.name}</h1>
        <p>{app.summary}</p>
        <StoreButtons app={app} />
      </section>

      <Screenshots app={app} />

      <section className="card">
        <h2>What you can do</h2>
        <ul className="features">
          {app.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="card spaced">
        <h2>Good to know</h2>
        <p>
          {app.notes} Read the{" "}
          <Link href={`/${app.slug}/privacy/`}>privacy policy</Link> for
          details.
        </p>
        <p>
          Need help or have an idea? Visit the{" "}
          <Link href={`/${app.slug}/support/`}>support page</Link>.
        </p>
      </section>
    </>
  );
}
