"use client";

import { useMemo, useState } from "react";
import TrackedArticleLink from "@/components/TrackedArticleLink";
import type { PostMeta } from "@/lib/posts";

type Chip = { id: string; label: string; count: number };

function parseDate(date: string): number {
  const m = date.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);
  if (!m) return 0;
  return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).getTime();
}

function sortByDate(posts: PostMeta[]): PostMeta[] {
  return [...posts].sort((a, b) => parseDate(b.date) - parseDate(a.date));
}

export default function BlogExplorer({
  posts,
  featured,
  chips,
  totalMinutes,
}: {
  posts: PostMeta[];
  featured: PostMeta | null;
  chips: Chip[];
  totalMinutes: number;
}) {
  const [active, setActive] = useState("all");

  const labelFor = (id?: string) => chips.find((c) => c.id === id)?.label ?? id ?? "";

  const list = useMemo(() => {
    const sorted = sortByDate(posts);
    if (active === "all") return sorted;
    return sorted.filter((p) => p.category === active);
  }, [posts, active]);

  return (
    <div>
      {/* Featured */}
      {featured && (
        <section className="container-apple px-5 pt-16 sm:px-8 sm:pt-24">
          <TrackedArticleLink
            slug={featured.slug}
            location="blog_featured"
            className="glass card-hover group block rounded-3xl p-8 sm:p-12"
          >
            <p className="section-label" style={{ color: "var(--gold)" }}>
              Featured článek
            </p>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-[var(--gold)] sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--text-secondary)" }}>
              {featured.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em]" style={{ color: "var(--text-muted)" }}>
              <time dateTime={featured.date}>{featured.date}</time>
              <span>·</span>
              <span>{featured.readTime}</span>
              {featured.category && <span className="rounded-full border px-3 py-1" style={{ borderColor: "var(--border)" }}>{labelFor(featured.category)}</span>}
            </div>
          </TrackedArticleLink>
        </section>
      )}

      {/* Filtr + seznam */}
      <section className="container-apple px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-wrap items-center gap-2.5">
          {chips.map((chip) => (
            <button
              key={chip.id}
              onClick={() => setActive(chip.id)}
              aria-pressed={active === chip.id}
              className="rounded-full border px-4 py-2.5 text-sm font-medium transition-colors"
              style={
                active === chip.id
                  ? { background: "var(--gold)", borderColor: "var(--gold)", color: "var(--text-inverse)" }
                  : { borderColor: "var(--border)", color: "var(--text-secondary)" }
              }
            >
              {chip.label}
              <span className="ml-2 font-mono text-xs opacity-60">{chip.count}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {active === "all" ? "Nejnovější články" : chips.find((c) => c.id === active)?.label}
          </h2>
          <span className="shrink-0 font-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--text-muted)" }}>
            {list.length} z {posts.length} · {totalMinutes} min
          </span>
        </div>

        <div className="mt-8 space-y-4">
          {list.map((post) => (
            <TrackedArticleLink
              key={post.slug}
              slug={post.slug}
              location="blog_card"
              className="glass group block rounded-2xl p-6 transition-colors hover:border-[var(--gold)] sm:p-7"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: "var(--text-muted)" }}>
                    {post.category && (
                      <span className="rounded-full border px-2.5 py-0.5" style={{ borderColor: "var(--border)", color: "var(--gold)" }}>
                        {labelFor(post.category)}
                      </span>
                    )}
                    <time dateTime={post.date}>{post.date}</time>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-[var(--gold)] sm:text-2xl">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-secondary)" }}>
                    {post.description}
                  </p>
                </div>
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)]"
                  style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
                >
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-zinc-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </TrackedArticleLink>
          ))}
        </div>
      </section>
    </div>
  );
}
