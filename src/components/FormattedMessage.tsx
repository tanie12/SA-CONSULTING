import React from 'react';

interface FormattedMessageProps {
  text: string;
  className?: string;
  isArticle?: boolean;
}

export const FormattedMessage: React.FC<FormattedMessageProps> = ({ text, className = '', isArticle = false }) => {
  if (!text) return null;

  // Function to parse inline markdown elements like **bold**
  const parseInline = (str: string) => {
    // Regex splits on **bold text**
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
        return (
          <strong key={i} className="font-extrabold text-[#1B254B]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  const lines = text.split('\n');

  return (
    <div className={`space-y-2 ${className}`}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return isArticle ? <div key={idx} className="h-2" /> : null;
        }

        // H1 Heading
        if (trimmed.startsWith('# ')) {
          return (
            <h1 key={idx} className={`font-black text-[#1B254B] font-heading mt-4 mb-2 ${isArticle ? 'text-2xl sm:text-3xl' : 'text-sm'}`}>
              {parseInline(trimmed.replace(/^#\s*/, ''))}
            </h1>
          );
        }

        // H2 Heading
        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={idx} className={`font-extrabold text-[#1B254B] font-heading mt-3 mb-1.5 ${isArticle ? 'text-xl sm:text-2xl border-b border-slate-100 pb-2' : 'text-xs'}`}>
              {parseInline(trimmed.replace(/^##\s*/, ''))}
            </h2>
          );
        }

        // H3 Heading
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className={`font-bold text-[#1B254B] font-heading mt-2.5 mb-1 ${isArticle ? 'text-lg' : 'text-xs'}`}>
              {parseInline(trimmed.replace(/^###\s*/, ''))}
            </h3>
          );
        }

        // Bullet point (- or * or •)
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ') || trimmed.startsWith('• ')) {
          const content = trimmed.replace(/^[-*•]\s*/, '');
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 my-1">
              <span className="text-[#F95716] font-bold mt-0.5 shrink-0">•</span>
              <div className="flex-1 leading-relaxed">{parseInline(content)}</div>
            </div>
          );
        }

        // Numbered list
        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 my-1">
              <span className="text-[#F95716] font-extrabold text-xs shrink-0 mt-0.5">{numMatch[1]}.</span>
              <div className="flex-1 leading-relaxed">{parseInline(numMatch[2])}</div>
            </div>
          );
        }

        // Table row (| col1 | col2 |)
        if (trimmed.startsWith('|')) {
          if (trimmed.includes('---')) return null;
          const cells = trimmed.split('|').filter((_, i, arr) => i > 0 && i < arr.length - 1);
          return (
            <div key={idx} className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-xl text-xs border border-slate-200/80 my-1">
              {cells.map((cell, cIdx) => (
                <div key={cIdx} className="font-medium text-slate-800">
                  {parseInline(cell.trim())}
                </div>
              ))}
            </div>
          );
        }

        // Standard paragraph
        return (
          <p key={idx} className="leading-relaxed">
            {parseInline(trimmed)}
          </p>
        );
      })}
    </div>
  );
};
