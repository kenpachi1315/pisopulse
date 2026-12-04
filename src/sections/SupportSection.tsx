import { BookOpen, ExternalLink, Mail, MessageCircle, MessagesSquare } from "lucide-react";
import { productConfig } from "../data/siteConfig";

export function SupportSection() {
  const channels = [
    { title: "Email", value: productConfig.contact.email, href: productConfig.contact.email ? `mailto:${productConfig.contact.email}` : "", icon: Mail },
    { title: "Facebook Page", value: productConfig.contact.facebook, href: productConfig.contact.facebook, icon: MessageCircle },
    { title: "Messenger", value: productConfig.contact.messenger, href: productConfig.contact.messenger, icon: MessagesSquare },
    { title: "GitHub Issues", value: productConfig.contact.githubIssues, href: productConfig.contact.githubIssues, icon: ExternalLink },
  ];

  return (
    <section aria-labelledby="support-title" className="support-section section-pad" id="support">
      <div className="container">
        <div className="support-panel">
          <div className="support-copy"><p className="eyebrow">Here when you need a hand</p><h2 id="support-title">Support that starts with <span>the right guide.</span></h2><p>Review setup notes and troubleshooting topics first. Official contact channels will be listed here when confirmed.</p><a className="button button-primary" href="#documentation"><BookOpen size={16} /> Read the guides</a></div>
          <div className="support-channels">
            <h3>Contact channels</h3>
            {channels.filter((channel) => channel.value).length ? channels.filter((channel) => channel.value).map(({ title, href, icon: Icon }) => (
              <a className="support-channel" href={href} key={title} rel={href.startsWith("http") ? "noreferrer" : undefined} target={href.startsWith("http") ? "_blank" : undefined}><span><Icon size={17} /></span><span>{title}</span><ExternalLink size={14} className="channel-external" /></a>
            )) : <p className="support-unconfigured">No email, social account, or issue tracker is configured yet.</p>}
            <p className="no-form-note">This static site does not collect support requests or send messages.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
