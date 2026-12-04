import { ArrowUp, ExternalLink } from "lucide-react";
import { Brand } from "./SiteHeader";
import { productConfig } from "../data/siteConfig";

const footerGroups = [
  { title: "Product", links: [["Features", "#features"], ["How It Works", "#how-it-works"], ["Coinslot demo", "#demo"], ["Pricing", "#pricing"]] },
  { title: "Resources", links: [["Downloads", "#downloads"], ["Documentation", "#documentation"], ["FAQ", "#faq"], ["Support", "#support"]] },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-block"><Brand footer /><p>{productConfig.tagline}</p></div>
          {footerGroups.map((group) => <div className="footer-links" key={group.title}><h2>{group.title}</h2>{group.links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div>)}
          {productConfig.githubRepository ? <div className="footer-links"><h2>Community</h2><a href={`https://github.com/${productConfig.githubRepository}`} rel="noreferrer" target="_blank">GitHub <ExternalLink size={13} /></a></div> : null}
        </div>

        <div className="legal-notes">
          <article id="privacy"><h2>Privacy notice</h2><p>This static website has no account, contact form, or database. If release information is enabled, your browser requests public release metadata from GitHub. Add a reviewed privacy notice before introducing analytics or data collection.</p></article>
          <article id="terms"><h2>Terms of use</h2><p>This site provides product information and a browser-only simulation. Product license terms and any warranty conditions will be supplied separately by the owner; none are created by this page.</p></article>
        </div>

        <div className="footer-bottom"><span>© {year} PisoPulse</span><span>Smarter PisoNet Management. Simplified.</span><a href="#home">Back to top <ArrowUp size={14} /></a></div>
      </div>
    </footer>
  );
}
