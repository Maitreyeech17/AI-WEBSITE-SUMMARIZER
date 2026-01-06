import * as cheerio from "cheerio";

export function parseHtml(html) {
  const $ = cheerio.load(html);

  // Remove non-content elements
  $(
    "script, style, nav, footer, header, aside, form, noscript, table, ul, ol"
  ).remove();

  let contentRoot;

  if ($("article").length) {
    contentRoot = $("article");
  } else if ($("main").length) {
    contentRoot = $("main");
  } else {
    contentRoot = $("body");
  }

  let text = "";

  // Extract paragraph-level content only
  contentRoot.find("p").each((_, el) => {
    const paragraph = $(el).text().trim();

    // Filter very short junk lines
    if (paragraph.length > 50) {
      text += paragraph + " ";
    }
  });

  return text.replace(/\s+/g, " ").trim();
}
