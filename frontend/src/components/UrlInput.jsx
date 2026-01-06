// frontend/src/components/UrlInput.jsx
import { useState } from "react";

export default function UrlInput({ onSubmit, loading }) {
  const [url, setUrl] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!url.trim()) return;
    onSubmit(url);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Paste article URL here..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{ width: "400px", padding: "10px" }}
      />
      <br /><br />
      <button disabled={loading}>
        {loading ? "Summarising..." : "Summarise"}
      </button>
    </form>
  );
}
