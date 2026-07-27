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
});
