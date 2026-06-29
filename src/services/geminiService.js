// Gemini 2.5 Flash article generation
export async function generateArticle({ topic, pages, style, searchResults }) {
  const snippets = searchResults.map((r, i) =>
    `[${i+1}] ${r.title}\n${r.snippet}\nURL: ${r.link}`
  ).join("\n\n");

  const prompt = `
You are an expert writer. Write a ${pages}-page ${style} article about: "${topic}".
Use the following real web search results as your primary sources and cite them inline as [1], [2], etc.

SOURCES:
${snippets}

FORMAT:
- Start with a compelling introduction
- Use clear section headings
- Cite sources inline
- End with a conclusion and References section listing all URLs

Write the full article now.
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 8192 }
      })
    }
  );
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

export async function generateRoadmap({ topic, period, periodType, searchResults }) {
  const periodLabel = periodType === "days" ? `${period} days` : `${period} weeks`;
  
  let count = period;
  let unitLabel = periodType === "days" ? "Day" : "Week";
  let milestoneInstructions = "";

  if (periodType === "days") {
    if (period <= 2) {
      count = period * 3;
      unitLabel = "Session";
      milestoneInstructions = `Generate exactly ${count} milestones (3 session-based milestones per day, e.g. "Day 1 - Morning", "Day 1 - Afternoon", "Day 1 - Evening") to break the study down into granular chunks.`;
    } else {
      count = period;
      unitLabel = "Day";
      milestoneInstructions = `Generate exactly ${count} milestones (1 milestone per day, e.g. "Day 1", "Day 2", etc.) to cover the study period.`;
    }
  } else {
    count = period * 5;
    unitLabel = "Day";
    milestoneInstructions = `Generate exactly ${count} milestones (5 milestones per week representing study days, e.g. "Week 1 - Day 1", "Week 1 - Day 2", ..., "Week 1 - Day 5") to break the weeks down into bite-sized daily chunks.`;
  }

  const snippets = searchResults.map((r, i) =>
    `[${i+1}] ${r.title}\n${r.snippet}\nURL: ${r.link}`
  ).join("\n\n");

  const prompt = `
You are an expert learning curriculum designer. Create a structured, highly granular learning roadmap for: "${topic}".
The learner has ${periodLabel} to complete this.

${milestoneInstructions}

Use these real web resources:
${snippets}

Return ONLY valid JSON (no markdown, no preamble) in this exact shape:
{
  "title": "Learning Roadmap: ${topic}",
  "totalPeriods": ${count},
  "periodType": "${unitLabel}",
  "milestones": [
    {
      "id": "milestone-1",
      "period": "e.g. Week 1 - Day 1",
      "heading": "Short descriptive heading",
      "summary": "2-4 sentence overview of what to study in this period.",
      "resources": [
        { "title": "Resource Title", "url": "https://...", "type": "article|video|docs" }
      ]
    }
  ]
}

Make the learning progressive, beginner-to-advanced, and ensure the resources are mapped to each specific milestone appropriately.
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 8192 }
      })
    }
  );
  const data = await response.json();
  const raw  = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  try {
    return JSON.parse(raw.replace(/```json|```/g, "").trim());
  } catch (e) {
    console.error("Failed to parse Gemini response:", raw);
    throw new Error("Invalid roadmap JSON returned by AI.");
  }
}
