import { useEffect, useRef, useState } from "react";
import { Image, X } from "lucide-react";
import { screenshotTopics } from "../data/siteConfig";

export function ScreenshotGallery() {
  const [activeShot, setActiveShot] = useState<string | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeShot) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButton.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveShot(null);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [activeShot]);

  return (
    <section aria-labelledby="screenshots-title" className="screenshots-section section-pad" id="screenshots">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div><p className="eyebrow">A look inside PisoPulse</p><h2 id="screenshots-title">Product screenshots, <span>coming soon.</span></h2></div>
          <p>These clearly marked placeholders will be replaced with real captures from a released build. No mock screens are presented as actual product screenshots.</p>
        </div>
        <div className="gallery-grid">
          {screenshotTopics.map((title) => (
            <button aria-haspopup="dialog" className="gallery-card" key={title} onClick={() => setActiveShot(title)} type="button">
              <span className="gallery-image-placeholder"><span className="placeholder-window"><span /><span /><span /></span><Image size={25} aria-hidden="true" /><span className="placeholder-caption">ACTUAL SCREENSHOT PENDING</span></span>
              <span className="gallery-card-title">{title}</span>
            </button>
          ))}
        </div>
      </div>
      {activeShot && (
        <div className="modal-backdrop gallery-backdrop" onClick={(event) => event.target === event.currentTarget && setActiveShot(null)}>
          <div aria-labelledby="gallery-dialog-title" aria-modal="true" className="gallery-dialog" role="dialog" tabIndex={-1}>
            <button aria-label="Close screenshot preview" className="icon-button modal-close" onClick={() => setActiveShot(null)} ref={closeButton} type="button"><X size={19} /></button>
            <div className="gallery-large-placeholder"><Image size={34} aria-hidden="true" /><strong>Actual product screenshot pending</strong><span>This placeholder will be updated with a capture from the verified PisoPulse build.</span></div>
            <h3 id="gallery-dialog-title">{activeShot}</h3>
          </div>
        </div>
      )}
    </section>
  );
}
