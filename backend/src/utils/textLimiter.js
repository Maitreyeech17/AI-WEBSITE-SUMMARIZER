// ✅ ES Module syntax
export function limitText(text, maxChars = 2000) {
  if (!text) return "";

  // Remove extra whitespace
  const cleaned = text.replace(/\s+/g, " ").trim();

  return cleaned.length > maxChars
    ? cleaned.substring(0, maxChars)
    : cleaned;
}

// Optional: chunking function for long texts
export function chunkText(text, chunkSize = 1000) {
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    chunks.push(text.substring(start, start + chunkSize));
    start += chunkSize;
  }
  return chunks;
}
