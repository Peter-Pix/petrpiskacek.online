import fs from "fs";
import path from "path";

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  readTime: string;
  featured?: boolean;
  category?: string;
}

export interface PostData extends PostMeta {
  content: string;
  hook?: string;
  nextPost?: string;
  attachment?: string;
  attachmentLabel?: string;
  attachmentNote?: string;
}

export interface BlogCategory {
  id: string;
  label: string;
  tagline: string;
}

const POSTS_DIR = path.join(process.cwd(), "src/app/blog/posts");

/**
 * Kategorie blogu — pořadí v poli = pořadí na stránce.
 * Každá kategorie má label (nadpis) a tagline (krátký podtitul).
 */
export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    id: "technologie-ai",
    label: "Technologie a AI",
    tagline: "Nástroje, agenti a způsob, jakým s nimi mluvím.",
  },
  {
    id: "mysleni-filozofie",
    label: "Myšlení a filozofie",
    tagline: "Co se děje v hlavě, ve společnosti a ve mně.",
  },
  {
    id: "experimenty-praxe",
    label: "Experimenty a zkušenosti z praxe",
    tagline: "Věci, které jsem postavil nebo zkusil, a co mě naučily.",
  },
];

/**
 * Mapování slug → kategorie.
 * Každý článek patří přesně do jedné kategorie (vícenásobné by rozbilo přehlednost).
 */
const SLUG_TO_CATEGORY: Record<string, string> = {
  // Technologie a AI
  "ai-je-trochu-jako-sexy-holka": "technologie-ai",
  "ai-neni-prirozena": "technologie-ai",
  "gemma-je-zdarma": "technologie-ai",
  "labuti-jezero": "technologie-ai",
  "mluvime-s-kladivem": "technologie-ai",
  "parak-kterej-nezavidi": "technologie-ai",

  // Myšlení a filozofie
  "bojime-se-toho-co-nechapeme": "mysleni-filozofie",
  "dar-pro-ty-co-zivot-milujou": "mysleni-filozofie",
  "legendario": "mysleni-filozofie",
  "obcas-je-dobry-mit-spatnej-napad": "mysleni-filozofie",
  "prekvapeny-lektor": "mysleni-filozofie",
  "proc-nas-to-stve": "mysleni-filozofie",
  "rozkosne-nedokonalosti": "mysleni-filozofie",
  "sny-jsou-kod": "mysleni-filozofie",
  "vyjimecni-obycejnaci": "mysleni-filozofie",
  "zavri-hubu-nebo-otevru-terminal": "mysleni-filozofie",

  // Experimenty a zkušenosti z praxe
  "automatizace-co-setri": "experimenty-praxe",
  "kdo-nevidel-neuveri": "experimenty-praxe",
  "nenadavam-protoze-me-to-bavi": "experimenty-praxe",
  "pred-mesicem-nevedel-co-je-ai-agent": "experimenty-praxe",
  "proc-jsem-agentovi-napsal-ustavu": "experimenty-praxe",
  "proc-mam-tolik-projektu": "experimenty-praxe",
  "proc-to-nedelaji-vsichni": "experimenty-praxe",
  "ukaz-mi-tlacitko-schovej-tovarnu": "experimenty-praxe",
  "zustal-jsem-sam-v-mistnosti-plny-robotu": "experimenty-praxe",
  "z-nuly-do-top-10-google-za-6-mesicu": "experimenty-praxe",
};

export function getCategoryForSlug(slug: string): BlogCategory | undefined {
  const catId = SLUG_TO_CATEGORY[slug];
  return BLOG_CATEGORIES.find((c) => c.id === catId);
}

/** Vrátí kategorie s přiřazenými posty (jen ty, které mají aspoň 1 článek). */
export function getBlogSections(posts: PostMeta[]): Array<{ category: BlogCategory; posts: PostMeta[] }> {
  return BLOG_CATEGORIES.map((category) => ({
    category,
    posts: posts.filter((p) => getCategoryForSlug(p.slug)?.id === category.id),
  })).filter((s) => s.posts.length > 0);
}

/**
 * Parsuje YAML-like frontmatter z MDX souboru.
 * Jednoduchý parser — klíč: hodnota na řádku, hodnota v uvozovkách se stripne.
 */
export function parseFrontmatter(raw: string): Record<string, string> {
  const frontmatter: Record<string, string> = {};
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return frontmatter;

  for (const line of match[1].split("\n")) {
    const sep = line.indexOf(": ");
    if (sep > 0) {
      const key = line.slice(0, sep).trim();
      const val = line.slice(sep + 2).trim().replace(/^"(.*)"$/, "$1");
      frontmatter[key] = val;
    }
  }
  return frontmatter;
}

/** Rozdělí MDX na frontmatter + obsah. */
export function splitFrontmatter(raw: string): { frontmatter: Record<string, string>; content: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { frontmatter: {}, content: raw };
  return { frontmatter: parseFrontmatter(raw), content: match[2].trim() };
}

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

const WORDS_PER_MINUTE = 200;

/** Spočítá readTime z obsahu (slova / 200), zaokrouhleno nahoru. */
export function calcReadTime(content: string): string {
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return `${minutes} min`;
}

/** Vrátí metadata všech postů, seřazené od nejnovějšího. */
export function getAllPosts(): PostMeta[] {
  return getAllSlugs()
    .map((slug) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, `${slug}.mdx`), "utf-8");
      const fm = parseFrontmatter(raw);
      const category = getCategoryForSlug(slug);
      return {
        slug,
        title: fm.title || slug,
        date: fm.date || "2000-01-01",
        description: fm.description || "",
        readTime: fm.readTime || calcReadTime(raw),
        featured: fm.featured === "true",
        category: category?.id,
      } satisfies PostMeta;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Vrátí plný post (metadata + obsah). */
export function getPost(slug: string): PostData | null {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { frontmatter, content } = splitFrontmatter(raw);
  if (!content) return null;

  return {
    slug,
    title: frontmatter.title || slug,
    date: frontmatter.date || "2000-01-01",
    description: frontmatter.description || "",
    readTime: frontmatter.readTime || calcReadTime(content),
    featured: frontmatter.featured === "true",
    content,
    hook: frontmatter.hook,
    nextPost: frontmatter.nextPost,
    attachment: frontmatter.attachment,
    attachmentLabel: frontmatter.attachmentLabel,
    attachmentNote: frontmatter.attachmentNote,
  };
}
