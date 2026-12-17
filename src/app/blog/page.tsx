import { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import BlogExplorer from "@/components/BlogExplorer";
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

/** Featured = nejnovější označený článek. */
function getFeaturedPost(posts: PostMeta[]): PostMeta | null {
  const featured = posts.filter((p) => p.featured);
  if (featured.length === 0) return null;
  return [...featured].sort((a, b) => b.date.localeCompare(a.date))[0];
}

const featuredPost = getFeaturedPost(posts);

const chips = [
  { id: "all", label: "Všechny", count: posts.length },
  ...sections.map((s) => ({ id: s.category.id, label: s.category.label, count: s.posts.length })),
];

export default function BlogPage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Nav />

      <header className="border-b pb-14 pt-28 sm:pb-20 sm:pt-36" style={{ borderColor: "var(--border)" }}>
        <div className="container-apple px-5 sm:px-8">
          <Link href="/" className="text-sm transition-colors hover:text-[var(--gold)]" style={{ color: "var(--text-muted)" }}>
            ← zpět
          </Link>
          <p className="eyebrow mt-10">Blog · Technologie, myšlení, praxe</p>
          <h1 className="headline-lg mt-5">Co jsem napsal</h1>
          <p className="subhead mt-6 max-w-2xl">
            Technologie a AI. Myšlení a filozofie. A hlavně zkušenosti z věcí, které jsem skutečně zkusil.
          </p>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em]" style={{ color: "var(--text-muted)" }}>
            {posts.length} článků · {totalMinutes} minut čtení
          </p>
        </div>
      </header>

      <BlogExplorer posts={posts} featured={featuredPost} chips={chips} totalMinutes={totalMinutes} />

    </main>
  );
}
