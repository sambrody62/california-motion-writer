import React, { useEffect, useState } from 'react';
import { billingAPI, BillingStatus } from '../../services/billing';

export const BillingButton: React.FC = () => {
  const [status, setStatus] = useState<BillingStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setStatus(await billingAPI.getStatus());
      } catch {
        // Billing unreachable — render nothing rather than a broken button
      }
    })();
  }, []);

  const open = async (createSession: () => Promise<{ url: string }>) => {
    setError('');
    setBusy(true);
    try {
      const { url } = await createSession();
      window.location.assign(url);
    } catch {
      setError("We couldn't open billing. Please try again.");
      setBusy(false);
    }
  };

  if (!status) return null;

  return (
    <div>
      {status.is_entitled ? (
        <button
          onClick={() => open(() => billingAPI.createPortalSession())}
          disabled={busy}
          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
        >
          {busy ? 'Opening…' : 'Manage billing'}
        </button>
      ) : (
        <button
          onClick={() => open(() => billingAPI.createCheckoutSession('/dashboard'))}
          disabled={busy}
          className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
        >
          {busy ? 'Opening…' : 'Subscribe'}
        </button>
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
