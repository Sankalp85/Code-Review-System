import React from "react";
import "./ReportDetail.css";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const wrapWords = (text, wordsPerLine = 15) => {
  if (!text || typeof text !== "string") return text;

  // Preserve existing paragraphs / newlines; wrap each paragraph separately
  return text
    .split("\n")
    .map((paragraph) => {
      const words = paragraph.trim().split(/\s+/).filter(Boolean);
      if (words.length === 0) return ""; // keep blank lines
      if (words.length <= wordsPerLine) return paragraph.trim();

      const lines = [];
      for (let i = 0; i < words.length; i += wordsPerLine) {
        lines.push(words.slice(i, i + wordsPerLine).join(" "));
      }
      return lines.join("\n");
    })
    .join("\n");
};

const ReportDetail = ({ review }) => {
  if (!review) {
    return (
      <div className="report-no-selection">
        Select a review on the left to see the full analysis.
      </div>
    );
  }

  const responseText = review.llmResponse || "";

  // Proper extraction of sections
  const rawErrors = responseText.match(/🛑 Errors:([\s\S]*?)(?=🔧 Fixes:|💡 Suggestions:|📦 Corrected Code:|$)/)?.[1]?.trim();
  const rawFixes = responseText.match(/🔧 Fixes:([\s\S]*?)(?=💡 Suggestions:|📦 Corrected Code:|$)/)?.[1]?.trim();
  const rawSuggestions = responseText.match(/💡 Suggestions:([\s\S]*?)(?=📦 Corrected Code:|$)/)?.[1]?.trim();
  let correctedCode = responseText.match(/📦 Corrected Code:([\s\S]*)/)?.[1]?.trim() || review.correctedCode;

  // Wrap LLM text after every 15 words (preserve existing newlines)
  const errors = rawErrors ? wrapWords(rawErrors, 15) : null;
  const fixes = rawFixes ? wrapWords(rawFixes, 15) : null;
  const suggestions = rawSuggestions ? wrapWords(rawSuggestions, 15) : null;
  correctedCode = correctedCode ? wrapWords(correctedCode, 15) : null;

  return (
    <div className="report-detail-wrapper">
      <div className="report-header">
        <h2>{review.filename || "Pasted Code Review"}</h2>
        <p>
          <span className="bold">Language:</span>{" "}
          {review.language || review.detectedLanguage || "Unknown"}{" "}
          <span className="separator">•</span>
          Reviewed on {new Date(review.createdAt).toLocaleString()}
        </p>
      </div>

      <div className="report-content">
        <section>
          <h3 className="section-title">LLM REVIEW</h3>

          {errors && (
            <div className="review-box">
              <p className="review-heading error-heading">🛑 Errors</p>
              <pre className="code-block compact-block">{errors}</pre>
            </div>
          )}

          {fixes && (
            <div className="review-box">
              <p className="review-heading fix-heading">🔧 Fixes</p>
              <pre className="code-block compact-block">{fixes}</pre>
            </div>
          )}

          {suggestions && (
            <div className="review-box">
              <p className="review-heading suggestion-heading">💡 Suggestions</p>
              <pre className="code-block compact-block">{suggestions}</pre>
            </div>
          )}
        </section>

        <section>
          <h3 className="section-title">ORIGINAL CODE</h3>
          <SyntaxHighlighter
            language={review.detectedLanguage?.toLowerCase() || "cpp"}
            style={vscDarkPlus}
            className="code-highlight"
          >
            {review.code}
          </SyntaxHighlighter>
        </section>

        {correctedCode && (
          <section>
            <h3 className="section-title">CORRECTED CODE</h3>
            <SyntaxHighlighter
              language={review.detectedLanguage?.toLowerCase() || "cpp"}
              style={vscDarkPlus}
              className="code-highlight"
            >
              {correctedCode}
            </SyntaxHighlighter>
          </section>
        )}
      </div>
    </div>
  );
};

export default ReportDetail;
