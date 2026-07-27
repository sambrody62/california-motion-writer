/**
 * FilingChecklist Component
 * Displays county-specific filing requirements and checklist. County data is
 * fetched from the backend; when unavailable, falls back to a generic checklist.
 */
import React, { useState } from 'react';
import { CountyFilingInfo, LocalRule } from '../../services/county';
import { ChecklistItem } from './ChecklistItem';
import { GenericFilingChecklist } from './GenericFilingChecklist';
import { LocalRulesSection } from './LocalRulesSection';
import { ProcessTimeline } from './ProcessTimeline';

interface FilingChecklistProps {
  county: string;
  motionType: string;
  countyInfo: CountyFilingInfo | null;
  localRules?: LocalRule[];
}

export const FilingChecklist: React.FC<FilingChecklistProps> = ({
  county,
  countyInfo,
  localRules = [],
}) => {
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

  if (!countyInfo?.courthouse) {
    return <GenericFilingChecklist />;
  }

  const countyItems = [
    {
      id: 'check-print',
      label: `Print ${countyInfo.copies_required.original} original + ${countyInfo.copies_required.copies} copies on white 8.5" x 11" paper`,
    },
    { id: 'check-sign', label: 'Sign and date the original and all copies in blue or black ink' },
    {
      id: 'check-fee',
      label: `Prepare filing fee ($${countyInfo.filing_fee.amount}) or Form ${countyInfo.fee_waiver_form} for fee waiver`,
    },
    { id: 'check-address', label: 'Verify courthouse address and clerk hours before filing' },
    {
      id: 'check-serve',
      label:
        'Serve the other party (at least 16 court days before hearing; 21 days if serving by mail)',
    },
    {
      id: 'check-proof',
      label: 'File proof of service (Form FL-335) with the court within 5 days of filing',
    },
    {
      id: 'check-local-rules',
      label: (
        <>Review the {county} County local rules for family law (see Local Rules &amp; Resources above)</>
      ),
    },
  ];

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        {county} County Filing Checklist
      </h2>

      {/* Courthouse Information */}
      <div className="mb-6 p-4 bg-gray-50 rounded border border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-2">Courthouse Information</h3>
        <p className="text-sm font-medium text-gray-900">{countyInfo.courthouse.name}</p>
        <p className="text-sm text-gray-600 mt-1">{countyInfo.courthouse.address}</p>
        {countyInfo.additional_courthouses.length > 0 && (
          <div className="mt-3">
            <p className="text-xs font-semibold text-gray-700 mb-1">Other family law locations in this county:</p>
            <ul className="space-y-1">
              {countyInfo.additional_courthouses.map((court) => (
                <li key={court.name} className="text-xs text-gray-600">
                  {court.name} — {court.address}
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-500 mt-1">
              Confirm which courthouse serves your case before filing.
            </p>
          </div>
        )}
      </div>

      <LocalRulesSection county={county} countyInfo={countyInfo} localRules={localRules} />

      <ProcessTimeline county={county} process={countyInfo.process} />

      {/* Filing Requirements */}
      <div className="mb-6 p-4 bg-primary-50 rounded border border-primary-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Filing Requirements</h3>
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <span className="font-medium">Filing Fee:</span> ${countyInfo.filing_fee.amount}
            <br />
            <span className="text-xs text-gray-600">{countyInfo.filing_fee.disclaimer}</span>
          </p>
          <p>
            <span className="font-medium">Fee Waiver:</span> Form {countyInfo.fee_waiver_form} (if you cannot afford the fee)
          </p>
          <p>
            <span className="font-medium">Copies Required:</span> {countyInfo.copies_required.original} original + {countyInfo.copies_required.copies} copies
          </p>
          <p>
            <span className="font-medium">Service Deadline:</span>{' '}
            <span className="text-gray-600">{countyInfo.service_deadline}</span>
          </p>
        </div>
      </div>

      {/* Filing Checklist */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Filing Checklist</h3>
        {countyItems.map((item, index) => (
          <ChecklistItem
            key={item.id}
            id={item.id}
            label={item.label}
            checked={checkedItems.has(index)}
            onToggle={() => toggleItem(index)}
          />
        ))}
      </div>

      {/* Footer Note */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          This is general information only. Please consult the specific rules and procedures for {county} County Superior Court Family Court Division.
        </p>
      </div>
    </div>
  );
};
