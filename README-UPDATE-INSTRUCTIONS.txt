EXAMLABEL POLICY PAGES - INSTALLATION

This ZIP contains six source files. Copy the folder structure into your existing ExamLabel project folder, merging with the existing src folder.

1. Copy:
   src/components/InfoPage.tsx
   src/components/SiteFooter.tsx
   src/app/about/page.tsx
   src/app/contact/page.tsx
   src/app/privacy-policy/page.tsx
   src/app/terms/page.tsx

2. Edit src/app/layout.tsx:
   Add this import:
     import { SiteFooter } from "@/components/SiteFooter";

   Change the metadataBase fallback from:
     new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000")
   to:
     new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://examlabel.pages.dev")

   In RootLayout JSX, render the footer immediately after {children}:
     <body>{children}<SiteFooter /><Analytics /></body>

3. Edit src/app/page.tsx:
   In websiteSchema, change the fallback URL from:
     process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
   to:
     process.env.NEXT_PUBLIC_SITE_URL ?? "https://examlabel.pages.dev"

4. Edit src/app/sitemap.ts:
   Add these four entries to the returned array (after the existing SEO page entries):
     ...["about", "contact", "privacy-policy", "terms"].map((slug) => ({
       url: new URL("/" + slug, siteUrl).toString(),
       lastModified: now,
       changeFrequency: "yearly" as const,
       priority: 0.4,
     })),

5. Check that the footer appears on the homepage and all four new pages.
   The InfoPage component uses existing SEO page CSS classes, so no CSS change is required.

6. Test locally:
     npm run build

7. If the build succeeds, commit and push to GitHub (main branch).
   Cloudflare Pages should automatically deploy the new commit.

8. After deployment, check:
   https://examlabel.pages.dev/about
   https://examlabel.pages.dev/contact
   https://examlabel.pages.dev/privacy-policy
   https://examlabel.pages.dev/terms
   https://examlabel.pages.dev/sitemap.xml

IMPORTANT:
- The Contact page currently links to the project's GitHub issue tracker because no support email address was supplied.
- Review the privacy wording against the production deployment and any future analytics/advertising configuration.
- These pages do not guarantee Google AdSense approval.
