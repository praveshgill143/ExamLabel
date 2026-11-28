import Link from "next/link";
import type { ReactNode } from "react";

type InfoPageProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function InfoPage({ title, description, children }: InfoPageProps) {
  return (
    <div className="seo-page">
      <nav className="seo-nav" aria-label="Page navigation">
        <Link className="seo-brand" href="/">ExamLabel</Link>
        <Link className="seo-nav-link" href="/">Back to label generator</Link>
      </nav>
      <main className="seo-content">
        <p className="eyebrow">ExamLabel information</p>
        <h1>{title}</h1>
        <p className="seo-lede">{description}</p>
        {children}
      </main>
    </div>
  );
}
