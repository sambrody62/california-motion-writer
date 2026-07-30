/**
 * Tests for MotionPreview component
 */
import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { MotionPreview } from '../motion/MotionPreview';

const mockNavigate = jest.fn();
const mockUseLocation = jest.fn(() => ({ state: null as any, pathname: '/motion/motion-123/preview' }));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useParams: () => ({ motionId: 'motion-123' }),
  useLocation: () => mockUseLocation(),
}));

jest.mock('date-fns', () => ({
  format: (_date: Date, _fmt: string) => 'Jun 10, 2026',
}));

const mockGetMotion = jest.fn();
const mockGetDrafts = jest.fn();
const mockGeneratePDFSync = jest.fn();
const mockGetProfile = jest.fn();

jest.mock('../../services/api', () => ({
  motionAPI: {
    get: (...args: any[]) => mockGetMotion(...args),
    getDrafts: (...args: any[]) => mockGetDrafts(...args),
  },
  documentAPI: {
    generatePDFSync: (...args: any[]) => mockGeneratePDFSync(...args),
  },
  profileAPI: {
    get: (...args: any[]) => mockGetProfile(...args),
  },
}));

const mockGetStatus = jest.fn();

jest.mock('../../services/billing', () => ({
  billingAPI: {
    getStatus: (...args: any[]) => mockGetStatus(...args),
    createCheckoutSession: jest.fn(),
  },
  isPaywallError: (error: any) => error?.response?.status === 402,
}));

const mockGetFilingInfo = jest.fn();
const mockGetLocalRules = jest.fn();

jest.mock('../../services/county', () => ({
  countyAPI: {
    getFilingInfo: (...args: any[]) => mockGetFilingInfo(...args),
    getLocalRules: (...args: any[]) => mockGetLocalRules(...args),
  },
}));

const sanDiegoInfo = {
  name: 'San Diego',
  courthouse: {
    name: 'San Diego Superior Court - Family Court Division (Central Division)',
    address: '1100 Union Street, San Diego, CA 92101',
  },
  additional_courthouses: [],
  filing_fee: { amount: 60, currency: 'USD', disclaimer: 'Verify with your local court.' },
  fee_waiver_form: 'FW-001',
  copies_required: { original: 1, copies: 2 },
  service_deadline: 'Serve at least 16 court days before the hearing.',
  court_website: 'https://www.sdcourt.ca.gov',
  local_rules: { url: null, note: 'Check the Local Rules section.' },
  e_filing: { note: 'Check e-filing requirements.' },
  process: { mediation_model: 'recommending', steps: [], verified: false },
  verification: { verified: false, last_reviewed: null },
};

const createObjectURLMock = jest.fn(() => 'blob:mock-url');
const revokeObjectURLMock = jest.fn();

beforeAll(() => {
  global.URL.createObjectURL = createObjectURLMock;
  global.URL.revokeObjectURL = revokeObjectURLMock;
});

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

const renderWithRouter = (ui: React.ReactElement) =>
  render(<BrowserRouter>{ui}</BrowserRouter>);

