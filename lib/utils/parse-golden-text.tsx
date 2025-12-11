import React from "react";

export function parseGoldenText(text: string): React.ReactNode[] {
  // Pattern to match {content}
  const pattern = /\{([^}]+)\}/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    // Add text before the match
    if (match.index > lastIndex) {
      parts.push(
        <React.Fragment key={`text-${key++}`}>
          {text.substring(lastIndex, match.index)}
        </React.Fragment>
      );
    }

    // Extract the content inside braces
    const goldenText = match[1]; // e.g., "US$233bn per day"

    // Add the golden text
    parts.push(
      <span
        key={`golden-${key++}`}
        style={{
          color: "var(--primary)",
        }}
      >
        {goldenText}
      </span>
    );

    lastIndex = pattern.lastIndex;
  }

  // Add remaining text after the last match
  if (lastIndex < text.length) {
    parts.push(
      <React.Fragment key={`text-${key++}`}>
        {text.substring(lastIndex)}
      </React.Fragment>
    );
  }

  // If no matches found, return the content as-is
  if (parts.length === 0) {
    return [text];
  }

  return parts;
}
