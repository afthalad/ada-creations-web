import Image from "next/image";
import type { App } from "@/data/apps/types";

export default function Screenshots({ app }: { app: App }) {
  return (
    <div className="shots" aria-label={`${app.name} screenshots`}>
      {app.screenshots.map((shot) => (
        <Image
          key={shot.file}
          src={`/apps/${app.slug}/${shot.file}`}
          alt={shot.description}
          width={393}
          height={700}
          sizes="(max-width: 600px) 230px, 290px"
        />
      ))}
    </div>
  );
}
