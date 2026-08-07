/**
 * Sample-only preview for unpaid users: the motion's opening section renders
 * watermarked; later sections are named but not shown. Calm framing — no lock
 * icons or "UNPAID" language. Entitled users (and billing-status failures,
 * which fail open) see the full document with no sample panel.
 */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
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

const twoDrafts = [
  {
    id: 'draft-1',
    step_number: 1,
    step_name: 'Case Information',
    question_data: { party_name: 'Jane' },
    llm_output: 'Petitioner Jane respectfully requests...',
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: 'draft-2',
    step_number: 2,
    step_name: 'Declaration of Facts',
    question_data: { facts: 'On June 1...' },
    llm_output: 'On June 1, the responding party failed to...',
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

describe('MotionPreview sample (unpaid users see only the opening)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetMotion.mockResolvedValue(mockMotion);
    mockGetDrafts.mockResolvedValue(twoDrafts);
    mockGetProfile.mockRejectedValue(new Error('No profile'));
  });

  test('unentitled: first section watermarked, later sections named but not shown', async () => {
    mockGetStatus.mockResolvedValue({ status: null, is_entitled: false });

    renderPreview();
    await awaitLoaded();

    await waitFor(() => {
      expect(screen.getAllByText(WATERMARK).length).toBeGreaterThan(0);
    });
    // Opening section is readable
    expect(
      screen.getByText('Petitioner Jane respectfully requests...')
    ).toBeInTheDocument();
    // Second section's text is NOT rendered — only its name, in the panel
    expect(
      screen.queryByText('On June 1, the responding party failed to...')
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/your full motion continues with/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Declaration of Facts/)).toBeInTheDocument();
    // Calm framing — no locked/unpaid language anywhere
    expect(screen.queryByText(/unpaid/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/locked/i)).not.toBeInTheDocument();
    // The pay CTA still follows the sample
    expect(
      screen.getByRole('button', { name: /get started — \$499 today/i })
    ).toBeInTheDocument();
  });

  test('unentitled declaration-only motion: only the opening paragraphs render', async () => {
    mockGetStatus.mockResolvedValue({ status: null, is_entitled: false });
    mockGetDrafts.mockResolvedValue([]);
    mockGetMotion.mockResolvedValue({
      ...mockMotion,
      generated_text: 'First paragraph.\n\nSecond paragraph.\n\nThird paragraph.',
    });

    renderPreview();
    await awaitLoaded();

    expect(await screen.findByText(/First paragraph\./)).toBeInTheDocument();
    expect(screen.queryByText(/Third paragraph\./)).not.toBeInTheDocument();
  });

  test('entitled: full document, no sample panel', async () => {
    mockGetStatus.mockResolvedValue({ status: 'active', is_entitled: true });

    renderPreview();
    await awaitLoaded();
    await waitFor(() => {
      expect(mockGetStatus).toHaveBeenCalled();
    });

    expect(
      screen.getByText('On June 1, the responding party failed to...')
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/your full motion continues with/i)
    ).not.toBeInTheDocument();
  });

  test('billing failure fails open: full document, no sample panel', async () => {
    mockGetStatus.mockRejectedValue(new Error('billing down'));

    renderPreview();
    await awaitLoaded();
    await waitFor(() => {
      expect(mockGetStatus).toHaveBeenCalled();
    });

    expect(
      screen.getByText('On June 1, the responding party failed to...')
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/your full motion continues with/i)
    ).not.toBeInTheDocument();
  });
});
