/**
 * Tests for PaywallModal component
 */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { PaywallModal } from '../billing/PaywallModal';

const mockCreateCheckoutSession = jest.fn();

jest.mock('../../services/billing', () => ({
  billingAPI: {
    createCheckoutSession: (...args: any[]) => mockCreateCheckoutSession(...args),
  },
}));

const assignMock = jest.fn();
const originalLocation = window.location;

beforeAll(() => {
  delete (window as any).location;
  (window as any).location = { ...originalLocation, assign: assignMock };
});

afterAll(() => {
  (window as any).location = originalLocation;
});

beforeEach(() => {
  jest.clearAllMocks();
});

test('renders offer copy when open', () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  expect(screen.getByText('$499')).toBeInTheDocument();
  expect(screen.getByText(/two monthly payments of \$99/i)).toBeInTheDocument();
  expect(screen.getByText(/60-day money-back guarantee/i)).toBeInTheDocument();
  expect(screen.getByText(/guided session/i)).toBeInTheDocument();
});

test('title states the download gate, not drafting', () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  expect(
    screen.getByText('Download your motion, ready to file')
  ).toBeInTheDocument();
  expect(screen.queryByText(/unlock motion drafting/i)).not.toBeInTheDocument();
});

test('clarifies the guarantee is a refund promise, not an outcome promise', () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  const clarification = screen.getByText(
    'To be clear: this is a refund promise. No one can guarantee what a judge decides — walk away from anyone who says otherwise.'
  );
  const guarantee = screen.getByText(/60-day money-back guarantee/i);
  expect(
    guarantee.compareDocumentPosition(clarification) &
      Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});

test('bullets describe what $499 buys under preview-before-pay', () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  expect(
    screen.getByText(/clean, filing-ready PDF — no watermark/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(/county filing checklist and next steps/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(/drafting and preview stay free — pay only to file/i)
  ).toBeInTheDocument();
  expect(
    screen.queryByText(/AI-drafted, court-ready motions/i)
  ).not.toBeInTheDocument();
  expect(
    screen.queryByText(/intake, gameplan, and evidence tools stay free/i)
  ).not.toBeInTheDocument();
  // Installment plan: no open-ended subscription, so no "cancel anytime"
  expect(screen.queryByText(/cancel anytime/i)).not.toBeInTheDocument();
  expect(
    screen.getByText(/billing ends by itself after the third payment/i)
  ).toBeInTheDocument();
});

test('renders nothing when closed', () => {
  const { container } = render(
    <PaywallModal isOpen={false} onClose={jest.fn()} returnTo="/dashboard" />
  );
  expect(container).toBeEmptyDOMElement();
});

test('subscribe requests checkout session with returnTo and redirects', async () => {
  mockCreateCheckoutSession.mockResolvedValueOnce({ url: 'https://checkout.stripe.com/x' });

  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/motion/1/preview" />);
  fireEvent.click(screen.getByRole('button', { name: /get started — \$499 today/i }));

  await waitFor(() => {
    expect(mockCreateCheckoutSession).toHaveBeenCalledWith('/motion/1/preview');
    expect(assignMock).toHaveBeenCalledWith('https://checkout.stripe.com/x');
  });
});

test('shows error when checkout session fails', async () => {
  mockCreateCheckoutSession.mockRejectedValueOnce(new Error('network'));

  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);
  fireEvent.click(screen.getByRole('button', { name: /get started — \$499 today/i }));

  expect(await screen.findByText(/couldn't start checkout/i)).toBeInTheDocument();
  expect(assignMock).not.toHaveBeenCalled();
});

test('close button calls onClose', () => {
  const onClose = jest.fn();
  render(<PaywallModal isOpen onClose={onClose} returnTo="/dashboard" />);

  fireEvent.click(screen.getByRole('button', { name: /not now/i }));
  expect(onClose).toHaveBeenCalled();
});

test('renders as a labelled modal dialog', () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  const dialog = screen.getByRole('dialog', { name: /download your motion, ready to file/i });
  expect(dialog).toHaveAttribute('aria-modal', 'true');
});

test('Escape closes the modal', async () => {
  const onClose = jest.fn();
  render(<PaywallModal isOpen onClose={onClose} returnTo="/dashboard" />);

  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  await waitFor(() => expect(onClose).toHaveBeenCalled());
});

test('focus moves inside the dialog on open', async () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  const dialog = screen.getByRole('dialog');
  await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
});

test('states the installment structure before the Stripe handoff', () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  expect(screen.getByText(/today: \$499/i)).toBeInTheDocument();
  expect(screen.getByText(/\$697 total/i)).toBeInTheDocument();
  expect(screen.getByText(/billing stops automatically/i)).toBeInTheDocument();
});

test('guarantee is the lead line above the price', () => {
  render(<PaywallModal isOpen onClose={jest.fn()} returnTo="/dashboard" />);

  const guarantee = screen.getByText(/60-day money-back guarantee/i);
  const price = screen.getByText('$499');
  expect(
    guarantee.compareDocumentPosition(price) & Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});
