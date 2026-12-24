import type { Metadata } from "next";
import Link from "next/link";
import { reposideDisclaimer } from "@/data/apps/reposide";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Reposide Privacy Policy" },
  description: "How Reposide handles your data.",
  alternates: { canonical: "/reposide/privacy/" },
};

export default function ReposidePrivacyPage() {
  return (
    <article className="document-page">
      <Link className="back-link" href="/reposide/">← Back to Reposide</Link>
      <h1>Reposide Privacy Policy</h1>
      <p className="effective">Last updated December 24, 2026</p>
      <p>Reposide is made by Afthal Ahmadh (Ada Creations). We do not collect, receive, sell or share your data through the app. The app has no analytics, advertising or tracking, and there is no Reposide server.</p>
      <section>
        <h2>What stays on your Mac</h2>
        <ul>
          <li>Your GitHub sign-in, stored in the Keychain.</li>
          <li>The names of your repos, folders and files, and the branches you choose, so Finder can show them.</li>
          <li>The files you open.</li>
        </ul>
      </section>
      <section>
        <h2>What goes to GitHub</h2>
        <p>Reposide connects directly to GitHub to sign you in, list the repos you choose and download the files you open. GitHub handles those requests under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a>. Reposide has read-only access and cannot change your repos.</p>
      </section>
      <section>
        <h2>Keeping and deleting data</h2>
        <p><strong>Clear Downloads</strong> removes downloaded files from your Mac. <strong>Sign Out</strong> removes your sign-in, downloaded files, saved names and branch choices.</p>
        <p>Signing out does not withdraw the permission you gave on GitHub. To do that, remove Reposide in <a href="https://github.com/settings/installations">your GitHub application settings</a>.</p>
      </section>
      <section>
        <h2>If you email us</h2>
        <p>We use your email address and message only to reply to you. You can ask us to delete them at any time.</p>
      </section>
      <section>
        <h2>This website</h2>
        <p>This policy covers the Reposide app.</p>
      </section>
      <section>
        <h2>Changes and questions</h2>
        <p>Changes to this policy will appear on this page. For questions, email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
      </section>
      <section>
        <p><Link href="/reposide/support/">Support</Link></p>
        <p className="small-print">{reposideDisclaimer}</p>
      </section>
    </article>
  );
}
