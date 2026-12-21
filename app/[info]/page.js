import Link from "next/link";
import { notFound } from "next/navigation";

const pages = {
  about: {
    title: "About aiBXO Blog",
    description: "Who publishes aiBXO Blog and what readers can expect.",
    body: (
      <>
        <p>aiBXO Blog is the publication of <a href="https://www.aibxo.com">aiBXO</a>, an applied AI research studio. We cover open-source AI, developer tools, and what we learn building our own products.</p>
        <p>Our articles explain what we tried, what we observed, and where the results have limits. If you spot an error or have a reproducible result to share, <Link href="/contact">contact the editorial team</Link>.</p>
      </>
    ),
  },
  contact: {
    title: "Contact aiBXO Blog",
    description: "Send the aiBXO editorial team a correction, a topic suggestion, or a site issue.",
    body: (
      <>
        <p>For article corrections, technical questions about the site, and topic suggestions, <a href="https://github.com/meAnkit18/blog-aibxo/issues/new">open an issue in the aiBXO Blog GitHub repository</a>.</p>
        <p>Include the article URL and the detail you want us to investigate. GitHub issues are public, so leave out credentials and private information.</p>
      </>
    ),
  },
  disclaimer: {
    title: "Disclaimer",
    description: "How to interpret aiBXO Blog tutorials, tests, and references to third-party projects.",
    body: (
      <>
        <p>aiBXO Blog publishes technical tutorials, observations, and opinions for informational purposes. Results reflect the versions, environments, and conditions described in each article. Check current documentation before applying a procedure in production.</p>
        <p>Links to third-party projects are references. Each project has its own license and terms. For corrections, visit our <Link href="/contact">contact page</Link>.</p>
      </>
    ),
  },
  privacy: {
    title: "Privacy on aiBXO Blog",
    description: "How the public aiBXO Blog handles visits and editorial feedback.",
    body: (
      <>
        <p>You can read this blog without creating an account. Hosting and network providers process request data to deliver and operate the site. The blog records aggregate article view counts through its publishing API.</p>
        <p>If you follow a link to GitHub to send feedback, GitHub handles your use of that service and issues you submit are public. This notice covers the public blog. The aiBXO product and admin dashboard have separate sign-in flows.</p>
        <p>For questions about this notice, see our <Link href="/contact">contact page</Link>.</p>
      </>
    ),
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((info) => ({ info }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { info } = await params;
  const page = Object.hasOwn(pages, info) ? pages[info] : null;
  if (!page) notFound();
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${info}` },
  };
}

export default async function InfoPage({ params }) {
  const { info } = await params;
  const page = Object.hasOwn(pages, info) ? pages[info] : null;
  if (!page) notFound();
  return (
    <main className="container newsroom news-info">
      <h1>{page.title}</h1>
      {page.body}
    </main>
  );
}