describe('MotionPreview', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLocation.mockReturnValue({ state: null, pathname: '/motion/motion-123/preview' });
    mockGetMotion.mockResolvedValue(mockMotion);
    mockGetDrafts.mockResolvedValue(mockDrafts);
    mockGeneratePDFSync.mockResolvedValue(new ArrayBuffer(100));
    mockGetStatus.mockResolvedValue({ status: 'active', is_entitled: true });
    mockGetProfile.mockRejectedValue(new Error('No profile'));
    mockGetFilingInfo.mockRejectedValue({ response: { status: 404 } });
    mockGetLocalRules.mockRejectedValue({ response: { status: 404 } });
  });

  test('renders motion preview with case info', async () => {
    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
      expect(screen.getByText(/FL-2024-001/)).toBeInTheDocument();
    });
  });

  test('download button triggers blob download with correct filename', async () => {
    // Track anchor elements created after rendering
    const createdAnchors: HTMLAnchorElement[] = [];
    const origCreate = document.createElement.bind(document);

    // Temporarily track `a` elements created without preventing real DOM ops
    const createSpy = jest
      .spyOn(document, 'createElement')
      .mockImplementation((tagName: string, ...args: any[]) => {
        const el = origCreate(tagName, ...args);
        if (tagName === 'a') {
          jest.spyOn(el as HTMLAnchorElement, 'click').mockImplementation(() => {});
          createdAnchors.push(el as HTMLAnchorElement);
        }
        return el;
      });

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /Download PDF/i }).length).toBeGreaterThan(0);
    });

    const downloadBtn = screen.getAllByRole('button', { name: /Download PDF/i })[0];
    fireEvent.click(downloadBtn);

    await waitFor(() => {
      expect(mockGeneratePDFSync).toHaveBeenCalledWith('motion-123');
      expect(createObjectURLMock).toHaveBeenCalled();
      expect(createdAnchors.length).toBeGreaterThan(0);
    });

    // Verify filename: {motion_type}-{case_number}.pdf
    const anchor = createdAnchors[0];
    expect(anchor.download).toBe('RFO-FL-2024-001.pdf');

    createSpy.mockRestore();
  });

  test('shows error state with retry button and saved-draft message on PDF failure', async () => {
    mockGeneratePDFSync.mockRejectedValue(new Error('PDF generation failed'));

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    fireEvent.click(screen.getAllByRole('button', { name: /Download PDF/i })[0]);

    await waitFor(() => {
      // Error message mentions the draft is saved server-side
      expect(screen.getByText(/saved|server/i)).toBeInTheDocument();
    });

    // Retry button must appear
    expect(screen.getByRole('button', { name: /Try Again/i })).toBeInTheDocument();
  });

  test('shows LLM failure notice when navigated with llmFailed state', async () => {
    mockUseLocation.mockReturnValue({
      state: { llmFailed: true },
      pathname: '/motion/motion-123/preview',
    });

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(
        screen.getByText(/couldn't polish your wording|own words are legally valid/i)
      ).toBeInTheDocument();
    });
  });

  test('does not show LLM failure notice when no llmFailed state', async () => {
    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    expect(
      screen.queryByText(/couldn't polish your wording/i)
    ).not.toBeInTheDocument();
  });

  test('shows the rewritten-format banner only when drafts have LLM output', async () => {
    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    expect(screen.getByText(/rewritten in proper legal format/i)).toBeInTheDocument();
  });

  test('hides the rewritten-format banner when no draft has LLM output', async () => {
    mockGetDrafts.mockResolvedValue([
      { ...mockDrafts[0], llm_output: null },
    ]);

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    expect(screen.queryByText(/rewritten in proper legal format/i)).not.toBeInTheDocument();
  });

  test('hides the rewritten-format banner when the LLM failed, even with stale output', async () => {
    mockUseLocation.mockReturnValue({
      state: { llmFailed: true },
      pathname: '/motion/motion-123/preview',
    });

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText(/couldn't polish your wording/i)).toBeInTheDocument();
    });

    expect(screen.queryByText(/rewritten in proper legal format/i)).not.toBeInTheDocument();
  });

  test('shows the declaration when a motion has generated_text and no drafts', async () => {
    // Regression for real-LLM finding L14: violation motions store the
    // declaration on generated_text with no drafts — preview showed nothing.
    mockGetMotion.mockResolvedValue({
      ...mockMotion,
      motion_type: 'VIOLATION',
      generated_text: 'I, Rosa Martinez, declare that the order was violated.',
    });
    mockGetDrafts.mockResolvedValue([]);

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /declaration/i })).toBeInTheDocument();
    });
    expect(
      screen.getByText('I, Rosa Martinez, declare that the order was violated.')
    ).toBeInTheDocument();
  });

  test('does not show the declaration card when drafts exist', async () => {
    mockGetMotion.mockResolvedValue({
      ...mockMotion,
      generated_text: 'Stale declaration text',
    });

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    expect(screen.queryByRole('heading', { name: /declaration/i })).not.toBeInTheDocument();
    expect(screen.queryByText('Stale declaration text')).not.toBeInTheDocument();
  });

  test('shows the filing checklist only after the PDF is downloaded', async () => {
    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    expect(screen.queryByRole('heading', { name: /filing checklist/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Download PDF/i })[0]);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /filing checklist/i })).toBeInTheDocument();
    });
  });

  test('shows county-specific checklist when county info loads', async () => {
    mockGetProfile.mockResolvedValue({ county: 'San Diego' });
    mockGetFilingInfo.mockResolvedValue(sanDiegoInfo);

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    fireEvent.click(screen.getAllByRole('button', { name: /Download PDF/i })[0]);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /San Diego County Filing Checklist/i })
      ).toBeInTheDocument();
    });
    expect(mockGetFilingInfo).toHaveBeenCalledWith('San Diego');
    expect(
      screen.getByText(/San Diego Superior Court - Family Court Division/i)
    ).toBeInTheDocument();
  });

  test('shows verified local rules in the checklist when they load', async () => {
    mockGetProfile.mockResolvedValue({ county: 'San Diego' });
    mockGetFilingInfo.mockResolvedValue(sanDiegoInfo);
    mockGetLocalRules.mockResolvedValue([
      { rule_number: '5.1.2', title: 'Family law filings', source_url: 'https://x', effective_date: null },
      { rule_number: '5.2', title: 'Hearing scheduling', source_url: 'https://y', effective_date: null },
    ]);

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    fireEvent.click(screen.getAllByRole('button', { name: /Download PDF/i })[0]);

    await waitFor(() => {
      expect(screen.getByText('Family law local rules (2)')).toBeInTheDocument();
    });
  });

  test('falls back to the generic checklist when the county fetch fails', async () => {
    mockGetProfile.mockResolvedValue({ county: 'Alpine' });
    mockGetFilingInfo.mockRejectedValue({ response: { status: 404 } });

    renderWithRouter(<MotionPreview />);

    await waitFor(() => {
      expect(screen.getByText('Smith v. Smith')).toBeInTheDocument();
    });

    fireEvent.click(screen.getAllByRole('button', { name: /Download PDF/i })[0]);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Generic Filing Checklist/i })).toBeInTheDocument();
    });
  });
});
