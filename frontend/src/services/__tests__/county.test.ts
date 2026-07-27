/**
 * Tests for county filing info service
 */
import mockAxios from '../../__mocks__/axios';
import { countyAPI } from '../county';

beforeEach(() => {
  jest.clearAllMocks();
});

describe('countyAPI', () => {
  test('getFilingInfo GETs /counties/{name} URL-encoded', async () => {
    const payload = { name: 'San Diego', courthouse: { name: 'Central', address: 'x' } };
    mockAxios.get.mockResolvedValueOnce({ data: payload });

    const result = await countyAPI.getFilingInfo('San Diego');

    expect(mockAxios.get).toHaveBeenCalledWith('/counties/San%20Diego');
    expect(result).toEqual(payload);
  });

  test('getFilingInfo propagates errors (404 → caller falls back)', async () => {
    mockAxios.get.mockRejectedValueOnce({ response: { status: 404 } });

    await expect(countyAPI.getFilingInfo('Alpine')).rejects.toEqual({
      response: { status: 404 },
    });
  });

  test('getLocalRules GETs /counties/{name}/local-rules URL-encoded and unwraps rules', async () => {
    const rules = [
      {
        rule_number: '5.1.2',
        title: 'Family law filings',
        source_url: 'https://www.sdcourt.ca.gov/rules/5.1.2',
        effective_date: '2026-01-01',
      },
    ];
    mockAxios.get.mockResolvedValueOnce({ data: { rules } });

    const result = await countyAPI.getLocalRules('San Diego');

    expect(mockAxios.get).toHaveBeenCalledWith('/counties/San%20Diego/local-rules');
    expect(result).toEqual(rules);
  });
});
