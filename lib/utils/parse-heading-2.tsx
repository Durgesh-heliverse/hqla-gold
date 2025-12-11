import React from "react";

interface ParsedHeading2 {
  mainText: string;
  parentheticalText: string | null;
}

/**
 * Parses heading2Highlighted text to extract main text and parenthetical content
 * Handles formats like "$233(BN)" with parentheses
 */
export function parseHeading2(text: string): ParsedHeading2 {
  // Try to match format like "$233(BN)" with parentheses
  const matchWithParens = text.match(/^(.+?)(\(.+?\))$/);

  if (matchWithParens) {
    const [, mainText, parenthetical] = matchWithParens;
    // Remove parentheses from parenthetical text
    const parentheticalText = parenthetical.replace(/[()]/g, "");
    return {
      mainText,
      parentheticalText,
    };
  }

  return {
    mainText: text,
    parentheticalText: null,
  };
}

interface Heading2Props {
  text: string;
  mainClassName: string;
  parentheticalClassName: string;
}

/**
 * React component that renders parsed heading2 with main and parenthetical text
 */
export function Heading2({
  text,
  mainClassName,
  parentheticalClassName,
}: Heading2Props) {
  const { mainText, parentheticalText } = parseHeading2(text);

  return (
    <>
      <span className={mainClassName}>{mainText}</span>
      {parentheticalText && (
        <span className={parentheticalClassName}>{parentheticalText}</span>
      )}
    </>
  );
}
