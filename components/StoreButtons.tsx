import type { App } from "@/data/apps/types";

function StoreButton({ label, url }: { label: string; url?: string }) {
  if (!url) {
    return null;
  }
  return (
    <a className="button" href={url}>
      {label}
    </a>
  );
}

export default function StoreButtons({ app }: { app: App }) {
  if (!app.playStoreUrl && !app.appStoreUrl) return null;
  return (
    <div className="buttons">
      <StoreButton label="Google Play" url={app.playStoreUrl} />
      <StoreButton label="App Store" url={app.appStoreUrl} />
    </div>
  );
}
