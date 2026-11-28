import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Contact ExamLabel",
  description: "Find out how to contact the ExamLabel project for questions, feedback or bug reports.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InfoPage title="Contact ExamLabel" description="Questions, feedback and bug reports help us improve the tool.">
      <section className="seo-section">
        <h2>Support and feedback</h2>
        <p>For questions about the website or to report a problem, contact the ExamLabel project through its GitHub issue tracker.</p>
        <p><a href="https://github.com/praveshgill143/ExamLabel/issues" target="_blank" rel="noreferrer">Visit the ExamLabel support and issue tracker</a></p>
      </section>
      <section className="seo-section">
        <h2>What to include in a report</h2>
        <p>Please describe what you were trying to do, what happened, and which browser and device you were using. Do not attach spreadsheets containing personal, student or confidential information. If a sample is needed, use fictional data.</p>
      </section>
      <section className="seo-section">
        <h2>Email contact</h2>
        <p>A direct support email address has not yet been published. Until one is available, please use the issue tracker linked above.</p>
      </section>
    </InfoPage>
  );
}
