import React, { useState, useEffect } from "react";

const initialVotes = {
  JavaScript: 0,
  Python: 0,
  Java: 0,
  "C++": 0,
};


function Voting() {
  const [votes, setVotes] = useState(initialVotes);

  // Vote function
  const vote = (language) => {
    setVotes((prev) => ({
      ...prev,
      [language]: prev[language] + 1,
    }));
  };

  // Simulate real-time voting
  useEffect(() => {
    const interval = setInterval(() => {
      const langs = Object.keys(votes);
      const randomLang = langs[Math.floor(Math.random() * langs.length)];
      setVotes((prev) => ({
        ...prev,
        [randomLang]: prev[randomLang] + 1,
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, [votes]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontFamily: "Arial", background: "#f4f4f4" }}>
      <div
        style={{
          background: "#fff",
          padding: "24px 32px",
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          marginBottom: 24,
        }}
      >
        <h2>Vote for Your Favorite Language</h2>
        {Object.keys(votes).map((lang) => (
          <button
            key={lang}
            onClick={() => vote(lang)}
            style={{
              margin: 8,
              padding: "10px 20px",
              fontSize: 16,
              border: "none",
              borderRadius: 4,
              background: "#007bff",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {lang}
          </button>
        ))}
      </div>
      <div
        style={{
          background: "#fff",
          padding: "20px 28px",
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          width: 300,
        }}
      >
        <h3>Live Results</h3>
        {Object.entries(votes).map(([lang, count]) => (
          <div
            key={lang}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
              fontSize: 17,
            }}
          >
            <span>{lang}:</span>
            <span>{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Voting;
