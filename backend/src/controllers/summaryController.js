console.log("limitText:", limitText);
console.log("chunkText:", chunkText);

import { fetchPage } from "../services/fetchPage.js";
import { parseHtml } from "../services/parseHtml.js";
import { generateSummary } from "../services/aiService.js";
import { limitText, chunkText } from "../utils/textLimiter.js";


export async function summarisePage(req, res) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    const html = await fetchPage(url);
    const extractedText = parseHtml(html);

    const limitedText = limitText(extractedText, 3000);
    const chunks = chunkText(limitedText, 1000);

    const summaries = [];
    for (const chunk of chunks) {
      const s = await generateSummary(chunk);
      summaries.push(s);
    }

    const summary = summaries.join(" ");

    // ✅ RETURN here
    return res.json({ summary });

  } catch (error) {
    console.error("FULL ERROR:", error);

    // ✅ Prevent double-send
    if (!res.headersSent) {
      return res.status(500).json({ error: "Failed to generate summary" });
    }
  }
}
