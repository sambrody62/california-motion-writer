import React from 'react';

interface PreviewPayCtaProps {
  onSubscribe: () => void;
}

/**
 * Calm pay block under the watermarked preview (C-7): states exactly what
 * $499 buys, then hands off to the existing paywall modal. Amber/white card
 * matching the PaywallBanner idiom — no urgency or locked framing.
 */
export const PreviewPayCta: React.FC<PreviewPayCtaProps> = ({ onSubscribe }) => (
  <div className="mt-6 rounded-md border border-amber-300 bg-amber-50 p-5">
    <h3 className="text-base font-semibold text-amber-900">
      When you're ready to file, it's $499 today — then two monthly payments
      of $99. $697 total, then billing stops.
    </h3>
    <ul className="mt-3 space-y-1.5 text-sm text-amber-800">
      <li>✓ A clean, filing-ready PDF download — no watermark</li>
      <li>✓ Your county's filing checklist</li>
      <li>✓ A 1-on-1 guided session to walk through filing together</li>
    </ul>
    <button
      onClick={onSubscribe}
      className="mt-4 inline-flex items-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700"
    >
      Get started — $499 today
    </button>
  </div>
);
