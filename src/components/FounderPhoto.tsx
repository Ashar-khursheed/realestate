import Image from "next/image";
import { site } from "@/lib/site";

export default function FounderPhoto({ className = "" }: { className?: string }) {
  const { photo, name } = site.founder;
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className={`founder-photo ${className}`}>
      {photo ? (
        <Image src={photo} alt={name} fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: "cover" }} />
      ) : (
        <div className="founder-placeholder" aria-label={name}>
          <span>{initials}</span>
          <small>Add photo in src/lib/site.ts</small>
        </div>
      )}
    </div>
  );
}
