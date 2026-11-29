import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="section-block">
      <div style={{ marginBottom: "18px" }}>
        <Link href="/blogs" className="mini-link">
          <ArrowLeft size={13} /> All Engineering Notes
        </Link>
      </div>

      <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", marginBottom: "10px" }}>
        <span className="exp-badge">{post.tag}</span>
        <span className="cmd-item-sub">
          {post.date} · {post.readTime}
        </span>
      </div>

      <h1 className="hero-h1" style={{ fontSize: "clamp(26px, 4vw, 36px)", marginBottom: "12px" }}>
        {post.title}
      </h1>
      <p style={{ margin: "0 0 26px", fontSize: "16px", color: "var(--content-secondary)" }}>{post.summary}</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {post.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 10px" }}>
              {sec.heading}
            </h2>
            {sec.body.map((para, idx) => (
              <p key={idx} style={{ margin: "0 0 12px", color: "var(--content-secondary)", fontSize: "15px", lineHeight: 1.75 }}>
                {para}
              </p>
            ))}
            {sec.code && <pre className="cli-output-pre">{sec.code}</pre>}
          </section>
        ))}
      </div>
    </article>
  );
}
