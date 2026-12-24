import type { Metadata } from "next";
import Link from "next/link";
import { reposideDisclaimer } from "@/data/apps/reposide";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Reposide Support" },
  description: "Help with Reposide, the Mac app that shows your GitHub repos in Finder.",
  alternates: { canonical: "/reposide/support/" },
};

export default function ReposideSupportPage() {
  return (
    <article className="document-page support-page">
      <Link className="back-link" href="/reposide/">← Back to Reposide</Link>
      <h1>Reposide Support</h1>
      <p className="document-intro">Reposide shows your GitHub repos in the Finder sidebar on your Mac. It is read-only and needs macOS 14 or later.</p>
      <section>
        <h2>Get help</h2>
        <p>Email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>. Please don’t send passwords or private files.</p>
      </section>
      <section>
        <h2>My repos don’t appear</h2>
        <p>Open Reposide and check that <strong>Show in Finder</strong> is on. Then click <strong>Choose Repos…</strong> and make sure the repos are selected on GitHub. Reposide appears under Locations in the Finder sidebar.</p>
      </section>
      <section>
        <h2>Finder says I’m signed out</h2>
        <p>Click <strong>Sign In…</strong> in Finder, then <strong>Open App</strong>, and sign in again.</p>
      </section>
      <section>
        <h2>I can’t change a file</h2>
        <p>Reposide can only read files. Right-click a repo and choose <strong>Copy Clone Command</strong> to get a copy you can edit.</p>
      </section>
      <section>
        <h2>Free up space</h2>
        <p>Open Reposide and click <strong>Clear Downloads</strong>. Your files on GitHub are not affected.</p>
      </section>
      <section>
        <h2>Remove Reposide</h2>
        <p>Click <strong>Sign Out</strong> in Reposide, then delete the app. To remove its access as well, open <a href="https://github.com/settings/installations">your GitHub application settings</a>.</p>
      </section>
      <section>
        <p><Link href="/reposide/privacy/">Privacy Policy</Link></p>
        <p className="small-print">{reposideDisclaimer}</p>
      </section>
    </article>
  );
}
