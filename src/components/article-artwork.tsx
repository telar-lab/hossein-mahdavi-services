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
        {tone === "maintenance" ? (
          <g className="article-art-flow">
            <circle className="article-art-orbit" cx="260" cy="151" r="63" />
            <path d="M260 72V105M260 197V230M181 151H214M306 151H339M204 95L227 118M293 184L316 207M316 95L293 118M227 184L204 207" />
            <circle className="article-art-node" cx="260" cy="151" r="25" />
            <circle cx="260" cy="151" r="8" fill="var(--art-accent)" />
          </g>
        ) : null}
        {tone === "cooling" ? (
          <g className="article-art-flow">
            <path d="M260 82V220M200 116L320 186M200 186L320 116M260 82L248 98M260 82L272 98M260 220L248 204M260 220L272 204M200 116L220 118M200 116L208 136M320 186L300 184M320 186L312 166M200 186L220 184M200 186L208 166M320 116L300 118M320 116L312 136" />
            <circle className="article-art-node" cx="260" cy="151" r="10" />
          </g>
        ) : null}
        {tone === "heating" ? (
          <g className="article-art-flow">
            <path d="M260 222C205 190 222 149 250 122C253 151 277 151 281 111C324 156 315 196 260 222Z" />
            <path d="M260 202C238 187 248 166 261 153C263 172 281 179 283 190C284 198 273 205 260 202Z" />
            <circle className="article-art-node" cx="260" cy="126" r="7" />
          </g>
        ) : null}
        {tone === "ventilation" ? (
          <g className="article-art-flow">
            <path d="M180 112C218 82 250 82 286 112C304 127 322 128 340 117M180 151H333M180 190C218 220 250 220 286 190C304 175 322 174 340 185" />
            <path d="M326 104L341 117L323 124M319 138L337 151L319 164M326 196L341 183L323 176" />
            <circle className="article-art-node" cx="180" cy="151" r="8" />
          </g>
        ) : null}
        {tone === "filtration" ? (
          <g className="article-art-flow">
            <rect x="208" y="95" width="104" height="112" rx="8" />
            <path d="M234 95V207M260 95V207M286 95V207M208 123H312M208 151H312M208 179H312" />
            <circle className="article-art-node" cx="190" cy="151" r="6" />
            <circle className="article-art-node" cx="330" cy="151" r="6" />
          </g>
        ) : null}
        {tone === "comfort" ? (
          <g className="article-art-flow">
            <rect x="214" y="91" width="92" height="126" rx="12" />
            <path d="M260 111V174M260 174C242 174 238 195 260 202C282 195 278 174 260 174Z" />
            <path d="M234 121H248M234 145H248M272 121H286M272 145H286" />
            <circle className="article-art-node" cx="260" cy="110" r="6" />
          </g>
        ) : null}
        {tone === "diagnostics" ? (
          <g className="article-art-flow">
            <path d="M176 154H211L230 120L250 188L272 104L292 178L311 142H344" />
            <circle className="article-art-node" cx="176" cy="154" r="7" />
            <circle className="article-art-node" cx="344" cy="142" r="7" />
            <path className="article-art-orbit" d="M205 94C235 65 285 65 315 94M205 210C235 239 285 239 315 210" />
          </g>
        ) : null}
        {tone === "efficiency" ? (
          <g className="article-art-flow">
            <path d="M204 204V174H229V204M247 204V145H272V204M290 204V112H315V204" />
            <path d="M204 128L246 110L278 119L322 82M303 82H322V101" />
            <circle className="article-art-node" cx="204" cy="128" r="6" />
            <circle className="article-art-node" cx="246" cy="110" r="6" />
            <circle className="article-art-node" cx="278" cy="119" r="6" />
          </g>
        ) : null}
        <path className="article-art-ground" d="M62 258H458" />
      </svg>
      <span className="article-art-caption">BUILDING SYSTEMS / FIELD GUIDE</span>
    </div>
  );
}
