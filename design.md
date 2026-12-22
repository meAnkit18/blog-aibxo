# aiBXO Blog

Use the aiBXO marketing site's monochrome interface palette, logo, serif headlines, and generous spacing. Article cover illustrations may use full color. Keep the header compact and link readers back to the aiBXO lab.

## Homepage

- Start directly with Latest posts; omit the introductory blog title and tagline block.
- Lead with one featured story and a chronological list of recent posts beside it. Stack the feature above the list on narrow screens.
- Follow with topic navigation and a paginated archive. Keep cards readable without cover art.
- Show dates and topics alongside headlines. Show summaries where they help readers pick an article.

## Articles

Use a focused reading column, with room for code samples and repo screenshots. Show author, publication date, and links to the source repository. Include related articles and clear links back to the archive.
Generate section links from article H2 and H3 headings. Show them in a sticky left outline on wide screens and a collapsible outline above the article on narrow screens. Keep cover images at most 440px or 48vh tall, and inline images at most 500px or 65vh tall; preserve inline image proportions.

## Publishing

Publish through the existing aiBXO dashboard. The public Next.js app reads published posts from the Render API. Blog-specific MongoDB and Cloudinary credentials belong on the API server during deployment. Local credentials are in the ignored .env file and must stay out of the public frontend.

The newest story leads. The next four posts fill two side columns on wide screens, with the lead first on smaller screens. The layout adapts to one or two published posts.
