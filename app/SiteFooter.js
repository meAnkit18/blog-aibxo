import Link from "next/link";
import AibxoMark from "./AibxoMark";
import styles from "./SiteFooter.module.css";

const groups = [
  { title: "Research", links: [{ label: "Our research", href: "https://www.aibxo.com/research" }, { label: "Research notes", href: "/?tag=research" }] },
  { title: "Products", links: [{ label: "Our products", href: "https://www.aibxo.com/products" }] },
  { title: "Blog", links: [{ label: "Latest articles", href: "/" }] },
  { title: "Company", links: [{ label: "About aiBXO", href: "/about" }, { label: "Contact us", href: "/contact" }] },
  {
    title: "Policies",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Cookie policy", href: "/cookies" },
      { label: "Terms of use", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Copyright and DMCA", href: "/dmca" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <Link href="https://www.aibxo.com/" className={styles.brand} aria-label="aiBXO home">
            <AibxoMark size={48} />
            <span>aiBXO</span>
          </Link>
          <div className={styles.identityBottom}>
            <p>© 2026 aiBXO</p>
            <nav className={styles.socials} aria-label="Social media">
              <Link href="https://www.youtube.com/@ai_bxo">YouTube ↗</Link>
              <Link href="https://www.linkedin.com/company/aibxo">LinkedIn ↗</Link>
            </nav>
          </div>
        </div>
        <nav className={styles.groups} aria-label="Footer navigation">
          {groups.map(({ title, links }) => (
            <details key={title}>
              <summary>{title}<span aria-hidden="true">⌄</span></summary>
              <ul>
                {links.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}
              </ul>
            </details>
          ))}
        </nav>
        <div className={styles.mission}>
          <h2>Our mission</h2>
          <p>We explore what AI can do, test where it breaks, and build dependable tools that make everyday work easier.</p>
          <Link href="/contact">Contact us ↗</Link>
        </div>
      </div>
    </footer>
  );
}
