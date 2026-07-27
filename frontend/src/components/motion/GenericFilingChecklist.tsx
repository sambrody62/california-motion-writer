import React, { useState } from 'react';
import { ChecklistItem } from './ChecklistItem';

const GENERIC_ITEMS = [
  { id: 'generic-print', label: 'Print copies of your motion (original + 2 copies)' },
  { id: 'generic-sign', label: 'Sign and date the original and all copies' },
  { id: 'generic-fee', label: 'Determine filing fee or apply for fee waiver (Form FW-001)' },
  { id: 'generic-address', label: 'Locate your courthouse address and filing clerk hours' },
  {
    id: 'generic-serve',
    label: 'Serve a copy on the other party (at least 16 court days before hearing)',
  },
  { id: 'generic-proof', label: 'File proof of service (Form FL-335) with the court' },
  {
    id: 'generic-local-rules',
    label:
      "Review your county's local rules for family law — local rules may require additional local forms, cover sheets, or specific hearing scheduling steps",
  },
];

export const GenericFilingChecklist: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Generic Filing Checklist</h2>
      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-4">
        <p className="text-sm text-amber-700">
          This is a generic filing checklist. Please verify the specific requirements with your local court.
          Visit the <a
            href="https://selfhelp.courts.ca.gov"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-800 hover:text-amber-900 underline"
          >
            California Court self-help center
          </a> for county-specific information.
        </p>
      </div>

      <div className="space-y-3">
        {GENERIC_ITEMS.map((item, index) => (
          <ChecklistItem
            key={item.id}
            id={item.id}
            label={item.label}
            checked={checkedItems.has(index)}
            onToggle={() => toggleItem(index)}
          />
        ))}
      </div>
    </div>
  );
};
