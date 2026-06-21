import Image from "next/image";
import { contentDescription } from "../descriptions";

const blurDataURL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIHZpZXdCb3g9JzAgMCAxNiAxNicgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIGZpbGw9JyNlY2VjZTUnLz48L3N2Zz4=";

function Meta({ item }) {
  return (
    <div className="meta-row">
      <span>{item.category ?? "Running"}</span>
    </div>
  );
}

function SupportingStory({ item }) {
  const description = contentDescription(item);

  return (
    <a
      href={item.externalUrl || "#"}
      target={item.externalUrl ? "_blank" : undefined}
      rel={item.externalUrl ? "noopener noreferrer" : undefined}
      className="supporting-card group"
    >
      <div className="card-media relative aspect-[1.72] overflow-hidden bg-neutral-100">
        <Image
          src={item.image ?? item.coverImage}
          alt={item.title}
          fill
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
        />
      </div>
      <div className="min-w-0 p-3.5">
        <Meta item={item} />
        <h2 className="card-title">{item.title}</h2>
        {description && (
        <p className="content-description mt-3 max-w-3xl text-base md:text-lg lg:text-xl leading-relaxed text-neutral-600">
         {description}
        </p>
      )}
      </div>
    </a>
  );
}

export function EditorialLead({ featured, supporting = [] }) {
  if (!featured) return null;

  const description = contentDescription(featured);

  return (
    <section className="page-shell page-reveal mt-10 md:mt-14">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(270px,0.9fr)] lg:gap-12">
        <a
          href={featured.externalUrl || "#"}
          target={featured.externalUrl ? "_blank" : undefined}
          rel={featured.externalUrl ? "noopener noreferrer" : undefined}
          className="lead-card group"
        >
          <div className="card-media relative aspect-[1.5] overflow-hidden bg-neutral-100">
            <Image
              src={featured.image ?? featured.coverImage}
              alt={featured.title}
              fill
              priority
              placeholder="blur"
              blurDataURL={blurDataURL}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              sizes="(max-width: 1024px) 100vw, 68vw"
            />
          </div>
          <div className="p-5 md:p-6">
            <Meta item={featured} />
            
            {/* JUDUL UTAMA BESAR: Ditambah kelas penimpa teks biar kokoh dan tebal */}
            <h2 className="lead-title text-3xl font-black tracking-tight md:text-5xl lg:text-6xl leading-[1.1]">
              {featured.title}
            </h2>
            
            {/* DESKRIPSI UTAMA BESAR: Ukuran font dinaikkan biar padat */}
            {description && (
              <p className="content-description mt-3 max-w-3xl text-base md:text-lg lg:text-xl leading-relaxed text-neutral-600">
                {description}
              </p>
            )}
          </div>
        </a>

        <aside
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1"
          aria-label="Artikel pendamping"
        >
          {supporting.slice(0, 2).map((item) => (
            <SupportingStory key={item.slug} item={item} />
          ))}
        </aside>
      </div>
    </section>
  );
}