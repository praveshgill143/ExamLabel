import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "About ExamLabel",
  description: "Learn about ExamLabel, an online tool for creating printable labels from Excel and CSV spreadsheets.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPage title="About ExamLabel" description="A straightforward way to turn spreadsheet records into consistent, printable labels.">
      <section className="seo-section">
        <h2>What is ExamLabel?</h2>
        <p>ExamLabel is an online label-generation tool that helps schools, colleges, examination centres, offices, businesses, event organizers and individuals prepare labels in batches.</p>
        <p>Instead of copying records one by one into a document, you can select an Excel workbook or CSV file, review the records, preview the A4 layout and generate a PDF for printing.</p>
      </section>
      <section className="seo-section">
        <h2>How it works</h2>
        <ol>
          <li>Select an Excel (.xlsx or .xls) or CSV file.</li>
          <li>ExamLabel reads the first worksheet and uses its non-empty column headings as label fields.</li>
          <li>Review the records and A4 preview, and adjust the available layout and text settings.</li>
          <li>Download the PDF and print it at A4 Actual Size or 100% scale.</li>
        </ol>
      </section>
      <section className="seo-section">
        <h2>Who can use it?</h2>
        <p>ExamLabel can be used for examination paperwork, student records, office batches, event materials, inventory labels and other situations where a list of records needs to become printable labels.</p>
      </section>
      <section className="seo-section">
        <h2>Our approach</h2>
        <p>We aim to keep the workflow practical and easy to understand. The current tool is designed to process spreadsheet files in your browser without requiring an account.</p>
      </section>
    </InfoPage>
  );
}
