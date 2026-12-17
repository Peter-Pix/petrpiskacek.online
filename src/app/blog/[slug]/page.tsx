import { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import TrackedArticleLink from "@/components/TrackedArticleLink";
import { getAllSlugs, getPost, getCategoryForSlug } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Petr Piskacek`,
    description: post.description,
    openGraph: {
      title: `${post.title} — Petr Piskacek`,
      description: post.description,
      url: `https://petrpiskacek.online/blog/${slug}`,
      siteName: "Petr Piskacek",
      locale: "cs_CZ",
      type: "article",
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — Petr Piskacek`,
      description: post.description,
    },
  };
}

/** Vyrenderuje inline formátování: **bold** a *italic* uvnitř odstavce. */
function renderInline(text: string, keyPrefix: string) {
  // rozdělíme na tokeny podle **bold**, *italic* a [text](url)
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-b${i}`} className="font-semibold text-[var(--text)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={`${keyPrefix}-i${i}`}>{part.slice(1, -1)}</em>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a key={`${keyPrefix}-a${i}`} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="text-[var(--gold)] underline underline-offset-4 decoration-[var(--gold)]/40 hover:decoration-[var(--gold)] transition-colors">
          {linkMatch[1]}
        </a>
      );
    }
    return <span key={`${keyPrefix}-t${i}`}>{part}</span>;
  });
}

function renderMdx(content: string) {
  const lines = content.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("---")) {
      return <hr key={i} className="border-none h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent my-12" />;
    }
    if (line.startsWith("> ")) {
      return (
        <blockquote key={i} className="border-l-2 border-[var(--gold)] pl-5 py-1 my-8 text-[var(--text)] text-lg italic leading-relaxed">
          {line.replace(/^> /, "")}
        </blockquote>
      );
    }
    if (line.startsWith("## ")) {
      return <h2 key={i} className="text-xl font-semibold text-[var(--text)] mt-10 mb-4">{line.replace(/^## /, "")}</h2>;
    }
    if (line.startsWith("**") && line.endsWith("**") && !line.slice(2, -2).includes("**")) {
      return <p key={i} className="font-semibold text-[var(--text)] text-lg">{line.replace(/\*\*/g, "")}</p>;
    }
    if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**")) {
      return <p key={i} className="italic text-[var(--text-muted)]">{line.replace(/\*/g, "")}</p>;
    }
    if (line.startsWith("```")) {
      // Zjisti, jestli je to otevírací nebo uzavírací fence (lichý/sudý výskyt).
      const fencesBefore = lines.slice(0, i).filter((l) => l.startsWith("```")).length;
      const isOpening = fencesBefore % 2 === 0;
      if (!isOpening) {
        // Uzavírací fence — přeskoč (obsah už zpracoval otevírací blok).
        return null;
      }
      const codeLines: string[] = [];
      let j = i + 1;
      while (j < lines.length && !lines[j].startsWith("```")) {
        codeLines.push(lines[j]);
        j++;
      }
      if (codeLines.length > 0) {
        return (
          <pre key={i} className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] p-4 my-6 overflow-x-auto text-sm font-mono leading-relaxed text-[var(--text-secondary)]">
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
      }
      return null;
    }
    if (line.startsWith("- ")) {
      const parts = line.slice(2).split("→");
      return (
        <p key={i} className="text-[var(--text-secondary)] pl-4 -indent-4">
          <span className="text-[var(--gold)]">•</span>{" "}
          {renderInline(parts[0].trim(), `li${i}`)}
          {parts.length > 1 && (
            <>
              {" "}<span className="text-[var(--text-muted)]">→</span>{" "}
              {renderInline(parts.slice(1).join("→").trim(), `li${i}r`)}
            </>
          )}
        </p>
      );
    }
    if (line === "") return null;
    // Obrázek na vlastním řádku: ![alt](src)
    const img = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (img) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={img[2]} alt={img[1]} loading="lazy" decoding="async" className="w-full rounded-xl border border-[var(--border)] my-8" />
      );
    }
    return <p key={i} className="text-[var(--text-secondary)]">{renderInline(line, `p${i}`)}</p>;
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return (
      <main className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
        <Nav />
        <div className="container-read mx-auto px-6 py-24">
          <Link href="/blog" className="text-sm text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors">
            ← Blog
          </Link>
          <h1 className="mt-8 text-2xl font-bold">Článek nenalezen</h1>
        </div>
      </main>
    );
  }

  const nextPost = post.nextPost ? getPost(post.nextPost) : null;

  const category = getCategoryForSlug(post.slug);

  return (
    <main className="min-h-screen" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Nav />
      <article className="container-read mx-auto break-words px-5 pb-24 pt-28 sm:px-6 sm:pt-32">
        <Link href="/blog" className="text-sm transition-colors hover:text-[var(--gold)]" style={{ color: "var(--text-muted)" }}>
          ← Blog
        </Link>
        {category && (
          <p className="eyebrow mt-10" style={{ color: "var(--gold)" }}>{category.label}</p>
        )}
        <h1 className="mt-5 text-[2.5rem] font-bold tracking-tight leading-[1.1] max-sm:text-[2rem]">{post.title}</h1>
        {post.hook && (
          <p className="mt-3 text-lg italic leading-relaxed sm:text-xl" style={{ color: "var(--text-muted)" }}>{post.hook}</p>
        )}
        <div className="mt-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.12em]" style={{ color: "var(--text-muted)" }}>
          <time dateTime={post.date}>{post.date}</time>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <div className="mt-10 h-px w-full bg-gradient-to-r from-[var(--border)] to-transparent" />

        <div className="mt-10 space-y-6 text-[1.0625rem] leading-[1.8] text-[var(--text-secondary)] max-sm:text-[1rem]">
          {renderMdx(post.content)}
        </div>

        {post.attachment && (
          <section className="glass mt-16 rounded-2xl p-6">
            <p className="section-label" style={{ color: "var(--gold)" }}>Příloha</p>
            <div className="mt-2 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text)]">{post.attachmentLabel}</h2>
                {post.attachmentNote && (
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{post.attachmentNote}</p>
                )}
              </div>
              <a
                href={post.attachment}
                target="_blank"
                rel="noopener noreferrer"
              className="shrink-0 rounded-lg border border-[var(--gold)] px-4 py-2 text-sm font-medium text-[var(--gold)] transition-colors hover:bg-[var(--gold)] hover:text-zinc-950"
              >
                Otevřít dokument
              </a>
            </div>
          </section>
        )}

        {nextPost && (
          <section className="glass mt-16 rounded-2xl p-6">
            <p className="section-label" style={{ color: "var(--gold)" }}>Další článek</p>
            <TrackedArticleLink slug={nextPost.slug} location="blog_article_next" className="group mt-2 block">
              <h2 className="text-lg font-semibold transition-colors group-hover:text-[var(--gold)]">{nextPost.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{nextPost.description}</p>
            </TrackedArticleLink>
          </section>
        )}
      </article>
    </main>
  );
}
