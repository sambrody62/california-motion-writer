import React from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/20/solid';

interface PaywallBannerProps {
  onSubscribe: () => void;
}

export const PaywallBanner: React.FC<PaywallBannerProps> = ({ onSubscribe }) => (
  <div className="mb-6 flex items-start gap-3 rounded-md border border-amber-300 bg-amber-50 p-4">
    <ExclamationTriangleIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-500" aria-hidden="true" />
    <div className="flex-1">
      <p className="text-sm text-amber-800">
        A subscription is needed to draft and export this motion. Your answers are saved.
      </p>
      <button
        onClick={onSubscribe}
        className="mt-2 text-sm font-semibold text-primary-700 hover:text-primary-900 underline"
      >
        Subscribe to continue
      </button>
    </div>
  </div>
);
