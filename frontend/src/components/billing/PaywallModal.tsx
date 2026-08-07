import React, { useState } from 'react';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { billingAPI } from '../../services/billing';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  returnTo: string;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({ isOpen, onClose, returnTo }) => {
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState('');

  const subscribe = async () => {
    setError('');
    setRedirecting(true);
    try {
      const { url } = await billingAPI.createCheckoutSession(returnTo);
      window.location.assign(url);
    } catch {
      setError("We couldn't start checkout. Please try again.");
      setRedirecting(false);
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-gray-900 bg-opacity-50" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          <DialogTitle className="text-xl font-semibold text-gray-900">
            Download your motion, ready to file
          </DialogTitle>
          <p className="mt-2 text-sm font-semibold text-emerald-700">
            60-day money-back guarantee — no questions asked
          </p>
          <p className="mt-1 text-xs text-gray-500">
            To be clear: this is a refund promise. No one can guarantee what a
            judge decides — walk away from anyone who says otherwise.
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900">$499</p>
          <p className="text-sm text-gray-600">
            Today: $499. Then two monthly payments of $99 — $697 total, and
            billing stops automatically. Your access stays on.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>✓ Download your clean, filing-ready PDF — no watermark</li>
            <li>✓ County filing checklist and next steps</li>
            <li>✓ Includes a 1-on-1 guided session to walk through the process together</li>
            <li>✓ Drafting and preview stay free — pay only to file</li>
            <li>✓ Billing ends by itself after the third payment — access stays on</li>
          </ul>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <div className="mt-6 flex flex-col gap-2">
            <button
              onClick={subscribe}
              disabled={redirecting}
              className="w-full px-4 py-2 rounded-md text-white bg-primary-600 hover:bg-primary-700 font-medium disabled:opacity-50"
            >
              {redirecting ? 'Opening secure checkout…' : 'Get started — $499 today'}
            </button>
            <button
              onClick={onClose}
              className="w-full px-4 py-2 rounded-md text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 font-medium"
            >
              Not now
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Secure payment by Stripe. You'll be redirected to complete your purchase.
          </p>
        </DialogPanel>
      </div>
    </Dialog>
  );
};
