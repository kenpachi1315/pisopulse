import { Activity, ChartNoAxesColumnIncreasing, Coins, Download, LockKeyhole, RefreshCw, Settings2, type LucideIcon } from "lucide-react";
import type { features } from "../data/siteConfig";

const featureIcons: Record<(typeof features)[number]["icon"], LucideIcon> = {
  coins: Coins,
  activity: Activity,
  lock: LockKeyhole,
  refresh: RefreshCw,
  settings: Settings2,
  chart: ChartNoAxesColumnIncreasing,
  download: Download,
};

export function FeatureCard({ feature }: { feature: (typeof features)[number] }) {
  const Icon = featureIcons[feature.icon];
  const core = feature.status === "Client UI shown";
  return (
    <article className="feature-card">
      <div className="feature-topline">
        <span className="feature-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
        <span className={`status-badge${core ? " status-core" : ""}`}>{feature.status}</span>
      </div>
      <h3>{feature.title}</h3>
      <p>{feature.detail}</p>
    </article>
  );
}
