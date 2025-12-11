import React from "react";

export function parseContentLinks(content: string): React.ReactNode[] {
  // Pattern to match ${...}["..."]
  const pattern = /\$\{(\w+)\}\["([^"]+)"\]/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(content)) !== null) {
    // Add text before the match
    if (match.index > lastIndex) {
      parts.push(
        <React.Fragment key={`text-${key++}`}>
          {content.substring(lastIndex, match.index)}
        </React.Fragment>
      );
    }

    // Extract the link text and href
    const linkText = match[1]; // e.g., "Download"
    const href = match[2]; // e.g., "/download"

    // Add the link
    parts.push(
      <a
        key={`link-${key++}`}
        href={href}
        style={{
          textDecoration: "underline",
          color: "var(--primary)",
        }}
      >
        {linkText}
      </a>
    );

    lastIndex = pattern.lastIndex;
  }

  // Add remaining text after the last match
  if (lastIndex < content.length) {
    parts.push(
      <React.Fragment key={`text-${key++}`}>
        {content.substring(lastIndex)}
      </React.Fragment>
    );
  }

  // If no matches found, return the content as-is
  if (parts.length === 0) {
    return [content];
  }

  return parts;
}
