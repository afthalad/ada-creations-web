import AppCard from "@/components/AppCard";
import { apps } from "@/data/apps";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Simple, cheerful games and apps</h1>
        <p>Small things made with care. Pick one to find out more.</p>
      </section>
      <section className="card">
        <div className="apps">
          {apps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </section>
    </>
  );
}
