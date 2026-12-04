import { useState } from "react";
import DOMPurify from "dompurify";
import { marked } from "marked";
import { BookOpen, ChevronRight } from "lucide-react";
import { documentationTopics } from "../data/siteConfig";

const markdownFiles = import.meta.glob("../../docs/*.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const markdownByName = Object.fromEntries(Object.entries(markdownFiles).map(([path, content]) => [path.split("/").at(-1), content]));

export function DocumentationSection() {
  const [activeId, setActiveId] = useState<(typeof documentationTopics)[number]["id"]>(documentationTopics[0].id);
  const activeTopic = documentationTopics.find((topic) => topic.id === activeId) ?? documentationTopics[0];
  const markdown = markdownByName[activeTopic.file] ?? "# Guide coming soon\n\nThis topic will be published after it is checked against a released PisoPulse build.";
  const renderedHtml = DOMPurify.sanitize(marked.parse(markdown, { async: false }) as string, { USE_PROFILES: { html: true } });

  return (
    <section aria-labelledby="documentation-title" className="docs-section section-pad" id="documentation">
      <div className="container">
        <div className="section-heading section-heading-split">
          <div><p className="eyebrow">Practical help for shop owners</p><h2 id="documentation-title">Documentation that’s <span>easy to follow.</span></h2></div>
          <p>Guides are organized below and maintained as Markdown. Procedures stay marked as coming soon until they’re verified against a released build.</p>
        </div>
        <div className="docs-layout">
          <aside aria-label="Documentation topics" className="docs-sidebar">
            {Array.from(new Set(documentationTopics.map((topic) => topic.group))).map((group) => (
              <div className="docs-group" key={group}>
                <h3>{group}</h3>
                {documentationTopics.filter((topic) => topic.group === group).map((topic) => (
                  <button aria-current={activeId === topic.id ? "page" : undefined} className={activeId === topic.id ? "is-active" : ""} key={topic.id} onClick={() => setActiveId(topic.id)} type="button">
                    <span>{topic.title}</span><ChevronRight size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
            ))}
          </aside>
          <article aria-live="polite" className="docs-article">
            <div className="docs-article-title"><BookOpen size={18} aria-hidden="true" /><span>GUIDE</span><span className="status-badge">Coming soon</span></div>
            <div className="markdown-content" dangerouslySetInnerHTML={{ __html: renderedHtml }} />
            <p className="docs-review-note">Setup steps, hardware compatibility, and troubleshooting will be added after review against the current PisoPulse release.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
