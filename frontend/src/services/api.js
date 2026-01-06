// frontend/src/services/api.js
export async function summarizeUrl(url) {
  const response = await fetch("http://localhost:5002/api/summarise", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    throw new Error("Failed to summarize");
  }

  return response.json();
}
