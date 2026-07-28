import React from 'react';
import { CountyFilingInfo } from '../../services/county';

interface ProcessTimelineProps {
  county: string;
  process: CountyFilingInfo['process'];
}

const mediationCallout = (county: string, model: string | null): string | null => {
  if (model === 'recommending') {
    return (
      `Child custody mediation in ${county} County is recommending: the counselor's written ` +
      'recommendation goes to the judge if parents do not agree. Prepare for this appointment ' +
      'as seriously as for the hearing itself.'
    );
  }
  if (model === 'confidential') {
    return (
      `Child custody mediation in ${county} County is confidential: the mediator helps you try ` +
      'to reach an agreement and does not report a recommendation to the judge.'
    );
  }
  return null;
};

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ county, process }) => {
  if (!process.steps.length) {
    return null;
  }
  const callout = mediationCallout(county, process.mediation_model);

  return (
    <div className="mb-6 p-4 bg-gray-50 rounded border border-gray-200">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">
        What happens next in {county} County
      </h3>
      {callout && (
        <p className="text-sm text-gray-700 mb-3 p-3 bg-primary-50 rounded border border-primary-200">
          {callout}
        </p>
      )}
      <ol className="space-y-3">
        {process.steps.map((step) => (
          <li key={step.order} className="flex items-start">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-600 text-white text-xs font-semibold flex items-center justify-center mt-0.5">
              {step.order}
            </span>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">
                {step.title}
                {step.condition === 'custody_visitation' && (
                  <span className="ml-2 text-xs font-normal text-primary-700 bg-primary-50 px-2 py-0.5 rounded">
                    If custody or visitation is requested
                  </span>
                )}
              </p>
              <p className="text-sm text-gray-600">{step.description}</p>
              <p className="text-xs text-gray-500 mt-0.5">{step.timing}</p>
            </div>
          </li>
        ))}
      </ol>
      {!process.verified && (
        <p className="text-xs text-amber-700 mt-3">
          This timeline has not been verified against the court's current procedures. Always
          confirm the process with the court before relying on it.
        </p>
      )}
    </div>
  );
};
