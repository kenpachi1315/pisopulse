import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./components/HeroSection";
import { CoinslotDemo } from "./components/CoinslotDemo";
import { ScreenshotGallery } from "./components/ScreenshotGallery";
import { SiteFooter } from "./components/SiteFooter";
import { DownloadsSection } from "./sections/DownloadsSection";
import { FAQSection } from "./sections/FAQSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { HowItWorks } from "./sections/HowItWorks";
import { PricingSection } from "./sections/PricingSection";
import { DocumentationSection } from "./sections/DocumentationSection";
import { SupportSection } from "./sections/SupportSection";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main className="min-h-screen" id="main-content">
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <CoinslotDemo />
        <ScreenshotGallery />
        <PricingSection />
        <DownloadsSection />
        <DocumentationSection />
        <FAQSection />
        <SupportSection />
      </main>
      <SiteFooter />
    </>
  );
}
