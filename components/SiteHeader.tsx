import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        {site.name}
      </Link>
    </header>
  );
}
