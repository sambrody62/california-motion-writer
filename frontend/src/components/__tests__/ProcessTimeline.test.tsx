/**
 * Tests for ProcessTimeline component
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ProcessTimeline } from '../motion/ProcessTimeline';
import { CountyFilingInfo } from '../../services/county';

const steps = [
  {
    order: 1,
    title: 'File your Request for Order (FL-300)',
    description: 'File your motion at the clerk\'s office.',
    timing: 'Start of the process',
    condition: null,
    sources: ['https://selfhelp.courts.ca.gov'],
  },
  {
    order: 2,
    title: 'Serve the other party and file proof of service',
    description: 'Someone 18 or older delivers the filed papers.',
    timing: 'At least 16 court days before the hearing',
    condition: null,
    sources: ['https://selfhelp.courts.ca.gov'],
  },
  {
    order: 3,
    title: 'Child custody mediation / counseling',
    description: 'The counselor\'s written recommendation goes to the judge.',
    timing: 'Before your hearing',
    condition: 'custody_visitation',
    sources: ['https://www.sdcourt.ca.gov'],
  },
];

const process: CountyFilingInfo['process'] = {
  mediation_model: 'recommending',
  steps,
  verified: false,
};

describe('ProcessTimeline', () => {
  test('renders steps in order with titles and timing', () => {
    render(<ProcessTimeline county="San Diego" process={process} />);

    expect(screen.getByRole('heading', { name: /What happens next in San Diego County/i })).toBeInTheDocument();
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent(/File your Request for Order/);
    expect(items[1]).toHaveTextContent(/Serve the other party/);
    expect(items[2]).toHaveTextContent(/mediation/i);
    expect(screen.getByText(/Start of the process/i)).toBeInTheDocument();
  });

  test('labels conditional steps', () => {
    render(<ProcessTimeline county="San Diego" process={process} />);

    expect(screen.getByText(/If custody or visitation is requested/i)).toBeInTheDocument();
  });

  test('shows recommending mediation callout', () => {
    render(<ProcessTimeline county="San Diego" process={process} />);

    expect(
      screen.getByText(/recommendation goes to the judge if parents do not agree/i)
    ).toBeInTheDocument();
  });

  test('shows confidential mediation callout', () => {
    render(
      <ProcessTimeline
        county="Los Angeles"
        process={{ ...process, mediation_model: 'confidential' }}
      />
    );

    expect(screen.getByText(/mediation in Los Angeles County is confidential/i)).toBeInTheDocument();
  });

  test('omits mediation callout when model is unknown', () => {
    render(
      <ProcessTimeline county="Somewhere" process={{ ...process, mediation_model: null }} />
    );

    expect(screen.queryByText(/mediation in Somewhere County is recommending/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/mediation in Somewhere County is confidential/i)).not.toBeInTheDocument();
  });

  test('shows unverified disclaimer when process steps are unverified', () => {
    render(<ProcessTimeline county="San Diego" process={process} />);

    expect(
      screen.getByText(/timeline has not been verified against the court's current procedures/i)
    ).toBeInTheDocument();
  });

  test('omits unverified disclaimer once verified', () => {
    render(<ProcessTimeline county="San Diego" process={{ ...process, verified: true }} />);

    expect(
      screen.queryByText(/timeline has not been verified/i)
    ).not.toBeInTheDocument();
  });

  test('renders nothing when there are no steps', () => {
    const { container } = render(
      <ProcessTimeline county="San Diego" process={{ mediation_model: null, steps: [], verified: false }} />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
