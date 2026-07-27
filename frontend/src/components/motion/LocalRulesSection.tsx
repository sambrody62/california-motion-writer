import React from 'react';
import { CountyFilingInfo, LocalRule } from '../../services/county';

interface LocalRulesSectionProps {
  county: string;
  countyInfo: CountyFilingInfo;
  localRules?: LocalRule[];
}

export const LocalRulesSection: React.FC<LocalRulesSectionProps> = ({
  county,
  countyInfo,
  localRules = [],
}) => (
  <div className="mb-6 p-4 bg-amber-50 rounded border border-amber-200">
    <h3 className="text-sm font-semibold text-gray-900 mb-2">Local Rules &amp; Resources</h3>
    <p className="text-sm text-gray-700 mb-2">{countyInfo.local_rules.note}</p>
    <p className="text-sm text-gray-700 mb-2">{countyInfo.e_filing.note}</p>
    <p className="text-sm">
      <a
        href={countyInfo.local_rules.url || countyInfo.court_website}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary-700 hover:text-primary-900 underline"
      >
        {county} County court website
      </a>
    </p>
    {localRules.length > 0 && (
      <details className="mt-3">
        <summary className="text-sm font-semibold text-gray-900 cursor-pointer">
          Family law local rules ({localRules.length})
        </summary>
        <ul className="mt-2 space-y-1">
          {localRules.map((rule) => (
            <li key={rule.rule_number} className="text-sm">
              <a
                href={rule.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-700 hover:text-primary-900 underline"
              >
                Local Rule {rule.rule_number} — {rule.title}
              </a>
            </li>
          ))}
        </ul>
      </details>
    )}
    {!countyInfo.verification.verified && (
      <p className="text-xs text-amber-700 mt-2">
        County details shown here have not been verified against the court's current local
        rules. Always confirm requirements with the court before filing.
      </p>
    )}
  </div>
);
