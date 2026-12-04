import { Coins, Monitor, Play, Server } from "lucide-react";
import { setupSteps } from "../data/siteConfig";

const icons = { server: Server, computers: Monitor, coins: Coins, play: Play };

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="how-section section-pad" id="how-it-works">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div><p className="eyebrow">From server to shop floor</p><h2 id="how-title">A simple setup, <span>one step at a time.</span></h2></div>
          <p>The product flow begins with a Windows server and registered clients. Hardware requirements and detailed setup procedures will be published after they’re confirmed.</p>
        </div>
        <div className="steps-flow">
          {setupSteps.map((step, index) => {
            const Icon = icons[step.icon];
            return (
              <article className="step-card" key={step.title}>
                <div className="step-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /><span>{String(index + 1).padStart(2, "0")}</span></div>
                {index < setupSteps.length - 1 ? <span aria-hidden="true" className="step-connector" /> : null}
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
        <p className="setup-note">Always use the hardware compatibility and installation guide for the PisoPulse version you download.</p>
      </div>
    </section>
  );
}
