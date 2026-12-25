import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  content: string;
  isTamil?: boolean;
  richMarkdown?: boolean;
  className?: string;
}

const TAMIL_REGEX = /[\u0B80-\u0BFF]/;

function renderLatexToHtml(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
    });
  } catch {
    return displayMode ? `$$${tex}$$` : `$${tex}$`;
  }
}

function renderInlineFormatting(text: string, keyPrefix: string): React.ReactNode[] {
  // Tokenize display math ($$...$$, \[...\]), inline math ($...$, \(...\)), bold (**...**), italic (_..._ or *...*), inline code (`...`)
  const tokenRegex =
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$(?!\s)([^$\n]+?)(?<!\s)\$|\\\([\s\S]+?\\\)|\*\*[^*\n]+\*\*|`[^`\n]+`|\*[^*\n]+\*|(?<!\w)_[^_\n]+_(?!\w))/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${partIdx++}`;

    if (token.startsWith('$$') && token.endsWith('$$')) {
      const tex = token.slice(2, -2);
      nodes.push(
        <span
          key={key}
          className="block my-2 overflow-x-auto text-center"
          dangerouslySetInnerHTML={{ __html: renderLatexToHtml(tex, true) }}
        />
      );
    } else if (token.startsWith('\\[') && token.endsWith('\\]')) {
      const tex = token.slice(2, -2);
      nodes.push(
        <span
          key={key}
          className="block my-2 overflow-x-auto text-center"
          dangerouslySetInnerHTML={{ __html: renderLatexToHtml(tex, true) }}
        />
      );
    } else if (token.startsWith('\\(') && token.endsWith('\\)')) {
      const tex = token.slice(2, -2);
      nodes.push(
        <span
          key={key}
          className="inline-block align-middle"
          dangerouslySetInnerHTML={{ __html: renderLatexToHtml(tex, false) }}
        />
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const tex = token.slice(1, -1);
      nodes.push(
        <span
          key={key}
          className="inline-block align-middle"
          dangerouslySetInnerHTML={{ __html: renderLatexToHtml(tex, false) }}
        />
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-slate-900">
          {renderInlineFormatting(token.slice(2, -2), `${key}-b`)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-brand-800"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (
      (token.startsWith('*') && token.endsWith('*')) ||
      (token.startsWith('_') && token.endsWith('_'))
    ) {
      nodes.push(
        <em key={key} className="italic text-slate-700">
          {token.slice(1, -1)}
        </em>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({
  content,
  isTamil = false,
  richMarkdown = true,
  className = '',
}) => {
  const hasTamil = isTamil || TAMIL_REGEX.test(content);

  const rendered = useMemo(() => {
    if (!content) return null;

    // Split on display math blocks first so multiline $$...$$ stays intact
    const segments = content.split(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/g);

    return segments.map((segment, segIdx) => {
      if (!segment) return null;

      if (
        (segment.startsWith('$$') && segment.endsWith('$$')) ||
        (segment.startsWith('\\[') && segment.endsWith('\\]'))
      ) {
        const tex = segment.slice(2, -2);
        return (
          <div
            key={`seg-${segIdx}`}
            className="my-2 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: renderLatexToHtml(tex, true) }}
          />
        );
      }

      const lines = segment.split('\n');
      return (
        <div key={`seg-${segIdx}`} className="space-y-1">
          {lines.map((line, lineIdx) => {
            const trimmed = line.trim();
            if (!trimmed) {
              return <div key={`ln-${lineIdx}`} className="h-2" />;
            }

            if (richMarkdown) {
              if (trimmed.startsWith('#### ')) {
                return (
                  <h4
                    key={`ln-${lineIdx}`}
                    className="pt-2 text-sm font-bold text-brand-800"
                  >
                    {renderInlineFormatting(trimmed.slice(5), `h4-${segIdx}-${lineIdx}`)}
                  </h4>
                );
              }
              if (trimmed.startsWith('### ')) {
                return (
                  <h3
                    key={`ln-${lineIdx}`}
                    className="pt-1 text-base font-bold text-slate-900"
                  >
                    {renderInlineFormatting(trimmed.slice(4), `h3-${segIdx}-${lineIdx}`)}
                  </h3>
                );
              }
              if (trimmed.startsWith('> ')) {
                return (
                  <blockquote
                    key={`ln-${lineIdx}`}
                    className="my-2 rounded-r-lg border-l-4 border-brand-300 bg-brand-50/70 px-3 py-2 text-xs text-slate-700"
                  >
                    {renderInlineFormatting(trimmed.slice(2), `bq-${segIdx}-${lineIdx}`)}
                  </blockquote>
                );
              }
              if (/^[-•]\s+/.test(trimmed)) {
                return (
                  <div key={`ln-${lineIdx}`} className="flex items-start gap-2 pl-1">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span className="flex-1">
                      {renderInlineFormatting(
                        trimmed.replace(/^[-•]\s+/, ''),
                        `li-${segIdx}-${lineIdx}`
                      )}
                    </span>
                  </div>
                );
              }
            }

            return (
              <p key={`ln-${lineIdx}`} className="leading-relaxed">
                {renderInlineFormatting(line, `p-${segIdx}-${lineIdx}`)}
              </p>
            );
          })}
        </div>
      );
    });
  }, [content, richMarkdown]);

  return (
    <div
      className={`${hasTamil ? 'font-tamil-strict' : ''} ${className}`}
      lang={hasTamil ? 'ta' : undefined}
    >
      {rendered}
    </div>
  );
};
