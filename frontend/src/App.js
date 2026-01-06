import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);


  // Load history from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("summaries")) || [];
    setHistory(saved);
  }, []);

  // Save summary to history and localStorage
  const saveSummary = (url, summary) => {
    const newHistory = [{ url, summary }, ...history];
    setHistory(newHistory);
    localStorage.setItem("summaries", JSON.stringify(newHistory));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSummary("");

    try {
      const res = await fetch("http://localhost:5002/api/summarise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (data.summary) {
        setSummary(data.summary);
        saveSummary(url, data.summary);
      } else {
        setSummary("Failed to summarize the page.");
      }
    } catch (err) {
      setSummary("Failed to summarize the page.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1 className="app-title">AI Website Summariser</h1>
      <p className="app-subtitle">
  Enter any public URL in the box below and click "Summarise" to get a concise AI-generated summary of the page!
</p>
      {/* URL Form */}
      <form className="url-form" onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="Enter a public URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? (
            <>
              Summarising <span className="button-spinner"></span>
            </>
          ) : (
            "Summarise"
          )}
        </button>
      </form>

      {/* Summary Output */}
      {summary && (
        <div className="summary-card">
          <h2>Summary</h2>
          <p>{summary}</p>
          {/* Copy button */}
    <button
  className={`copy-btn ${copied ? "copied" : ""}`}
  onClick={() => {
    navigator.clipboard.writeText(summary);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }}
>
  {copied ? "Copied ✓" : "Copy Summary"}
</button>

        </div>
      )}

      {/* History toggle button */}
      {!sidebarOpen && (
        <button
          className="history-toggle-btn"
          onClick={() => setSidebarOpen(true)}
        >
          History
        </button>
      )}

      {/* Sidebar */}
      <div className={`summary-sidebar ${sidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setSidebarOpen(false)}>
          &times;
        </button>
        <h3>Saved URLs</h3>
        {history.length === 0 ? (
          <p>No saved URLs.</p>
        ) : (
          <div className="sidebar-links">
            {history.map((item, index) => (
              <div
                key={index}
                className="sidebar-url"
                onClick={() => {
                    setUrl(item.url);       // fill input
                    setSummary(item.summary); // show saved summary
                    setSidebarOpen(false);    // optionally close sidebar
    }}
  >
                {item.url}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
