import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Engineering Notes & Blogs | Goutam Sharma",
  description: "Technical write-ups on temporal leakage prevention, Docker sandboxing for LLM code patches, and OCR/VLM diagram evaluation.",
};

export default function BlogsPage() {
  return (
    <section className="section-block">
      <div style={{ marginBottom: "18px" }}>
        <Link href="/" className="mini-link">
          <ArrowLeft size={13} /> Back Home
        </Link>
      </div>

      <div className="section-head">
        <div>
          <span className="eyebrow">Writing &amp; Notes</span>
          <h1 className="section-title" style={{ fontSize: "32px" }}>
            Engineering Blogs
          </h1>
        </div>
        <span className="cmd-item-sub">{BLOG_POSTS.length} technical write-ups</span>
      </div>

      <div className="exp-list">
        {BLOG_POSTS.map((post) => (
          <Link key={post.slug} href={`/blogs/${post.slug}`} className="post-card" data-inspect={`<BlogCard:${post.slug} />`}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span className="exp-badge">{post.tag}</span>
              <span className="cmd-item-sub">
                {post.date} · {post.readTime}
              </span>
            </div>
            <h2 style={{ margin: "4px 0 0", fontSize: "19px", fontWeight: 700, letterSpacing: "-0.02em" }}>{post.title}</h2>
            <p className="project-desc">{post.summary}</p>
            <span className="mini-link" style={{ alignSelf: "flex-start", marginTop: "4px" }}>
              Read Article <ArrowRight size={13} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
