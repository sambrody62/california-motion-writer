/**
 * GuidedIntake LLM failure handling: drafting is free, so there is no paywall
 * at process-motion. ANY processWithLLM failure (including a legacy 402) takes
 * the llmFailed fallback to preview — no paywall modal or banner ever appears.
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

const MOCK_STEP_DATA = {
  step_number: 1,
  step_name: 'Case Information',
  description: 'Basic case info',
  questions: [{ id: 'party_name', type: 'text', label: 'Your Name', required: true }],
  total_steps: 1,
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

const renderWithRouter = () => render(<BrowserRouter><GuidedIntake /></BrowserRouter>);

const submitFinalStep = async () => {
  const input = await screen.findByLabelText(/Your Name/i);
  fireEvent.change(input, { target: { value: 'Jane Doe' } });
  fireEvent.click(screen.getByRole('button', { name: /complete/i }));
};

describe('GuidedIntake LLM failure fallback', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreate.mockResolvedValue({ id: 'motion-123' });
    mockGetDrafts.mockResolvedValue([]);
    mockSaveDraft.mockResolvedValue({ success: true });
    mockGetQuestions.mockResolvedValue({ data: MOCK_STEP_DATA });
    mockEvaluateCondition.mockResolvedValue({ data: { result: true } });
    mockGetProfile.mockResolvedValue(null);
  });

  test('a 402 takes the llmFailed fallback to preview with no paywall', async () => {
    mockProcessWithLLM.mockRejectedValue({ response: { status: 402 } });
    renderWithRouter();
    await submitFinalStep();

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/motion/motion-123/preview', {
        state: { llmFailed: true },
      });
    });
    expect(screen.queryByText(/60-day money-back guarantee/i)).toBeNull();
    expect(screen.queryByText(/subscription is needed/i)).toBeNull();
  });

  test('any other error takes the llmFailed fallback to preview with no paywall', async () => {
    mockProcessWithLLM.mockRejectedValue(new Error('llm exploded'));
    renderWithRouter();
    await submitFinalStep();

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/motion/motion-123/preview', {
        state: { llmFailed: true },
      });
    });
    expect(screen.queryByText(/60-day money-back guarantee/i)).toBeNull();
    expect(screen.queryByText(/subscription is needed/i)).toBeNull();
  });
});
