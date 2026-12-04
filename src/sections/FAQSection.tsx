import { ChevronDown } from "lucide-react";
import { faqItems } from "../data/siteConfig";

export function FAQSection() {
  return (
    <section aria-labelledby="faq-title" className="faq-section section-pad" id="faq">
      <div className="container faq-container">
        <div className="faq-intro"><p className="eyebrow">Good questions deserve clear answers</p><h2 id="faq-title">Frequently asked <span>questions.</span></h2><p>Answers below describe the product at a high level. Build-specific behavior is identified so you know what to confirm before setup.</p><a href="#documentation">Visit documentation <ChevronDown size={15} className="side-arrow" /></a></div>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>{item.question}<ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
