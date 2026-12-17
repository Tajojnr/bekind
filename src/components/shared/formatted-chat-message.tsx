"use client";

import React from "react";

interface FormattedChatMessageProps {
  content: string;
}

export function FormattedChatMessage({ content }: FormattedChatMessageProps) {
  // Parses basic markdown bolding (**text**) and quotes ("text")
  const formatted = content.split("\n").map((paragraph, idx) => {
    if (!paragraph.trim()) return <br key={idx} />;

    // Highlight English examples in quotes
    const parts = paragraph.split(/(\*\*.*?\*\*|".*?")/g);

    return (
      <p key={idx} className="mb-2 leading-relaxed">
        {parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={pIdx} className="font-bold text-amber-300">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('"') && part.endsWith('"')) {
            return (
              <span key={pIdx} className="font-semibold text-amber-200 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
                {part}
              </span>
            );
          }
          return part;
        })}
      </p>
    );
  });

  return <div className="formatted-chat text-sm">{formatted}</div>;
}

export default FormattedChatMessage;