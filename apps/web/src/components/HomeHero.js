"use client";

import Image from "next/image";
import { ArticleCard } from "./ArticleCard";
import { CompactStoryCard } from "./CompactStoryCard";
import { contentDescription } from "../descriptions";

const blurDataURL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIHZpZXdCb3g9JzAgMCAxNiAxNicgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nMTYnIGZpbGw9JyNlY2VjZTUnLz48L3N2Zz4=";

export function HomeHero({ featured, supporting = [], ideas = [] }) {
  if (!featured) {
    return (
      <section className="page-shell py-24 text-center">
        <h1 className="text-3xl font-bold">Konten belum tersedia</h1>
        <p className="content-description mx-auto mt-4 max-w-xl text-center">
          Jalankan API Running Vision untuk memuat konten halaman.
        </p>
      </section>
    );
  }

  return (
    <section className="page-shell hero-grid page-reveal pt-8 md:pt-12">
      <div className="hero-panel group">
        <div className="hero-copy">
          <div className="meta-row">
            <span>{featured.category}</span>
          </div>
          {/* JUDUL CARD BESAR: Ditambahin utilitas Tailwind buat nempa font-nya jadi raksasa & tebal */}
          <h1 className="hero-title text-3xl font-black tracking-tight md:text-5xl lg:text-6xl leading-[1.1]">
            {featured.title}
          </h1>
          {/* DESKRIPSI CARD BESAR: Sizenya dinaikin biar seimbang */}
          <p className="hero-description text-base md:text-lg lg:text-xl leading-relaxed text-neutral-600">
            {contentDescription(featured)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={featured.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rv-button rv-button-primary"
            >
              Jelajahi artikel
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#watch" className="rv-button rv-button-ghost">
              Tonton stories
            </a>
          </div>
        </div>

        <a
          href={featured.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-media"
          aria-label={featured.title}
        >
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            priority
            placeholder="blur"
            blurDataURL={blurDataURL}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
          <span className="hero-badge">Featured</span>
        </a>
      </div>

      <div className="hero-support">
        {supporting.map((item, index) => (
          <ArticleCard
            key={item.slug}
            item={item}
            priority={index === 0}
            compact
          />
        ))}
      </div>

      <aside className="hero-sidebar" aria-label="Berita Ideas">
        <div className="sidebar-heading">
          <span>Latest ideas</span>
          <a href="/ideas">See all</a>
        </div>
        {ideas.slice(0, 6).map((item) => (
          <CompactStoryCard key={item.slug} item={item} />
        ))}
      </aside>
    </section>
  );
}