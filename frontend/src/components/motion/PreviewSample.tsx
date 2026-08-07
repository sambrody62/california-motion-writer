import React from 'react';
import { PreviewSections, MotionDraft } from './PreviewSections';
import { PreviewWatermark } from './PreviewWatermark';

interface PreviewSampleProps {
  drafts: MotionDraft[];
  generatedText: string | null;
  onEditSection: (stepNumber: number) => void;
}

// Declaration-only motions have no section boundary — the opening paragraphs
// stand in for the first section
export const sampleParagraphs = (text: string, count = 2): string =>
  text.split(/\n\n+/).slice(0, count).join('\n\n');

/**
 * Unpaid preview: the motion's opening section, watermarked, followed by a
 * calm panel naming what the full document adds. No lock icons or "UNPAID"
 * framing (C-7 lineage) — the clean PDF stays the backend-gated artifact.
 */
export const PreviewSample: React.FC<PreviewSampleProps> = ({
  drafts,
  generatedText,
  onEditSection,
}) => {
  const remaining = drafts.slice(1).map((draft) => draft.step_name);
  return (
    <div>
      <div className="relative overflow-hidden">
        <PreviewWatermark>
          <PreviewSections
            drafts={drafts.slice(0, 1)}
            generatedText={generatedText ? sampleParagraphs(generatedText) : null}
            onEditSection={onEditSection}
          />
        </PreviewWatermark>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-gray-50"
        />
      </div>
      <div className="mt-4 rounded-md bg-white p-5 shadow">
        {remaining.length > 0 ? (
          <p className="text-sm text-gray-700">
            Your full motion continues with: {remaining.join(', ')}.
          </p>
        ) : (
          <p className="text-sm text-gray-700">This is the opening of your motion.</p>
        )}
        <p className="mt-1 text-sm text-gray-600">
          The complete document appears here after payment — every section,
          ready to review before you file.
        </p>
      </div>
    </div>
  );
};
