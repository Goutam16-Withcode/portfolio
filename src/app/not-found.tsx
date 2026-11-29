import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-block" style={{ textAlign: "center", padding: "80px 0" }}>
      <span className="eyebrow">404 · Route Not Found</span>
      <h1 className="hero-h1" style={{ marginBottom: "12px" }}>
        This blueprint coordinate is empty.
      </h1>
      <p className="project-desc" style={{ maxWidth: "46ch", margin: "0 auto 22px" }}>
        The page you requested doesn&apos;t exist in this portfolio. Head back to the main spine or launch the lab.
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
        <Link href="/" className="btn-chunky-primary">
          <ArrowLeft size={14} /> Return Home
        </Link>
        <Link href="/lab" className="btn-chunky">
          Open Lab
        </Link>
      </div>
    </section>
  );
}
