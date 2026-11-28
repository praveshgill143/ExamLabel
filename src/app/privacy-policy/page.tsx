import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read how ExamLabel handles spreadsheet files, browser preferences and website analytics.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPage title="Privacy Policy" description="This policy explains how information is handled when you visit and use ExamLabel.">
      <p><strong>Last updated: 28 November 2026</strong></p>
      <section className="seo-section">
        <h2>1. Spreadsheet files and label data</h2>
        <p>The current ExamLabel application reads supported Excel and CSV files in your browser. It uses the file contents to prepare the on-screen record preview and generate a PDF in the browser. The normal label-generation workflow does not require you to upload spreadsheet contents to an ExamLabel application server.</p>
        <p>You are responsible for the files you choose and for ensuring that you have permission to use the information they contain. Avoid using public or shared devices for confidential records, and close the page when you have finished.</p>
      </section>
      <section className="seo-section">
        <h2>2. Browser storage</h2>
        <p>ExamLabel currently saves label text preferences, such as font size, text colour and bold setting, in your browser&apos;s local storage so those settings can be reused on that browser. This is stored on your device and is not an account profile.</p>
        <p>You can clear this preference by clearing site data for ExamLabel in your browser settings. Clearing site data may also remove other locally stored website information.</p>
      </section>
      <section className="seo-section">
        <h2>3. Website hosting and analytics</h2>
        <p>The website is hosted using Cloudflare Pages. The application also includes Vercel Analytics to help understand website usage. Hosting and analytics providers may process technical information such as requests, browser or device details and page usage in accordance with their own policies.</p>
      </section>
      <section className="seo-section">
        <h2>4. Cookies and advertising</h2>
        <p>ExamLabel does not currently display third-party advertising through Google AdSense. If advertising is introduced, advertising providers such as Google may use cookies or similar technologies to deliver, measure and personalise advertisements, subject to applicable settings and consent requirements. This policy should be updated when advertising is enabled.</p>
      </section>
      <section className="seo-section">
        <h2>5. Links to other websites</h2>
        <p>ExamLabel may link to external websites. We do not control those websites and their privacy practices are governed by their own policies.</p>
      </section>
      <section className="seo-section">
        <h2>6. Children&apos;s and student information</h2>
        <p>ExamLabel is a general-purpose productivity tool and is not designed to collect student information through an account or online submission form. Users, including schools and administrators, should only process information they are authorised to use and should take appropriate care with children&apos;s and students&apos; personal information.</p>
      </section>
      <section className="seo-section">
        <h2>7. Changes and contact</h2>
        <p>This policy may be updated as the website changes. For questions or privacy-related feedback, use the <a href="https://github.com/praveshgill143/ExamLabel/issues" target="_blank" rel="noreferrer">ExamLabel issue tracker</a>. Do not post personal or confidential information in a public issue.</p>
      </section>
    </InfoPage>
  );
}
