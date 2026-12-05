'use client';

import type { CSSProperties } from 'react';
import type { ProseParagraph } from './content';

type ProgressiveTextProps = {
  paragraphs: readonly ProseParagraph[];
  skip?: boolean;
  className?: string;
  startDelay?: number;
  step?: number;
};

export default function ProgressiveText({
  paragraphs,
  skip = false,
  className = '',
  startDelay = 420,
  step = 27,
}: ProgressiveTextProps) {
  let wordIndex = 0;

  return (
    <div className={`lv-prose ${skip ? 'lv-prose--skip' : ''} ${className}`.trim()}>
      {paragraphs.map((paragraph, paragraphIndex) => {
        const words = paragraph.text.trim().split(/\s+/);

        return (
          <p
            key={`${paragraphIndex}-${paragraph.text.slice(0, 16)}`}
            className={`lv-prose-p ${paragraph.tone ? `lv-prose-p--${paragraph.tone}` : ''}`.trim()}
          >
            {words.map((word, index) => {
              const delay = startDelay + wordIndex * step;
              wordIndex += 1;

              return (
                <span
                  key={`${index}-${word}`}
                  className="lv-word"
                  style={{ '--lv-delay': `${delay}ms` } as CSSProperties}
                >
                  {word}
                  {index < words.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
