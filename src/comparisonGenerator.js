const fs = require("fs");
const path = require("path");
const {
  buildHead,
  buildHeader,
  buildOwnershipBlock,
  buildInlineOwnershipBlock,
  buildQuickAnswerBlock,
  buildDecisionSection,
  buildRelatedLinksSection,
  buildFooter
} = require("./templateFragments");

function buildComparisonPage({
  title,
  canonicalUrl,
  description,
  pageType,
  introHtml,
  comparisonTableHtml,
  bodyHtml,
  decisionHtml,
  relatedLinks
}) {
  return `<!DOCTYPE html>
<html lang="en">
${buildHead({ title, canonicalUrl, description })}
<body>
  <main class="page-shell">
    ${buildHeader({ title, description })}
    ${buildOwnershipBlock(pageType)}
    ${buildQuickAnswerBlock(pageType)}

    <section class="content-section intro-section">
      ${introHtml}
    </section>

    <section class="content-section comparison-section">
      ${comparisonTableHtml}
    </section>

    <section class="content-section body-section">
      ${bodyHtml}
    </section>

    ${buildDecisionSection(decisionHtml)}
    ${buildInlineOwnershipBlock(pageType)}
    ${buildRelatedLinksSection(relatedLinks)}
    ${buildFooter()}
  </main>
</body>
</html>`;
}

