import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";

const email = "aibxo.support@gmail.com";
function Mail({ subject }) {
  return <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>{email}</a>;
}

const pages = {
  about: {
    title: "About aiBXO Blog",
    description: "Meet the publisher of aiBXO Blog and learn how we test examples and handle corrections.",
    body: (
      <>
        <p>We publish practical guides for video editors and developers. Our <Link href="/posts/ffmpeg-trim-video-accurately">frame-accurate trimming guide</Link>, for example, shows how to check an edit by counting the frames in the result.</p><h2>How we work</h2><p>We use AI assistance in drafting and testing tutorials. We describe the setup behind measured results so readers can repeat the test and spot differences. For corrections, send the article link and the version of the tool you used.</p>
        <h2>Who publishes this site</h2>
        <p>Ankit Kumar, founder and CEO of aiBXO, publishes this site from India. The aiBXO team works on applied AI, with a focus on tools for editing video and automating repetitive work.</p>
        <p><a href="https://www.linkedin.com/in/meankit18/">Connect with Ankit Kumar on LinkedIn ↗</a></p>
        <h2>How to reach us</h2>
        <p>Have a result we should check or a question about our work? <Link href="/contact">Contact us</Link> with a link and a short description.</p>
      </>
    ),
  },
  contact: {
    title: "Contact us",
    description: "Contact Ankit Kumar and the aiBXO team in India for support, corrections, privacy questions and copyright reports.",
    body: (
      <>
        <p>Email <Mail subject="aiBXO Blog inquiry" /> to reach Ankit Kumar, founder and CEO of aiBXO, and the team in India.</p>
        <h2>Corrections and suggestions</h2><p>Include the article URL, the passage or command you tried and any relevant version numbers. For public feedback you can also <a href="https://github.com/meAnkit18/blog-aibxo/issues/new">open a GitHub issue</a>. Keep personal details out of public reports.</p>
        <h2>Private inquiries</h2>
        <p>For a <Link href="/privacy">privacy request</Link>, tell us which site you visited and what you would like us to review. For a <Link href="/dmca">copyright report</Link>, include the location of the original work and the material in question.</p>
        <p>Please leave out passwords, API keys, identity documents and private footage.</p>
      </>
    ),
  },
  privacy: {
    title: "Privacy policy",
    description: "How aiBXO handles web requests, visitor analytics, support email and advertising data on its public sites.",
    body: (
      <>
        <p>This policy covers www.aibxo.com and blog.aibxo.com, published by Ankit Kumar of aiBXO in India. You can read both sites without signing in. Separate product and administrator accounts fall outside this notice.</p>
        <h2>What happens when you visit</h2>
        <p>Hosting and delivery providers, including Vercel, receive your IP address, requested URL, time of access and browser information to deliver pages, diagnose errors and protect the sites. Loading an article image may also send a request to Cloudinary. The blog records article view counts.</p>
        <p>We use Google Analytics to understand which pages people visit and how they find them. Google may process browser and device details, referral information, approximate location and cookie identifiers. See our <Link href="/cookies">cookie policy and browser controls</Link>.</p>
        <h2>Advertising and third parties</h2>
        <p>If we display ads, Google and other advertising vendors may read or place cookies and use web beacons, IP addresses or device identifiers to deliver and measure ads and detect fraud. Where permitted, Google and its partners may personalize ads using visits to these and other websites.</p>
        <p><a href="https://policies.google.com/technologies/partner-sites">How Google uses information from partner sites</a> explains this processing. You can control personalized Google ads in <a href="https://myadcenter.google.com/">My Ad Center</a> and review participating vendors at <a href="https://optout.aboutads.info/">AdChoices</a>.</p>
        <h2>Messages and requests</h2>
        <p>When you email us, we receive your address and the information you include. We use Gmail to handle correspondence and follow up on requests. GitHub issues are public. Keep personal details out of them.</p>
        <p>To ask about access, correction or deletion, email <Mail subject="Privacy request" />. Include enough context to locate the information, such as the subject and date of an earlier message.</p>
      </>
    ),
  },
  cookies: {
    title: "Cookie policy",
    description: "Learn how analytics and advertising cookies work on aiBXO and how to manage them in your browser.",
    body: (
      <>
        <p>Cookies are small records a website saves in your browser. A cookie can help a service recognize a return visit. This notice covers the public aiBXO website and blog.</p>
        <h2>Analytics</h2>
        <p>Google Analytics may set cookies such as <code>_ga</code> to distinguish browsers and <code>_ga_*</code> to maintain session information. We use the resulting reports to understand visits and readership.</p>
        <h2>Advertising</h2>
        <p>On pages that show ads, advertising partners including Google may use cookies to limit repeated ads, measure performance and, where allowed, tailor ads based on previous visits. Turning off personalization can still leave contextual ads visible.</p>
        <h2>Manage your choices</h2>
        <ul>
          <li>In your browser’s privacy settings, search site data for aibxo.com to remove saved cookies. Block future cookies separately on each browser and device.</li>
          <li>For supported desktop browsers, Google offers an <a href="https://tools.google.com/dlpage/gaoptout">Analytics opt-out extension</a>.</li>
          <li>Review Google ad personalization in <a href="https://myadcenter.google.com/">My Ad Center</a>.</li>
        </ul>
        <p>Deleting cookies can clear saved preferences. For information about other data we process, read the <Link href="/privacy">privacy policy</Link>.</p>
      </>
    ),
  },
  disclaimer: {
    title: "Disclaimer",
    description: "How to interpret aiBXO research, tutorials, product descriptions and third-party references.",
    body: (
      <>
        <p>Our tutorials describe the software versions, files and settings used in each example. A different build, codec or input file can change the result. Check the current documentation for your setup.</p>
        <h2>Before using an example</h2>
        <p>Review commands, file paths and permissions before running them. Try edits on a copy of your media and keep your original files. Check AI-generated output for factual errors and rights issues before publishing it.</p>
        <h2>External resources</h2>
        <p>Linked tools, repositories and services have their own terms, licenses and privacy practices. A reference alone does not imply a partnership. <Link href="/contact">Tell us about an error</Link> if an example is outdated or a link has changed.</p>
      </>
    ),
  },
  dmca: {
    title: "Copyright and DMCA",
    description: "How rights holders and authorized representatives can report a copyright concern to aiBXO privately.",
    body: (
      <>
        <p>If you own a work or represent its owner and believe material on either aiBXO site infringes your copyright, send a private report to <Mail subject="Copyright report" />.</p>
        <h2>What to include</h2>
        <ol>
          <li>Identify the copyrighted work. Link to the original or describe how we can identify it.</li>
          <li>Give the exact aiBXO page URL and identify the passage, image or video segment in question.</li>
          <li>Provide your name, mailing address, telephone number and email so we can reach you.</li>
          <li>State that you have a good faith belief that the owner, its agent or the law has not authorized the use you describe.</li>
          <li>Confirm that the report is accurate and, under penalty of perjury, that you are authorized to act for the owner of the exclusive right involved.</li>
          <li>Include your physical or electronic signature.</li>
        </ol>
        <h2>How reports are handled</h2>
        <p>We review the identified material and may ask for more details. If you believe we removed something by mistake, reply with the URL and information about your permission or license.</p>
        <p>aiBXO is based in India and has no registered U.S. DMCA agent. This email is a direct publisher contact. For information about the U.S. notice process, see the <a href="https://www.copyright.gov/512/">U.S. Copyright Office guide</a>.</p>
      </>
    ),
  },
  terms: {
    title: "Terms of use",
    description: "Guidelines for using aiBXO’s public pages, linking to articles and requesting permission to reuse material.",
    body: (
      <>
        <p>These terms cover the public aiBXO website and blog. Separate licenses or agreements may apply to software, datasets and other services linked from these pages.</p>
        <h2>Sharing and reuse</h2>
        <p>You may link to public pages. aiBXO and the respective rights holders retain rights in their original work. For reuse beyond what applicable law or an existing license allows, contact the rights holder. For aiBXO material, email <Mail subject="Reuse permission" /> with the URL and intended use.</p>
        <h2>Using the sites responsibly</h2>
        <p>Do not disrupt the sites, attempt to access private systems without permission or impersonate the publisher. When reporting an issue, share only material you have permission to send.</p>
        <p>Read our <Link href="/disclaimer">disclaimer</Link> before relying on technical examples and our <Link href="/privacy">privacy policy</Link> for details about visitor data.</p>
      </>
    ),
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((info) => ({ info }));
}

export const dynamicParams = false;

function getPage(info) {
  if (!Object.hasOwn(pages, info)) notFound();
  return pages[info];
}

export async function generateMetadata({ params }) {
  const { info } = await params;
  const { title, description } = getPage(info);
  return { title, description, alternates: { canonical: ["privacy", "cookies", "dmca", "terms"].includes(info) ? `https://www.aibxo.com/${info}` : `/${info}` } };
}

export default async function InfoPage({ params }) {
  const { info } = await params;
  const page = getPage(info);
  return (
    <main className={styles.page}>
      <p className={styles.label}>aiBXO Blog</p>
      <h1>{page.title}</h1>
      {page.body}
      <nav aria-label="Related pages">
        {Object.entries(pages).filter(([slug]) => slug !== info).map(([slug, item]) => (
          <Link key={slug} href={`/${slug}`}>{item.title}</Link>
        ))}
      </nav>
    </main>
  );
}
