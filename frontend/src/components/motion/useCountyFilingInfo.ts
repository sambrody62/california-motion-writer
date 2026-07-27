import { useEffect, useState } from 'react';
import { profileAPI } from '../../services/api';
import { countyAPI, CountyFilingInfo } from '../../services/county';

/**
 * Loads the user's county from their profile, then the county's filing info
 * from the backend. Both loads are non-blocking: any failure (no profile,
 * unsupported county 404, network error) leaves countyInfo null and the
 * checklist falls back to its generic version.
 */
export function useCountyFilingInfo(): { county: string; countyInfo: CountyFilingInfo | null } {
  const [county, setCounty] = useState('');
  const [countyInfo, setCountyInfo] = useState<CountyFilingInfo | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      let profileCounty = '';
      try {
        const profile = await profileAPI.get();
        profileCounty = profile?.county || '';
      } catch {
        profileCounty = '';
      }
      if (cancelled) {
        return;
      }
      setCounty(profileCounty);
      if (!profileCounty) {
        return;
      }
      try {
        const info = await countyAPI.getFilingInfo(profileCounty);
        // Guard against malformed payloads (and the default test mock's {})
        if (!cancelled && info?.courthouse) {
          setCountyInfo(info);
        }
      } catch {
        // Unsupported county or network failure — generic checklist
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { county, countyInfo };
}