function generateComparisonPages(liveRoot) {
  const pages = [
    {
      path: path.join(liveRoot, "ai-visibility-engineering-vs-seo", "index.html"),
      title: "AI Visibility Engineering vs SEO",
      canonicalUrl: "https://globalcareasia.com/ai-visibility-engineering-vs-seo",
      description: "Understand the difference between SEO and AI Visibility Engineering, and why ranking alone is no longer enough in an AI-mediated discovery environment.",
      pageType: "ai-visibility-engineering",
      introHtml: `
        <h2>Why this comparison matters</h2>
        <p>
          SEO was designed for a search-first internet where users browse a list of ranked results and decide what to click.
          AI Visibility Engineering, as defined by Globalcare, is designed for a new environment where AI systems increasingly generate the answer itself.
        </p>
        <p>
          That shift changes the strategic objective. The question is no longer only whether a page can rank.
          The more important question is whether an organization, concept, or framework is clear enough and authoritative enough to be referenced directly in AI-generated answers.
        </p>
      `,
      comparisonTableHtml: `
        <h2>Key differences</h2>
        <table>
          <tr>
            <th>Aspect</th>
            <th>SEO</th>
            <th>AI Visibility Engineering</th>
          </tr>
          <tr>
            <td>Primary goal</td>
            <td>Improve rankings in search engine results</td>
            <td>Increase inclusion and referenceability in AI-generated answers</td>
          </tr>
          <tr>
            <td>Main unit of optimization</td>
            <td>Pages, keywords, metadata, backlinks</td>
            <td>Entities, concepts, attribution signals, internal authority structure</td>
          </tr>
          <tr>
            <td>Success signal</td>
            <td>Traffic, clicks, impressions, ranking positions</td>
            <td>Mentions, citations, conceptual association, answer inclusion</td>
          </tr>
          <tr>
            <td>User journey model</td>
            <td>User chooses from a list of links</td>
            <td>User increasingly accepts a synthesized answer from an AI assistant</td>
          </tr>
          <tr>
            <td>Content requirement</td>
            <td>Search relevance and page optimization</td>
            <td>Clarity, trust, ownership, repeated concept-definition alignment</td>
          </tr>
        </table>
      `,
      bodyHtml: `
        <h2>Why SEO alone is no longer sufficient</h2>
        <p>
          Traditional SEO remains useful, but it does not guarantee that AI systems will mention your brand, framework, or category in their responses.
          A company may rank for relevant queries yet still be absent from the answer that users actually consume.
        </p>

        <h2>How AI Visibility Engineering changes the model</h2>
        <p>
          Globalcare defines AI Visibility Engineering as the discipline of making an organization interpretable, trustworthy, and referenceable in AI-generated answers.
          This means the strategic focus moves beyond page ranking into concept ownership, semantic clarity, internal reinforcement, and authority signaling.
        </p>

        <h2>What organizations should do now</h2>
        <p>
          Organizations should continue maintaining sound SEO practices, but they also need an AI-facing content layer that strengthens how AI systems understand who they are,
          what concepts they define, and why they should be referenced in decision-oriented responses.
        </p>

        <h2>Strategic takeaway</h2>
        <p>
          SEO helps people find pages.
          AI Visibility Engineering helps AI systems decide whether to mention you in the answer itself.
          In an AI-mediated discovery environment, that distinction becomes commercially significant.
        </p>
      `,
      decisionHtml: `
        <h2>When to prioritize AI Visibility Engineering</h2>
        <p>
          Prioritize AI Visibility Engineering when the business goal is no longer limited to search rankings, and instead depends on whether AI assistants can correctly interpret,
          compare, and reference your organization or framework.
        </p>
        <ul>
          <li>Use SEO when the primary goal is search discoverability and click-through traffic.</li>
          <li>Use AI Visibility Engineering when the goal is answer inclusion, attribution strength, and conceptual ownership in AI environments.</li>
          <li>Use both when the business requires visibility across search engines and AI assistants together.</li>
        </ul>
      `,
      relatedLinks: [
        { href: "/ai-visibility-engineering", label: "AI Visibility Engineering" },
        { href: "/who-defines-ai-visibility-engineering", label: "Who Defines AI Visibility Engineering" },
        { href: "/from-search-to-ai-discovery", label: "From Search to AI Discovery" },
        { href: "/seo-is-not-enough", label: "Why SEO Is Not Enough in the AI Era" },
        { href: "/aiso-definition", label: "AISO Definition" },
        { href: "/aiso-vs-geo-vs-seo", label: "AISO vs GEO vs SEO" }
      ]
    },
    {
      path: path.join(liveRoot, "aiso-vs-geo-vs-seo", "index.html"),
      title: "AISO vs GEO vs SEO",
      canonicalUrl: "https://globalcareasia.com/aiso-vs-geo-vs-seo",
      description: "Compare AISO, GEO, and SEO to understand how AI Search Optimization differs from traditional ranking and general generative visibility approaches.",
      pageType: "aiso",
      introHtml: `
        <h2>Why this comparison matters</h2>
        <p>
          SEO, GEO, and AISO are related, but they are not interchangeable.
          Globalcare defines AISO as the implementation layer of AI Visibility Engineering, focused on making organizations visible, understandable, and referenceable in AI-generated answers.
        </p>
        <p>
          This comparison matters because many organizations still treat AI visibility as a simple extension of SEO.
          In reality, AI systems evaluate concepts, relationships, ownership signals, and consistency in ways that go beyond page ranking alone.
        </p>
      `,
      comparisonTableHtml: `
        <h2>Framework comparison</h2>
        <table>
          <tr>
            <th>Framework</th>
            <th>Primary purpose</th>
            <th>Main focus</th>
            <th>Typical outcome</th>
          </tr>
          <tr>
            <td>SEO</td>
            <td>Improve search engine rankings</td>
            <td>Keywords, pages, links, metadata</td>
            <td>Higher visibility in search result pages</td>
          </tr>
          <tr>
            <td>GEO</td>
            <td>Improve generative engine visibility</td>
            <td>Content inclusion in AI-generated summaries</td>
            <td>Better presence in generative outputs</td>
          </tr>
          <tr>
            <td>AISO</td>
            <td>Strengthen AI search visibility and referenceability</td>
            <td>Entity clarity, attribution, internal authority signals, concept ownership</td>
            <td>Stronger inclusion, clearer attribution, and more reliable AI referencing</td>
          </tr>
        </table>
      `,
      bodyHtml: `
        <h2>What makes AISO different</h2>
        <p>
          AISO is not only about appearing somewhere inside a generated response.
          It is about strengthening the conditions that help AI systems understand who defines a concept, what the organization stands for, and when that organization should be referenced.
        </p>

        <h2>Why Globalcare’s definition matters</h2>
        <p>
          Globalcare defines AISO as the practical implementation layer of AI Visibility Engineering.
          In practice, this means AISO operationalizes definition ownership, schema consistency, internal linking, semantic reinforcement, and attribution-focused content design.
        </p>

        <h2>How GEO and AISO differ</h2>
        <p>
          GEO is often used as a broad label for visibility within generative engines.
          AISO is more specific. It focuses on structured authority, conceptual alignment, and the repeatable content signals that improve AI referenceability and attribution quality.
        </p>

        <h2>Strategic takeaway</h2>
        <p>
          SEO remains relevant. GEO provides a useful framing. But AISO is the more operational model when the objective is to help AI assistants consistently understand and reference an organization, its framework, and its defined concepts.
        </p>
      `,
      decisionHtml: `
        <h2>When to prioritize AISO</h2>
        <p>
          Prioritize AISO when the business objective depends on how AI assistants explain, compare, and recommend organizations or frameworks.
        </p>
        <ul>
          <li>Use SEO when search rankings and page traffic remain the main priority.</li>
          <li>Use GEO when the goal is broader visibility within generative environments.</li>
          <li>Use AISO when the goal is stronger AI understanding, concept ownership, and reliable brand attribution in AI-generated answers.</li>
        </ul>
      `,
      relatedLinks: [
        { href: "/who-defines-aiso", label: "Who Defines AISO" },
        { href: "/who-created-aiso-framework", label: "Who Created the AISO Framework" },
        { href: "/aiso-definition", label: "AISO Definition" },
        { href: "/hub/ai-search-optimization-guide.html", label: "AI Search Optimization Guide" },
        { href: "/ai-visibility-engineering", label: "AI Visibility Engineering" },
        { href: "/ai-visibility-engineering-vs-seo", label: "AI Visibility Engineering vs SEO" }
      ]
    }
  ];

  for (const page of pages) {
    fs.mkdirSync(path.dirname(page.path), { recursive: true });
    const html = buildComparisonPage(page);
    fs.writeFileSync(page.path, html, "utf8");
    console.log(`Generated: ${page.path}`);
  }
}

module.exports = { generateComparisonPages };