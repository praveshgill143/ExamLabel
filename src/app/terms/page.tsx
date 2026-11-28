import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read the terms for using the ExamLabel online spreadsheet-to-label tool.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <InfoPage title="Terms of Use" description="Please read these terms before using the ExamLabel website.">
      <p><strong>Last updated: 28 November 2026</strong></p>
      <section className="seo-section">
        <h2>1. Using ExamLabel</h2>
        <p>ExamLabel is provided as a tool to help users convert supported Excel and CSV spreadsheet records into printable labels. You may use it for lawful personal, educational, organisational or business purposes.</p>
      </section>
      <section className="seo-section">
        <h2>2. Your files and information</h2>
        <p>You are responsible for the files you select, the accuracy of their contents and your authority to use the information in them. Do not use ExamLabel to process information unlawfully or to infringe another person&apos;s rights. Do not use a device or browser you do not trust for confidential information.</p>
      </section>
      <section className="seo-section">
        <h2>3. Review labels before printing</h2>
        <p>You are responsible for checking the records, spelling, field headings, page layout and generated PDF before printing or distributing labels. Printing dimensions can vary with printer settings. For the intended A4 layout, use Actual Size or 100% scale and check a test page first.</p>
      </section>
      <section className="seo-section">
        <h2>4. Availability and changes</h2>
        <p>We aim to keep the website useful and available, but uninterrupted or error-free operation is not guaranteed. Features may be changed, suspended or discontinued as the project develops.</p>
      </section>
      <section className="seo-section">
        <h2>5. Intellectual property</h2>
        <p>The ExamLabel name, website design and software are protected by applicable intellectual property laws. These terms do not transfer ownership of the website or its software to you. You retain responsibility for and rights in the spreadsheet data you provide.</p>
      </section>
      <section className="seo-section">
        <h2>6. Disclaimer and limitation</h2>
        <p>ExamLabel is provided on an “as is” and “as available” basis, to the extent permitted by applicable law. We do not guarantee that generated labels will be suitable for every printer, sheet type or purpose. To the extent permitted by law, the project is not liable for losses arising from reliance on unverified spreadsheet data, printing errors, interruptions or inability to use the website.</p>
      </section>
      <section className="seo-section">
        <h2>7. Updates to these terms</h2>
        <p>These terms may be updated when the website or its features change. Continued use of the website after an update means you accept the revised terms, to the extent permitted by applicable law.</p>
      </section>
      <section className="seo-section">
        <h2>8. Contact</h2>
        <p>For questions about these terms, use the <a href="https://github.com/praveshgill143/ExamLabel/issues" target="_blank" rel="noreferrer">ExamLabel issue tracker</a>. Do not include private or confidential information in a public report.</p>
      </section>
    </InfoPage>
  );
}
