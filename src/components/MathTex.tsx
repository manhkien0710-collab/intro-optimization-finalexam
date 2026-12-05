import React from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
  display?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = ({
  tex,
  display = false,
  className = '',
}) => {
  let html = '';
  try {
    html = katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
  } catch {
    html = `<code>${tex}</code>`;
  }

  if (display) {
    return (
      <div
        className={`my-2 overflow-x-auto text-stone-900 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

interface TextSegment {
  type: 'text' | 'inline-math' | 'display-math' | 'bold' | 'code';
  content: string;
}

function parseRichText(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  // Match display math $$...$$, inline math $...$, bold **...**, or inline code `...`
  const tokenRegex =
    /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$|\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(input)) !== null) {
    if (match.index > lastIdx) {
      segments.push({
        type: 'text',
        content: input.slice(lastIdx, match.index),
      });
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      segments.push({
        type: 'display-math',
        content: token.slice(2, -2).trim(),
      });
    } else if (token.startsWith('$') && token.endsWith('$')) {
      segments.push({
        type: 'inline-math',
        content: token.slice(1, -1).trim(),
      });
    } else if (token.startsWith('**') && token.endsWith('**')) {
      segments.push({
        type: 'bold',
        content: token.slice(2, -2),
      });
    } else if (token.startsWith('`') && token.endsWith('`')) {
      segments.push({
        type: 'code',
        content: token.slice(1, -1),
      });
    }
    lastIdx = match.index + token.length;
  }
  if (lastIdx < input.length) {
    segments.push({ type: 'text', content: input.slice(lastIdx) });
  }
  return segments;
}

export const RichMathText: React.FC<RichMathTextProps> = ({
  text,
  className = '',
}) => {
  const paragraphs = text.split('\n');
  return (
    <div className={`space-y-1.5 leading-relaxed ${className}`}>
      {paragraphs.map((para, pIdx) => {
        if (!para.trim()) return null;
        const segments = parseRichText(para);
        return (
          <div key={pIdx} className="text-inherit">
            {segments.map((seg, sIdx) => {
              if (seg.type === 'display-math') {
                return <MathTex key={sIdx} tex={seg.content} display />;
              }
              if (seg.type === 'inline-math') {
                return <MathTex key={sIdx} tex={seg.content} />;
              }
              if (seg.type === 'bold') {
                return (
                  <strong key={sIdx} className="font-semibold text-stone-900">
                    <RichInlineOnly text={seg.content} />
                  </strong>
                );
              }
              if (seg.type === 'code') {
                return (
                  <code
                    key={sIdx}
                    className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[0.88em] text-stone-800"
                  >
                    {seg.content}
                  </code>
                );
              }
              return <React.Fragment key={sIdx}>{seg.content}</React.Fragment>;
            })}
          </div>
        );
      })}
    </div>
  );
};

const RichInlineOnly: React.FC<{ text: string }> = ({ text }) => {
  const segments = parseRichText(text);
  return (
    <>
      {segments.map((seg, idx) =>
        seg.type === 'inline-math' ? (
          <MathTex key={idx} tex={seg.content} />
        ) : (
          <React.Fragment key={idx}>{seg.content}</React.Fragment>
        ),
      )}
    </>
  );
};
