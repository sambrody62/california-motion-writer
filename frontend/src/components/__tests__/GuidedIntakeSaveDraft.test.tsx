/**
 * GuidedIntake saveDraft payloads: each step saves only its own non-blank
 * answers. RHF v7 retains earlier steps' values in the store, and sending
 * them re-registered (often blank) is the upstream cause of the
 * draft-poisoning family — the backend replaces question_data wholesale.
 */
import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { GuidedIntake } from '../motion/GuidedIntake';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useParams: () => ({ motionType: 'FL_300', formType: undefined }),
  useLocation: () => ({ state: null, pathname: '/' }),
}));

jest.mock('../../services/servedMotionApi', () => ({
  servedMotionAPI: { parse: jest.fn() },
}));

jest.mock('../../types/forms', () => ({
  FORM_METADATA: { FL_300: { name: 'Request for Order', id: 'FL-300' } },
  FORM_TYPES: { FL_300: 'FL_300' },
  FormType: {},
}));

const STEP_1 = {
  step_number: 1,
  step_name: 'Case Information',
  description: 'Basic case info',
  questions: [{ id: 'party_name', type: 'text', label: 'Your Name', required: true }],
  total_steps: 2,
};

const STEP_2 = {
  step_number: 2,
  step_name: 'Facts',
  description: 'What happened',
  questions: [{ id: 'facts_summary', type: 'text', label: 'Describe the events', required: true }],
  total_steps: 2,
};

const mockGetProfile = jest.fn();
const mockCreate = jest.fn();
const mockSaveDraft = jest.fn();
const mockGetDrafts = jest.fn();
const mockProcessWithLLM = jest.fn();
const mockGetQuestions = jest.fn();
const mockEvaluateCondition = jest.fn();

jest.mock('../../services/api', () => ({
  profileAPI: {
    getProfile: (...args: any[]) => mockGetProfile(...args),
  },
  motionAPI: {
    create: (...args: any[]) => mockCreate(...args),
    saveDraft: (...args: any[]) => mockSaveDraft(...args),
    getDrafts: (...args: any[]) => mockGetDrafts(...args),
    processWithLLM: (...args: any[]) => mockProcessWithLLM(...args),
  },
  intakeAPI: {
    getQuestions: (...args: any[]) => mockGetQuestions(...args),
    evaluateCondition: (...args: any[]) => mockEvaluateCondition(...args),
  },
}));

jest.mock('../../services/billing', () => ({
  billingAPI: {
    createCheckoutSession: jest.fn(),
  },
  isPaywallError: () => false,
}));

const renderWithRouter = () => render(<BrowserRouter><GuidedIntake /></BrowserRouter>);

describe('GuidedIntake per-step saveDraft payloads', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreate.mockResolvedValue({ id: 'motion-123' });
    mockGetDrafts.mockResolvedValue([]);
    mockSaveDraft.mockResolvedValue({ success: true });
    mockGetQuestions.mockImplementation((_form: string, step: number) =>
      Promise.resolve({ data: step === 2 ? STEP_2 : STEP_1 })
    );
    mockEvaluateCondition.mockResolvedValue({ data: { result: true } });
    mockGetProfile.mockResolvedValue(null);
    mockProcessWithLLM.mockResolvedValue({ success: true });
  });

  test('each step saves only its own answers', async () => {
    renderWithRouter();

    const nameInput = await screen.findByLabelText(/Your Name/i);
    fireEvent.change(nameInput, { target: { value: 'Jane Doe' } });
    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    const factsInput = await screen.findByLabelText(/Describe the events/i);
    fireEvent.change(factsInput, { target: { value: 'He missed pickup twice.' } });
    fireEvent.click(screen.getByRole('button', { name: /complete/i }));

    await waitFor(() => expect(mockSaveDraft).toHaveBeenCalledTimes(2));

    expect(mockSaveDraft.mock.calls[0][1].question_data).toEqual({
      party_name: 'Jane Doe',
    });
    // Step 2's payload must not carry step 1's retained value
    expect(mockSaveDraft.mock.calls[1][1].question_data).toEqual({
      facts_summary: 'He missed pickup twice.',
    });
  });
});
