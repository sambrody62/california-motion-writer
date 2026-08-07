import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ActionMenu } from '../case/ActionMenu';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

beforeEach(() => {
  mockNavigate.mockClear();
});

describe('ActionMenu', () => {
  it('renders every situation card', () => {
    render(<ActionMenu />);
    expect(
      screen.getByRole('heading', { name: /Someone isn't following a court order/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /change custody, visitation, or support/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /served papers and need to respond/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /protection right now/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /prove I served papers/i })
    ).toBeInTheDocument();
  });

  it('navigates to the enforcement flow', () => {
    render(<ActionMenu />);
    fireEvent.click(screen.getByRole('button', { name: /Prepare enforcement forms/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/violation/intake');
  });

  it('navigates to the FL-300 guided flow from the not-following-order card', () => {
    render(<ActionMenu />);
    fireEvent.click(screen.getByRole('button', { name: /Prepare a change request/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/form/guided/FL-300');
  });

  it('navigates to the FL-300 guided flow from the change-orders card', () => {
    render(<ActionMenu />);
    fireEvent.click(screen.getByRole('button', { name: /Prepare a Request for Order/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/form/guided/FL-300');
  });

  it('navigates to the FL-320 guided flow', () => {
    render(<ActionMenu />);
    fireEvent.click(screen.getByRole('button', { name: /Prepare a Response/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/motion/guided/FL-320');
  });

  it('navigates to the emergency page', () => {
    render(<ActionMenu />);
    fireEvent.click(screen.getByRole('button', { name: /See emergency options/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/emergency');
  });

  it('navigates to the FL-335 guided flow', () => {
    render(<ActionMenu />);
    fireEvent.click(screen.getByRole('button', { name: /Prepare a Proof of Service/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/form/guided/FL-335');
  });

  it('cites California Courts Self-Help sources on every card', () => {
    render(<ActionMenu />);
    const sourceLinks = screen
      .getAllByRole('link', { name: /California Courts Self-Help/i })
      .map((link) => link.getAttribute('href'));
    // one citation per card minimum; card 2 cites custody and support sections
    expect(sourceLinks.length).toBeGreaterThanOrEqual(5);
    sourceLinks.forEach((href) => {
      expect(href).toMatch(/^https:\/\/selfhelp\.courts\.ca\.gov/);
    });
  });

  it('states that the user makes the decisions', () => {
    render(<ActionMenu />);
    expect(screen.getByText(/you make all the decisions/i)).toBeInTheDocument();
  });

  it('never uses advice language', () => {
    const { container } = render(<ActionMenu />);
    const text = container.textContent ?? '';
    expect(text).not.toMatch(/recommend/i);
    expect(text).not.toMatch(/strategy/i);
    expect(text).not.toMatch(/legal advice/i);
    expect(text).not.toMatch(/you should/i);
  });
});
