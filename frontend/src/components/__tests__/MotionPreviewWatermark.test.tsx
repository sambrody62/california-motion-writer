/**
 * Watermarked preview for unsubscribed users (C-7 T2).
 * Unentitled: "PREVIEW — not for filing" overlay + quiet beat line + pay CTA
 * that opens the paywall modal. Entitled (or billing status unavailable —
 * fail-open): the preview renders exactly as before, with none of the above.
 */
import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { MotionPreview } from '../motion/MotionPreview';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useParams: () => ({ motionId: 'motion-123' }),
  useLocation: () => ({ state: null, pathname: '/motion/motion-123/preview' }),
}));

jest.mock('date-fns', () => ({
  format: (_date: Date, _fmt: string) => 'Jun 10, 2026',
}));

const mockGetMotion = jest.fn();
const mockGetDrafts = jest.fn();
const mockGetProfile = jest.fn();
const mockGetStatus = jest.fn();
const mockCreateCheckoutSession = jest.fn();

jest.mock('../../services/api', () => ({
  motionAPI: {
    get: (...args: any[]) => mockGetMotion(...args),
    getDrafts: (...args: any[]) => mockGetDrafts(...args),
  },
  documentAPI: {
    generatePDFSync: jest.fn(),
  },
  profileAPI: {
    get: (...args: any[]) => mockGetProfile(...args),
  },
}));

jest.mock('../../services/billing', () => ({
  billingAPI: {
    getStatus: (...args: any[]) => mockGetStatus(...args),
    createCheckoutSession: (...args: any[]) => mockCreateCheckoutSession(...args),
  },
  isPaywallError: (error: any) => error?.response?.status === 402,
}));

const WATERMARK = 'PREVIEW — not for filing';
const BEAT_LINE = "Here's how your motion begins — in your words.";

const mockMotion = {
  id: 'motion-123',
  motion_type: 'RFO',
  case_caption: 'Smith v. Smith',
  case_number: 'FL-2024-001',
  filing_date: '',
  hearing_date: '',
  hearing_time: '',
  status: 'complete',
};

const mockDrafts = [
  {
    id: 'draft-1',
    step_number: 1,
    step_name: 'Case Information',
    question_data: { party_name: 'Jane' },
    llm_output: 'Petitioner Jane respectfully requests...',
    created_at: '2024-01-01T00:00:00Z',
  },
];

const renderPreview = () =>
  render(
    <BrowserRouter>
      <MotionPreview />
    </BrowserRouter>
  );

const awaitLoaded = async () => {
  await waitFor(() => {
    expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
  });
};

describe('MotionPreview watermark (unsubscribed preview)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetMotion.mockResolvedValue(mockMotion);
    mockGetDrafts.mockResolvedValue(mockDrafts);
    mockGetProfile.mockRejectedValue(new Error('No profile'));
  });

  test('unentitled: watermark, beat line, and pay CTA are shown', async () => {
    mockGetStatus.mockResolvedValue({ status: null, is_entitled: false });

    renderPreview();
    await awaitLoaded();

    await waitFor(() => {
      expect(screen.getAllByText(WATERMARK).length).toBeGreaterThan(0);
    });
    expect(screen.getByText(BEAT_LINE)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /get started — \$499 today/i })
    ).toBeInTheDocument();
    // The motion text itself stays readable under the overlay
    expect(
      screen.getByText('Petitioner Jane respectfully requests...')
    ).toBeInTheDocument();
  });

  test('unentitled: watermark layer is aria-hidden so screen readers skip it', async () => {
    mockGetStatus.mockResolvedValue({ status: null, is_entitled: false });

    renderPreview();
    await awaitLoaded();

    const marks = await screen.findAllByText(WATERMARK);
    marks.forEach((mark) => {
      expect(mark.closest('[aria-hidden="true"]')).not.toBeNull();
    });
  });

  test('unentitled: pay CTA opens the paywall modal', async () => {
    mockGetStatus.mockResolvedValue({ status: null, is_entitled: false });

    renderPreview();
    await awaitLoaded();

    fireEvent.click(
      await screen.findByRole('button', { name: /get started — \$499 today/i })
    );

    expect(
      await screen.findByText(/60-day money-back guarantee/i)
    ).toBeInTheDocument();
  });

  test('entitled: no watermark, beat line, or CTA', async () => {
    mockGetStatus.mockResolvedValue({ status: 'active', is_entitled: true });

    renderPreview();
    await awaitLoaded();
    await waitFor(() => {
      expect(mockGetStatus).toHaveBeenCalled();
    });

    expect(screen.queryByText(WATERMARK)).not.toBeInTheDocument();
    expect(screen.queryByText(BEAT_LINE)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /get started — \$499 today/i })
    ).not.toBeInTheDocument();
  });

  test('billing status failure fails open — no watermark for anyone', async () => {
    mockGetStatus.mockRejectedValue(new Error('billing down'));

    renderPreview();
    await awaitLoaded();
    await waitFor(() => {
      expect(mockGetStatus).toHaveBeenCalled();
    });

    expect(screen.queryByText(WATERMARK)).not.toBeInTheDocument();
    expect(screen.queryByText(BEAT_LINE)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /get started — \$499 today/i })
    ).not.toBeInTheDocument();
  });
});
