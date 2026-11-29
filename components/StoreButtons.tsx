import type { App } from "@/data/apps/types";

function StoreButton({ label, url }: { label: string; url?: string }) {
  if (!url) {
    return <span className="button soon">{label} – coming soon</span>;
  }
  return (
    <a className="button" href={url}>
      {label}
    </a>
  );
}

export default function StoreButtons({ app }: { app: App }) {
  return (
    <div className="buttons">
      <StoreButton label="Google Play" url={app.playStoreUrl} />
      <StoreButton label="App Store" url={app.appStoreUrl} />
    </div>
  );
}
