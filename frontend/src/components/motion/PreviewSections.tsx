import React from 'react';
import { MotionPreviewDeclaration } from './MotionPreviewDeclaration';

export interface MotionDraft {
  step_number: number;
  step_name: string;
  question_data: any;
  llm_output: string | null;
  is_complete?: boolean;
}

interface PreviewSectionsProps {
  drafts: MotionDraft[];
  generatedText: string | null;
  onEditSection: (stepNumber: number) => void;
}

/**
 * The draft-content area of the motion preview: the declaration card (for
 * motions with generated_text and no drafts) plus each per-step section.
 * Extracted from MotionPreview so the watermark can wrap exactly this block.
 */
export const PreviewSections: React.FC<PreviewSectionsProps> = ({
  drafts,
  generatedText,
  onEditSection,
}) => (
  <div className="space-y-6">
    {drafts.length === 0 && generatedText && (
      <MotionPreviewDeclaration text={generatedText} />
    )}
    {drafts.map((draft) => (
      <div key={draft.step_number} className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">
              {draft.step_name}
            </h3>
            <button
              onClick={() => onEditSection(draft.step_number)}
              className="text-sm text-primary-600 hover:text-primary-500"
            >
              Edit
            </button>
          </div>
        </div>
        <div className="px-6 py-4">
          {draft.llm_output ? (
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700">
                {draft.llm_output}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-sm font-medium text-gray-500">Original Answers:</div>
              {Object.entries(draft.question_data).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm font-medium text-gray-600">
                    {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}:
                  </span>
                  <span className="text-sm text-gray-900">
                    {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
);
