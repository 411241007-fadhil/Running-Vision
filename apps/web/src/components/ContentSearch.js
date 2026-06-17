"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { contentDescription } from "../descriptions";

const categories = [
  "Semua",
  "Running",
  "Gear",
  "Nutrition",
  "Training",
  "Community",
  "Music",
  "Video",
];

function normalize(value) {
  return value
    .toLocaleLowerCase("id")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function ContentSearch({ items = [] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const deferredQuery = useDeferredValue(query);
  const active = Boolean(deferredQuery.trim()) || category !== "Semua";

  const results = useMemo(() => {
    const term = normalize(deferredQuery);

    return items.filter((item) => {
      const matchesCategory =
        category === "Semua" || item.searchCategory === category;
      const description = contentDescription(item);
      const searchable = normalize(
        [
          item.title,
          item.category,
          item.searchCategory,
          item.source,
          description,
          item.artist,
          item.brand,
        ]
          .filter(Boolean)
          .join(" "),
      );

      return matchesCategory && (!term || searchable.includes(term));
    });
  }, [category, deferredQuery, items]);

  function resetSearch() {
    setQuery("");
    setCategory("Semua");
  }

  return (
    <section
      id="content-search"
      className="page-shell page-reveal mt-20 scroll-mt-32 md:mt-24"
      aria-labelledby="content-search-title"
    >
      <div className="search-panel">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="section-eyebrow">Explore Running Vision</p>
            <h2 id="content-search-title" className="section-title">
              Cari konten
            </h2>
            <p className="content-description section-description">
              Temukan artikel, ideas, playlist, dan video tanpa reload halaman.
            </p>
          </div>

          <div className="search-box">
            <label htmlFor="running-vision-search" className="sr-only">
              Cari artikel, ideas, music, atau video
            </label>
            <input
              id="running-vision-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari artikel, ideas, music, atau video..."
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-neutral-500"
            />
            {active && (
              <button
                type="button"
                onClick={resetSearch}
                className="border-l border-black/15 px-4 text-xs font-semibold uppercase tracking-wide hover:bg-neon"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
          aria-label="Filter kategori konten"
        >
          {categories.map((item) => {
            const selected = category === item;

            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setCategory(item)}
                className={`category-chip ${
                  selected ? "category-chip-active" : "bg-white hover:bg-neon"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {active && (
          <div className="mt-8" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
              {results.length} hasil ditemukan
            </p>

            {results.length ? (
              <div className="mt-4 grid gap-x-6 md:grid-cols-2">
                {results.map((item) => {
                  const desc = contentDescription(item);
                  return (
                    <a
                      key={`${item.source}-${item.slug}`}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="search-result group"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-neon px-2.5 py-1 text-[11px] font-semibold uppercase">
                          {item.searchCategory}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                          {item.source}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-bold leading-snug tracking-tight transition-opacity duration-300 group-hover:opacity-65">
                        {item.title}
                      </h3>
                      {desc && (
                        <p className="content-description mt-2 line-clamp-2">
                          {desc}
                        </p>
                      )}
                    </a>
                  );
                })}
              </div>
            ) : (
              <p className="mt-6 text-lg font-bold">Konten tidak ditemukan</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}