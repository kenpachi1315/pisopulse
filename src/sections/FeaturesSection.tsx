import { ArrowRight } from "lucide-react";
import { features } from "../data/siteConfig";
import { FeatureCard } from "../components/FeatureCard";

export function FeaturesSection() {
  return (
    <section aria-labelledby="features-title" className="features-section section-pad" id="features">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div><p className="eyebrow">One place to manage the shop</p><h2 id="features-title">A calmer way to run <span>daily operations.</span></h2></div>
          <p>PisoPulse brings the server, timers, and coin-operated access into one product concept. Build-specific features are labeled so you can confirm them before relying on them.</p>
        </div>
        <div className="feature-grid grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{features.map((feature) => <FeatureCard feature={feature} key={feature.title} />)}</div>
        <div className="feature-foot"><span>Availability and behavior vary by release. Review official release notes before setup.</span><a href="#downloads">See release information <ArrowRight size={15} /></a></div>
      </div>
    </section>
  );
}
