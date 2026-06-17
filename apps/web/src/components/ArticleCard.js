import Image from "next/image";
import { contentDescription } from "../descriptions";

const blurDataURL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIHZpZXdCb3g9JzAgMCAxNiAxNicgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIGZpbGw9JyNlY2VjZTUnLz48L3N2Zz4=";

export function ArticleCard({ item, priority = false, compact = false }) {
  const text = item.description || item.summary || contentDescription(item);

  return (
    <a
      href={item.externalUrl || "#"}
      target={item.externalUrl ? "_blank" : undefined}
      rel={item.externalUrl ? "noopener noreferrer" : undefined}
      className="content-card group"
    >
      <div
        className={`card-media relative shrink-0 overflow-hidden bg-neutral-100 ${
          compact ? "aspect-[1.45]" : "aspect-[1.5]"
        }`}
      >
        <Image
          src={item.image ?? item.coverImage}
          alt={item.title}
          fill
          priority={priority}
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "p-3" : "p-3.5"}`}>
        <div className="meta-row mb-1">
          <span>{item.category ?? "Selected"}</span>
        </div>

        <h3 className="card-title pb-2.5 mb-2.5 border-b border-neutral-200/80">
          {item.title}
        </h3>

        {text && <p className="content-description mt-1.5">{text}</p>}

        <span className="card-action mt-auto pt-3">
          Baca artikel
          <span aria-hidden="true">↗</span>
        </span>
      </div>
    </a>
  );
}