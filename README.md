# aiBXO Blog

Public Next.js site for blog.aibxo.com. Run npm ci, npm run lint, and npm run build from this folder. The site reads published articles from the aiBXO Render API. Set BLOG_API_URL server-side to use a different publishing API in development.

The existing aiBXO admin dashboard manages drafts, covers, and publication. MongoDB and Cloudinary credentials belong in the Render API environment. Keep local values in the ignored .env file and exclude them from Vercel uploads.

See design.md for the editorial layout.
The homepage starts with Latest posts and has no introductory title block.
Article pages generate heading anchors and an in-page outline from published H2/H3 content. Images are bounded to keep text accessible while reading.
Article detail fetches are uncached so an archived post stops rendering immediately.
Original full-color cover illustrations for the Skydive articles are stored as optimized WebP files in `public/images/`.

The blog mirrors the main aiBXO footer in app/SiteFooter.js and its CSS module. Home, Research and Products go to www.aibxo.com. The disclaimer remains at /disclaimer. Editorial feedback uses the public repository issue tracker.

Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to the same GA4 `G-...` ID used by the
marketing site in the Vercel Production environment and redeploy to enable
Analytics on every blog page. The blog exposes `/robots.txt` and a dynamic
`/sitemap.xml` for published posts and information pages; submit the sitemap
in the verified `aibxo.com` Search Console domain property. Analytics and
Search Console do not guarantee indexing or AdSense approval.

## Public information pages

Keep /about, /contact, /privacy, /cookies, /terms, /disclaimer and /dmca accessible through the local footer and sitemap. Update the notices when analytics, advertising or publisher details change. The shared privacy, cookie, terms and copyright pages use www.aibxo.com canonical URLs.
Show these links directly in the footer. Keep the personal LinkedIn link on About only.
