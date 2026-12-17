import { Metadata } from "next";
import Link from "next/link";
import TrackedArticleLink from "@/components/TrackedArticleLink";
import { getAllPosts, getBlogSections, type PostMeta } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — Petr Piskacek",
  description: "Technologie a AI, myšlení a filozofie, experimenty a zkušenosti z praxe.",
  openGraph: {
    title: "Blog — Petr Piskacek",
    description: "Technologie a AI, myšlení a filozofie, experimenty a zkušenosti z praxe.",
    url: "https://petrpiskacek.online/blog",
    siteName: "Petr Piskacek",
    locale: "cs_CZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Petr Piskacek",
    description: "Technologie a AI, myšlení a filozofie, experimenty a zkušenosti z praxe.",
  },
};

const posts = getAllPosts();
const totalMinutes = posts.reduce((sum, p) => sum + parseInt(p.readTime), 0);
const sections = getBlogSections(posts);

function getFeaturedPost(posts: PostMeta[]): PostMeta | null {
  const featured = posts.filter((p) => p.featured);
  if (featured.length === 0) return null;
  const dayIndex = Math.floor(Date.now() / 86_400_000) % featured.length;
  return featured[dayIndex];
}

const featuredPost = getFeaturedPost(posts);

/** Jedna karta článku — horizontálně scrollovatelná, Apple glass styl. */
function PostCard({ post }: { post: PostMeta }) {
  return (
    <TrackedArticleLink
      slug={post.slug}
      location="blog_index_card"
      className="group relative flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-2 hover:border-[var(--gold)] hover:shadow-[var(--card-shadow)] max-sm:w-[84vw] sm:w-[60vw] sm:max-w-[360px] lg:w-[400px] lg:max-w-[400px] lg:p-10"
      aria-label={post.title}
    >
      <div>
        <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)] lg:text-xs lg:tracking-[0.2em]">
          <time dateTime={post.date}>{post.date}</time>
          <span className="text-[var(--border)]">·</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight text-[var(--text)] transition-colors duration-300 group-hover:text-[var(--gold)] lg:mt-7 lg:text-[1.65rem] lg:leading-[1.2]">
          {post.title}
        </h3>
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)] lg:mt-5 lg:text-[1.05rem] lg:leading-relaxed">
          {post.description}
        </p>
      </div>
      <div className="mt-8 flex items-center gap-2 text-sm font-medium text-[var(--gold)] lg:mt-10 lg:text-base">
        Číst článek
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--gold)]/30 transition-all duration-300 group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-zinc-950 lg:h-9 lg:w-9">
          <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </TrackedArticleLink>
  );
}

/** Horizontálně scrollovatelný pás karet. */
function CardRail({ posts }: { posts: PostMeta[] }) {
  return (
    <div className="mt-10 -mx-6 overflow-x-auto px-6 pt-10 pb-8 scrollbar-thin sm:-mx-8 sm:px-8 lg:mt-14 lg:pt-14 lg:pb-12">
      <div className="flex snap-x snap-mandatory gap-5 lg:gap-8">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {/* Spacer na konci, aby poslední karta nelepila k okraji */}
        <div className="w-1 shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Header */}
      <header className="pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div className="container-apple px-6">
          <Link href="/" className="link-apple text-sm text-[var(--text-muted)]">
            ← zpět
          </Link>
          <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
          <p className="mt-4 max-w-xl text-lg text-[var(--text-secondary)]">
            Technologie a AI. Myšlení a filozofie. A hlavně zkušenosti z věcí, které jsem skutečně zkusil.
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            {posts.length} článků · {totalMinutes} minut myšlenek
          </p>
        </div>
      </header>

      {/* Featured */}
      {featuredPost && (
        <section className="container-apple px-6">
          <TrackedArticleLink
            slug={featuredPost.slug}
            location="blog_index_featured"
            className="glass card-hover group block rounded-2xl border-l-2 border-l-[var(--gold)] p-6 sm:p-8"
          >
            <p className="eyebrow text-[var(--gold)]">Dnes doporučuju</p>
            <h2 className="mt-3 text-xl font-semibold leading-snug group-hover:text-[var(--gold)] transition-colors sm:text-2xl">
              {featuredPost.title}
            </h2>
            <p className="mt-3 max-w-2xl text-[var(--text-secondary)] leading-relaxed">{featuredPost.description}</p>
          </TrackedArticleLink>
        </section>
      )}

      {/* Category sections — velké rozestupy, horizontální scroll */}
      <div className="mt-24 sm:mt-32">
        {sections.map((section, i) => (
          <section
            key={section.category.id}
            className={i !== 0 ? "mt-28 sm:mt-40" : ""}
          >
            <div className="container-apple px-6 sm:px-8">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{section.category.label}</h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{section.category.tagline}</p>
                </div>
                <span className="hidden font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] sm:block">
                  {String(i + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-2 h-px bg-gradient-to-r from-[var(--border)] to-transparent" />
            </div>
            <CardRail posts={section.posts} />
          </section>
        ))}
      </div>

      <div className="pb-24" />
    </main>
  );
}
