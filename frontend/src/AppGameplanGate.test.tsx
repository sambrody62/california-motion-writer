/**
 * P23: the AI gameplan flow is gated behind REACT_APP_GAMEPLAN_ENABLED
 * (default off, pending attorney review). Flag off: /case/intake shows the
 * ActionMenu and /case/gameplan redirects to it. Flag on: the original
 * story-intake flow is reachable unchanged.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./contexts/AuthContext', () => ({
  AuthProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useAuth: () => ({
    user: { email: 'test@example.com' },
    loading: false,
    login: jest.fn(),
    register: jest.fn(),
    logout: jest.fn(),
  }),
}));

// HashRouter was removed in react-router-dom v7; provide it as an alias for BrowserRouter
jest.mock('react-router-dom', () => {
  const actual = jest.requireActual('react-router-dom');
  return {
    ...actual,
    HashRouter: actual.BrowserRouter,
  };
});

beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  delete process.env.REACT_APP_GAMEPLAN_ENABLED;
});

afterEach(() => {
  jest.restoreAllMocks();
  delete process.env.REACT_APP_GAMEPLAN_ENABLED;
});

test('flag off: /case/intake renders the ActionMenu, not the story intake', () => {
  window.history.pushState({}, '', '/case/intake');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Choose what you need to do/i })
  ).toBeInTheDocument();
  expect(screen.queryByText(/Tell Us About Your Case/i)).not.toBeInTheDocument();
});

test('flag off: /case/gameplan redirects to the ActionMenu', () => {
  window.history.pushState({}, '', '/case/gameplan');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Choose what you need to do/i })
  ).toBeInTheDocument();
});

test('flag on: /case/intake renders the original story intake', () => {
  process.env.REACT_APP_GAMEPLAN_ENABLED = 'true';
  window.history.pushState({}, '', '/case/intake');
  render(<App />);
  expect(screen.getByText(/Tell Us About Your Case/i)).toBeInTheDocument();
});
