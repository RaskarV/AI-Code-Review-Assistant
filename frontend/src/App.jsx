import { useState } from "react";
import "./App.css";

function App() {
  const [language, setLanguage] = useState("Python");
  const [code, setCode] = useState("");
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeCode = async () => {
    if (!code.trim()) {
      setError("Please enter some code before analyzing.");
      return;
    }

    setLoading(true);
    setError("");
    setReview(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/review-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: language,
          code: code,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to analyze code");
      }

      setReview(data.review);
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearCode = () => {
    setCode("");
    setReview(null);
    setError("");
  };

  const copyCode = async () => {
    if (!code.trim()) {
      setError("There is no code to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setError("");
    } catch {
      setError("Could not copy the code.");
    }
  };

  const loadExample = () => {
    setLanguage("Python");

    setCode(`def divide(a, b):
    return a / b

numbers = []

print(divide(10, 0))
print(numbers[0])`);

    setReview(null);
    setError("");
  };

  const getSeverityClass = (severity) => {
    const value = severity?.toLowerCase();

    if (value === "high") return "high";
    if (value === "medium") return "medium";
    return "low";
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>
          <span className="title-icon">✦</span>
              AI Code Review Assistant
        </h1>
        <p>Analyze your code. Find bugs. Improve quality.</p>
      </header>

      <main>
        <section className="code-section">
          <div className="section-header">
            <div>
              <h2>Code Input</h2>
              <p>Paste your code and let AI review it.</p>
            </div>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option>Python</option>
              <option>Java</option>
              <option>C++</option>
              <option>JavaScript</option>
            </select>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`Paste your ${language} code here...`}
            spellCheck="false"
          />

          <div className="button-group">
            <button
              className="analyze-btn"
              onClick={analyzeCode}
              disabled={loading}
            >
              {loading ? "⏳ AI is analyzing..." : "🔍 Analyze Code"}
            </button>

            <button className="secondary-btn" onClick={loadExample}>
              🧪 Load Example
            </button>

            <button className="secondary-btn" onClick={copyCode}>
              📋 Copy
            </button>

            <button className="clear-btn" onClick={clearCode}>
              🗑 Clear
            </button>
          </div>

          {error && <p className="error">⚠️ {error}</p>}
        </section>

        {loading && (
          <section className="loading-section">
            <div className="spinner"></div>
            <h3>AI is reviewing your code...</h3>
            <p>Checking bugs, edge cases, suggestions and test cases.</p>
          </section>
        )}

        {review && !loading && (
          <section className="review-section">
            <div className="results-header">
              <div>
                <h2>AI Code Review</h2>
                <p>Your code analysis is complete.</p>
              </div>

              <span className="success-badge">✓ Analysis Complete</span>
            </div>

            <div className="corrected-code-card">
  <div className="corrected-header">
    <div>
      <h3>✨ AI Corrected Code</h3>
      <p>AI-generated improved version of your code.</p>
    </div>

    <button
      className="copy-corrected-btn"
      onClick={() =>
        navigator.clipboard.writeText(review.corrected_code || "")
      }
    >
      📋 Copy Corrected Code
    </button>
  </div>

  <pre>
    <code>
      {review.corrected_code || "No corrected code generated."}
    </code>
  </pre>
</div>

<div className="review-grid">
              <div className="review-card bugs-card">
                <h3>🐛 Bugs</h3>

                {review.bugs?.length > 0 ? (
                  review.bugs.map((bug, index) => (
                    <div className="item bug-item" key={index}>
                      <div className="bug-header">
                        <strong>{bug.issue}</strong>

                        <span
                          className={`severity ${getSeverityClass(
                            bug.severity
                          )}`}
                        >
                          {bug.severity}
                        </span>
                      </div>

                      <p>{bug.explanation}</p>

                      <div className="fix-box">
                        <strong>💡 Suggested Fix</strong>
                        <p>{bug.suggested_fix}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="empty-result">
                    🎉 No significant bugs detected!
                  </p>
                )}
              </div>

              <div className="review-card">
                <h3>💡 Suggestions</h3>

                {review.suggestions?.length > 0 ? (
                  review.suggestions.map((suggestion, index) => (
                    <div className="item" key={index}>
                      <span className="number">{index + 1}</span>
                      {suggestion}
                    </div>
                  ))
                ) : (
                  <p className="empty-result">No suggestions generated.</p>
                )}
              </div>

              <div className="review-card">
                <h3>⚠️ Edge Cases</h3>

                {review.edge_cases?.length > 0 ? (
                  review.edge_cases.map((edgeCase, index) => (
                    <div className="item" key={index}>
                      <span className="number">{index + 1}</span>
                      {edgeCase}
                    </div>
                  ))
                ) : (
                  <p className="empty-result">
                    No important edge cases identified.
                  </p>
                )}
              </div>

              <div className="review-card">
                <h3>🧪 Test Cases</h3>

                {review.test_cases?.length > 0 ? (
                  review.test_cases.map((test, index) => (
                    <div className="item test-case" key={index}>
                      <strong>Test {index + 1}</strong>

                      <div>
                        <span>Input</span>
                        <code>{test.input}</code>
                      </div>

                      <div>
                        <span>Expected</span>
                        <code>{test.expected_result}</code>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="empty-result">No test cases generated.</p>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;