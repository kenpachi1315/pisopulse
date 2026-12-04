import { ArrowDown, ArrowRight, Cable, Coins, Monitor, Server } from "lucide-react";
import { productConfig } from "../data/siteConfig";

function SystemIllustration() {
  return (
    <div aria-label="Concept illustration of a central server coordinating shop workstations and a shared coinslot" className="system-illustration" role="img">
      <div className="illustration-topline"><span><i /> PISOPULSE SYSTEM</span><span>CONCEPT VIEW</span></div>
      <div className="illustration-center"><div className="central-node"><span className="central-icon"><Server size={24} /></span><strong>Central server</strong><span>Shop management</span></div></div>
      <div className="illustration-wires" aria-hidden="true"><i /><i /><i /><span /><span /><span /></div>
      <div className="illustration-nodes">
        <div className="illustration-node"><span><Monitor size={20} /></span><strong>PC 01</strong><small>Workstation</small></div>
        <div className="illustration-node coinslot-node"><span><Coins size={20} /></span><strong>Coinslot</strong><small>Shared access</small></div>
        <div className="illustration-node"><span><Monitor size={20} /></span><strong>PC 02</strong><small>Workstation</small></div>
      </div>
      <div className="illustration-caption"><Cable size={14} /><span>Illustrative system diagram · Not a product screenshot</span></div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="hero-section relative" id="home">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> BUILT FOR PISONET SHOPS</p>
          <h1>Run Your PisoNet Smarter with <span>PisoPulse.</span></h1>
          <p className="hero-description">{productConfig.description}</p>
          <p className="hero-tagline">{productConfig.tagline}</p>
          <div className="hero-actions flex flex-wrap gap-3"><a className="button button-primary inline-flex items-center gap-2" href="#downloads">Download PisoPulse <ArrowRight size={16} /></a><a className="button button-secondary inline-flex items-center gap-2" href="#features">Explore features <ArrowDown size={16} /></a></div>
          <div className="hero-assurance"><span><span className="assurance-dot" /> Windows Server & Client</span><span><span className="assurance-dot" /> GitHub release downloads</span></div>
        </div>
        <SystemIllustration />
      </div>
    </section>
  );
}
