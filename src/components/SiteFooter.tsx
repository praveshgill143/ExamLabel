import Link from "next/link";

export function SiteFooter() {
  return (
    <footer style={{ borderTop: "1px solid #d8e0ea", background: "#fff", padding: "26px 16px" }}>
      <div style={{ width: "min(1180px, 100%)", margin: "0 auto" }}>
        <Link href="/" style={{ color: "#172033", fontWeight: 800, textDecoration: "none" }}>ExamLabel</Link>
        <nav aria-label="Footer navigation" style={{ display: "flex", flexWrap: "wrap", gap: "12px 22px", marginTop: 14 }}>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
        </nav>
        <p style={{ color: "#667085", fontSize: 13, margin: "14px 0 0" }}>
          Online tools for creating printable labels from spreadsheet data.
        </p>
      </div>
    </footer>
  );
}
