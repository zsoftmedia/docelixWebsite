import Link from "next/link";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/site";

/** docelix.at (with or without www) or a root-relative path: the site's own pages. */
const ownSite = new RegExp(`^(?:${siteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}|https://(?:www\\.)?docelix\\.at)(?=/|$)`);

/**
 * Links to the site's own pages stay in the tab as client-side navigation (and keep the referrer for analytics);
 * links to other sites open in a new tab without passing the opener.
 */
function markdownLink(key: string, label: string, href: string): ReactNode {
  const internal = href.startsWith("/") ? href : ownSite.test(href) ? href.replace(ownSite, "") || "/" : null;
  if (internal) return <Link key={key} href={internal}>{label}</Link>;
  return <a key={key} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const token = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|\/(?!\/))[^)\s]+\))/g;
  const result: ReactNode[] = [];
  let cursor = 0;
  let index = 0;
  let match: RegExpExecArray | null;
  while ((match = token.exec(text)) !== null) {
    const start = match.index ?? 0;
    if (start > cursor) result.push(text.slice(cursor, start));
    const value = match[0];
    if (value.startsWith("**")) result.push(<strong key={`${keyPrefix}-${index++}`}>{value.slice(2, -2)}</strong>);
    else if (value.startsWith("*")) result.push(<em key={`${keyPrefix}-${index++}`}>{value.slice(1, -1)}</em>);
    else if (value.startsWith("`")) result.push(<code key={`${keyPrefix}-${index++}`}>{value.slice(1, -1)}</code>);
    else {
      const link = value.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/(?!\/))[^)\s]+)\)$/);
      result.push(link ? markdownLink(`${keyPrefix}-${index++}`, link[1], link[2]) : value);
    }
    cursor = start + value.length;
  }
  if (cursor < text.length) result.push(text.slice(cursor));
  return result;
}

export function renderMarkdown(source: string): ReactNode {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let key = 0;
  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(<p key={key++}>{paragraph.map((line, i) => <span key={i}>{i > 0 && <br/>}{inline(line, `p-${key}-${i}`)}</span>)}</p>);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (!list.length || !listType) return;
    const items = list.map((item, i) => <li key={i}>{inline(item, `l-${key}-${i}`)}</li>);
    blocks.push(listType === "ol" ? <ol key={key++}>{items}</ol> : <ul key={key++}>{items}</ul>);
    list = [];
    listType = null;
  };

  lines.forEach((line) => {
    if (!line.trim()) { flushParagraph(); flushList(); return; }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph(); flushList();
      const level = heading[1].length;
      const text = inline(heading[2], `h-${key}`);
      if (level === 1) blocks.push(<h2 key={key++}>{text}</h2>);
      else if (level === 2) blocks.push(<h3 key={key++}>{text}</h3>);
      else blocks.push(<h4 key={key++}>{text}</h4>);
      return;
    }
    if (line.startsWith("> ")) { flushParagraph(); flushList(); blocks.push(<blockquote key={key++}>{inline(line.slice(2), `q-${key}`)}</blockquote>); return; }
    const unordered = line.match(/^\s*[-*]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+\.\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const nextType = unordered ? "ul" : "ol";
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      list.push((unordered || ordered)![1]);
      return;
    }
    flushList();
    paragraph.push(line);
  });
  flushParagraph(); flushList();
  return blocks;
}
