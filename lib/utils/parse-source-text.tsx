import React from "react";

interface SourceTextProps {
  text: string;
  className?: string;
}

/**
 * Parses source text and converts \\n (literal backslash+n) to line breaks
 */
export function SourceText({ text, className }: SourceTextProps) {
  // Split by \\n (literal backslash followed by n)
  const parts = text.split(/\\n/);

  return (
    <p className={className}>
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          {part}
          {index < parts.length - 1 && <br />}
        </React.Fragment>
      ))}
    </p>
  );
}
