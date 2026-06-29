/**
 * searchService.js
 * Free web search using DuckDuckGo — no API key required.
 * Uses two endpoints:
 *   1. Instant Answer API  → factual summaries, related topics
 *   2. HTML scrape proxy   → organic search result links + snippets
 */

const DDGO_INSTANT = "https://api.duckduckgo.com/";

/**
 * Instant Answer — returns a summary + related topic links
 * Best for: factual topics, definitions, overviews
 */
export async function ddgInstantSearch(query) {
  const params = new URLSearchParams({
    q: query,
    format: "json",
    no_html: "1",
    skip_disambig: "1",
  });

  const res  = await fetch(`${DDGO_INSTANT}?${params.toString()}`);
  const data = await res.json();

  const results = [];

  // Abstract (main answer)
  if (data.AbstractText && data.AbstractURL) {
    results.push({
      title:   data.Heading || query,
      snippet: data.AbstractText,
      link:    data.AbstractURL,
      source:  data.AbstractSource,
    });
  }

  // Related topics
  if (data.RelatedTopics?.length) {
    data.RelatedTopics
      .filter(t => t.FirstURL && t.Text)
      .slice(0, 6)
      .forEach(t => {
        results.push({
          title:   t.Text.split(" - ")[0] || t.Text.slice(0, 60),
          snippet: t.Text,
          link:    t.FirstURL,
          source:  "DuckDuckGo",
        });
      });
  }

  return results;
}

/**
 * HTML Search via allorigins CORS proxy — returns organic links
 * Best for: getting real URLs to include as references
 */
export async function ddgOrganicSearch(query) {
  try {
    const encoded = encodeURIComponent(
      `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`
    );
    const proxyURL = `https://api.allorigins.win/get?url=${encoded}`;

    const res  = await fetch(proxyURL);
    const data = await res.json();
    const html = data.contents || "";

    // Parse result links from DDG HTML response
    const results = [];
    const linkRegex    = /class="result__a"[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g;
    const snippetRegex = /class="result__snippet"[^>]*>([^<]+)<\/span>/g;

    const links    = [...html.matchAll(linkRegex)];
    const snippets = [...html.matchAll(snippetRegex)];

    links.slice(0, 8).forEach((match, i) => {
      const rawHref = match[1];
      // DDG wraps links — extract actual URL
      const urlMatch = rawHref.match(/uddg=([^&]+)/);
      const url = urlMatch
        ? decodeURIComponent(urlMatch[1])
        : rawHref;

      results.push({
        title:   match[2].trim(),
        snippet: snippets[i]?.[1]?.trim() || "",
        link:    url,
        source:  "DuckDuckGo",
      });
    });

    return results;
  } catch (err) {
    console.warn("DDG organic search failed, falling back to instant:", err);
    return [];
  }
}

/**
 * Main search function — combines both methods for best coverage
 * Drop-in replacement for the old googleSearch() function
 */
export async function searchWeb(query) {
  const [instant, organic] = await Promise.allSettled([
    ddgInstantSearch(query),
    ddgOrganicSearch(query),
  ]);

  const instantResults = instant.status === "fulfilled" ? instant.value : [];
  const organicResults = organic.status === "fulfilled" ? organic.value : [];

  // Merge, deduplicate by link
  const seen   = new Set();
  const merged = [...instantResults, ...organicResults].filter(r => {
    if (!r.link || seen.has(r.link)) return false;
    seen.add(r.link);
    return true;
  });

  // Always return at least empty array — never throws
  return merged.slice(0, 10);
}
