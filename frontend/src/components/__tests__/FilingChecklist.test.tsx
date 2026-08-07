/**
 * Tests for FilingChecklist component
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { FilingChecklist } from '../motion/FilingChecklist';
import { CountyFilingInfo } from '../../services/county';

const sanDiegoInfo: CountyFilingInfo = {
  name: 'San Diego',
  courthouse: {
    name: 'San Diego Superior Court - Family Court Division (Central Division)',
    address: '1100 Union Street, San Diego, CA 92101',
  },
  additional_courthouses: [
    { name: 'East County Division', address: '250 E. Main St., El Cajon, CA 92020' },
    { name: 'North County Division', address: '325 S. Melrose Dr., Vista, CA 92081' },
    { name: 'South County Division', address: '500 3rd Ave., Chula Vista, CA 91910' },
  ],
  filing_fee: {
    amount: 60,
    currency: 'USD',
    disclaimer:
      'Please verify with your local court as fees may change. Call or visit the courthouse for current rates.',
  },
  fee_waiver_form: 'FW-001',
  copies_required: { original: 1, copies: 2 },
  service_deadline:
    'Serve at least 16 court days before the hearing; add 5 calendar days if serving by mail.',
  court_website: 'https://www.sdcourt.ca.gov',
  local_rules: {
    url: null,
    note:
      "Check the court website's Local Rules section for family law requirements before filing — local rules cover mandatory local forms, department assignment, and hearing scheduling procedures.",
  },
  e_filing: {
    note:
      'E-filing may be available or required in this county. Check the court website for current e-filing requirements for family law before filing on paper.',
  },
  process: { mediation_model: 'recommending', steps: [], verified: false },
  verification: { verified: false, last_reviewed: null },
};

const makeInfo = (overrides: Partial<CountyFilingInfo>): CountyFilingInfo => ({
  ...sanDiegoInfo,
  additional_courthouses: [],
  ...overrides,
});

describe('FilingChecklist', () => {
  describe('San Diego County', () => {
    test('renders San Diego courthouse name and address', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/San Diego Superior Court - Family Court Division/i)).toBeInTheDocument();
      expect(screen.getByText(/1100 Union Street/i)).toBeInTheDocument();
    });

    test('displays filing fee for San Diego', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/Filing Fee:/)).toBeInTheDocument();
      expect(screen.getAllByText(/\$60/)[0]).toBeInTheDocument();
      expect(screen.getByText(/verify with your local court/i)).toBeInTheDocument();
    });

    test('shows fee-waiver reference FW-001', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getAllByText(/Form FW-001/i)[0]).toBeInTheDocument();
    });

    test('displays copy requirements', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/Copies Required:/i)).toBeInTheDocument();
      expect(screen.getAllByText(/1 original.*2 copies/i)[0]).toBeInTheDocument();
    });

    test('shows service deadline text', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/Service Deadline:/i)).toBeInTheDocument();
      expect(screen.getByText(/16 court days before the hearing/i)).toBeInTheDocument();
      expect(screen.getByText(/5 calendar days if serving by mail/i)).toBeInTheDocument();
    });

    test('lists additional family law courthouse divisions', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/Other family law locations in this county/i)).toBeInTheDocument();
      expect(screen.getByText(/East County Division/i)).toBeInTheDocument();
      expect(screen.getByText(/North County Division/i)).toBeInTheDocument();
      expect(screen.getByText(/South County Division/i)).toBeInTheDocument();
    });
  });

  describe('Local Rules & Resources', () => {
    test('renders local rules section with court website link', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByRole('heading', { name: /Local Rules & Resources/i })).toBeInTheDocument();
      const link = screen.getByRole('link', { name: /San Diego County court website/i });
      expect(link).toHaveAttribute('href', 'https://www.sdcourt.ca.gov');
      expect(link).toHaveAttribute('target', '_blank');
    });

    test('prefers a direct local rules link when one is known', () => {
      const info = makeInfo({
        local_rules: { url: 'https://www.sdcourt.ca.gov/rules', note: 'Local Rules section for family law requirements.' },
      });
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={info} />);

      const link = screen.getByRole('link', { name: /San Diego County court website/i });
      expect(link).toHaveAttribute('href', 'https://www.sdcourt.ca.gov/rules');
    });

    test('mentions local rules and e-filing guidance', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/Local Rules section for family law requirements/i)).toBeInTheDocument();
      expect(screen.getByText(/E-filing may be available or required/i)).toBeInTheDocument();
    });

    test('shows unverified disclaimer for counties not yet verified', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(
        screen.getByText(/not been verified against the court's current local\s+rules/i)
      ).toBeInTheDocument();
    });

    test('omits the unverified disclaimer once verified', () => {
      const info = makeInfo({ verification: { verified: true, last_reviewed: '2026-07-27' } });
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={info} />);

      expect(
        screen.queryByText(/not been verified against the court's current local\s+rules/i)
      ).not.toBeInTheDocument();
    });

    test('includes a local rules review step in the checklist', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(
        screen.getByText(/Review the San Diego County local rules for family law/i)
      ).toBeInTheDocument();
    });

    test('lists verified local rules in a collapsible block with source links', () => {
      const localRules = [
        {
          rule_number: '5.1.2',
          title: 'Family law filings',
          source_url: 'https://www.sdcourt.ca.gov/rules/5.1.2',
          effective_date: '2026-01-01',
        },
        {
          rule_number: '5.2',
          title: 'Hearing scheduling',
          source_url: 'https://www.sdcourt.ca.gov/rules/5.2',
          effective_date: null,
        },
      ];
      render(
        <FilingChecklist
          county="San Diego"
          motionType="RFO"
          countyInfo={sanDiegoInfo}
          localRules={localRules}
        />
      );

      expect(screen.getByText('Family law local rules (2)')).toBeInTheDocument();
      const link = screen.getByRole('link', { name: /Local Rule 5\.1\.2 — Family law filings/ });
      expect(link).toHaveAttribute('href', 'https://www.sdcourt.ca.gov/rules/5.1.2');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(
        screen.getByRole('link', { name: /Local Rule 5\.2 — Hearing scheduling/ })
      ).toBeInTheDocument();
    });

    test('hides the local rules block when there are no verified rules', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.queryByText(/Family law local rules/)).not.toBeInTheDocument();
    });
  });

  describe('Los Angeles County', () => {
    const laInfo = makeInfo({
      name: 'Los Angeles',
      courthouse: {
        name: 'Los Angeles Superior Court - Stanley Mosk Courthouse (Family Law)',
        address: '111 North Hill Street, Los Angeles, CA 90012',
      },
      court_website: 'https://www.lacourt.ca.gov',
    });

    test('renders Los Angeles courthouse name and address', () => {
      render(<FilingChecklist county="Los Angeles" motionType="RFO" countyInfo={laInfo} />);

      expect(screen.getByText(/Los Angeles Superior Court - Stanley Mosk Courthouse/i)).toBeInTheDocument();
    });

    test('displays filing fee for Los Angeles', () => {
      render(<FilingChecklist county="Los Angeles" motionType="RFO" countyInfo={laInfo} />);

      expect(screen.getByText(/Filing Fee:/)).toBeInTheDocument();
      expect(screen.getAllByText(/\$60/)[0]).toBeInTheDocument();
    });
  });

  describe('Unknown County Fallback', () => {
    test('renders generic checklist when no county info is available', () => {
      render(<FilingChecklist county="Unknown County" motionType="RFO" countyInfo={null} />);

      expect(screen.getByRole('heading', { name: /Generic Filing Checklist/i })).toBeInTheDocument();
      expect(screen.getByText(/verify the specific requirements with your local court/i)).toBeInTheDocument();
    });

    test('provides link to California court self-help center', () => {
      render(<FilingChecklist county="Unknown County" motionType="RFO" countyInfo={null} />);

      const link = screen.getByRole('link', { name: /California Court self-help center/i });
      expect(link).toHaveAttribute('href', 'https://selfhelp.courts.ca.gov');
      expect(link).toHaveAttribute('target', '_blank');
    });

    test('includes a local rules review step in the generic checklist', () => {
      render(<FilingChecklist county="Unknown County" motionType="RFO" countyInfo={null} />);

      expect(
        screen.getByText(/Review your county's local rules for family law/i)
      ).toBeInTheDocument();
    });

    test('falls back to generic checklist for malformed county info', () => {
      render(
        <FilingChecklist county="San Diego" motionType="RFO" countyInfo={{} as CountyFilingInfo} />
      );

      expect(screen.getByRole('heading', { name: /Generic Filing Checklist/i })).toBeInTheDocument();
    });
  });

  describe('Checklist items', () => {
    test('includes all required filing steps', () => {
      render(<FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/Print 1 original/i)).toBeInTheDocument();
      expect(screen.getByText(/Sign and date/i)).toBeInTheDocument();
      expect(screen.getByText(/Prepare filing fee/i)).toBeInTheDocument();
      expect(screen.getByText(/courthouse address/i)).toBeInTheDocument();
      expect(screen.getByText(/Serve the other party/i)).toBeInTheDocument();
      expect(screen.getByText(/proof of service.*FL-335/i)).toBeInTheDocument();
    });

    test('applies proper styling to checklist items', () => {
      const { container } = render(
        <FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />
      );

      const checklistItems = container.querySelectorAll('input[type="checkbox"]');
      expect(checklistItems.length).toBeGreaterThan(0);
    });
  });

  describe('Motion type handling', () => {
    test('renders correctly for Response motion type', () => {
      render(<FilingChecklist county="San Diego" motionType="Response" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/San Diego Superior Court - Family Court Division/i)).toBeInTheDocument();
      expect(screen.getAllByText(/\$60/)[0]).toBeInTheDocument();
    });

    test('renders correctly for different motion types', () => {
      const { rerender } = render(
        <FilingChecklist county="San Diego" motionType="RFO" countyInfo={sanDiegoInfo} />
      );

      expect(screen.getByText(/Filing Fee:/)).toBeInTheDocument();

      rerender(<FilingChecklist county="San Diego" motionType="OSC" countyInfo={sanDiegoInfo} />);

      expect(screen.getByText(/Filing Fee:/)).toBeInTheDocument();
    });
  });
});
