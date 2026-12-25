import type { ArticleArtworkTone } from "@/lib/articles";

type ArticleArtworkProps = { tone: ArticleArtworkTone; index: string; compact?: boolean };

export function ArticleArtwork({ tone, index, compact = false }: ArticleArtworkProps) {
  return (
    <div className={"article-art article-art-" + tone + (compact ? " article-art-compact" : "")} aria-hidden="true">
      <span className="article-art-index">{index}</span>
      <svg className="article-art-drawing" viewBox="0 0 520 320" fill="none">
        <path className="article-art-frame" d="M92 232V92L260 28L428 92V232" />
        <path className="article-art-structure" d="M130 232V116L260 68L390 116V232M130 160H390M130 205H390" />
        <path className="article-art-detail" d="M168 232V181H224V232M296 232V181H352V232" />
        <circle className="article-art-orbit" cx="260" cy="151" r="94" />
        <circle className="article-art-node" cx="260" cy="57" r="8" />
        <circle className="article-art-node" cx="354" cy="151" r="8" />
        <circle className="article-art-node" cx="166" cy="151" r="8" />
        <path className="article-art-flow" d="M260 86V122M260 180V214M195 151H230M290 151H325" />
        <path className="article-art-ground" d="M62 258H458" />
      </svg>
      <span className="article-art-caption">BUILDING SYSTEMS / FIELD GUIDE</span>
    </div>
  );
}
