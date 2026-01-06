// frontend/src/components/SummaryResult.jsx
export default function SummaryResult({ summary }) {
  if (!summary) return null;

  return (
    <div style={{ marginTop: "30px", maxWidth: "800px", textAlign: "left" }}>
      <h3>Summary</h3>
      <p>{summary}</p>
    </div>
  );
}
