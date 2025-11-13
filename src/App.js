import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import QuoteCard from "./components/QuoteCard";
import quotes from "./data/quotes";
import "./App.css";

export default function App() {
  const [quote, setQuote] = useState("");
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("savedQuotes")) || [];
    setSaved(stored);
  }, []);

  const newQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
  };

  const copyQuote = () => {
    navigator.clipboard.writeText(quote);
    alert("Quote copied to clipboard!");
  };

  const saveQuote = () => {
    if (!saved.includes(quote) && quote) {
      const updated = [...saved, quote];
      setSaved(updated);
      localStorage.setItem("savedQuotes", JSON.stringify(updated));
    }
  };

  return (
    <div className="app">
      <Header />

      <button className="generate-btn" onClick={newQuote}>
        Generate Quote
      </button>

      {quote && (
        <QuoteCard
          quote={quote}
          onCopy={copyQuote}
          onSave={saveQuote}
          isSaved={saved.includes(quote)}
        />
      )}

      {saved.length > 0 && (
        <div className="saved-section">
          <h2>Saved Quotes 💾</h2>
          <ul>
            {saved.map((q, i) => (
              <li key={i}>“{q}”</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
