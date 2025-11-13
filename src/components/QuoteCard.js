import React from "react";

export default function QuoteCard({ quote, onCopy, onSave, isSaved }) {
  return (
    <div className="quote-card">
      <p className="quote-text">“{quote}”</p>
      <div className="buttons">
        <button onClick={onCopy}>Copy</button>
        <button onClick={onSave} className={isSaved ? "saved" : ""}>
          {isSaved ? "Saved" : "Save"}
        </button>
      </div>
    </div>
  );
}
