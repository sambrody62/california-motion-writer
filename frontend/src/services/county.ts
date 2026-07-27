import api from './api';

export interface Courthouse {
  name: string;
  address: string;
}

export interface ProcessStep {
  order: number;
  title: string;
  description: string;
  timing: string;
  condition: string | null;
  sources: string[];
}

export interface CountyFilingInfo {
  name: string;
  courthouse: Courthouse;
  additional_courthouses: Courthouse[];
  filing_fee: { amount: number; currency: string; disclaimer: string };
  fee_waiver_form: string;
  copies_required: { original: number; copies: number };
  service_deadline: string;
  court_website: string;
  local_rules: { url: string | null; note: string };
  e_filing: { note: string };
  process: {
    mediation_model: string | null;
    steps: ProcessStep[];
    verified: boolean;
  };
  verification: { verified: boolean; last_reviewed: string | null };
}

export const countyAPI = {
  getFilingInfo: async (county: string): Promise<CountyFilingInfo> => {
    const response = await api.get(`/counties/${encodeURIComponent(county)}`);
    return response.data;
  },
};
