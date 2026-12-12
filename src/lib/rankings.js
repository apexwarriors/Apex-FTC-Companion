// The team's OPR and rank in its region and in the world (FTCScout quick-stats)
import { useEffect, useState } from 'react';
import { getJson, paths, readSaved } from './ftcscout.js';
import { REGION, TEAM } from '../config/team.js';

export function useRankings() {
  const load = () => ({ mi: REGION ? readSaved(paths.quickStatsRegion()) : null, world: readSaved(paths.quickStatsWorld()) });
  const [r, setR] = useState(load);
  useEffect(() => {
    let alive = true;
    (async () => {
      if (!TEAM.number) return;
      const [mi, world] = await Promise.all([REGION ? getJson(paths.quickStatsRegion()) : Promise.resolve({ ok: false }), getJson(paths.quickStatsWorld())]);
      if (alive) setR({ mi: mi.ok ? mi : null, world: world.ok ? world : null });
    })();
    return () => { alive = false; };
  }, []);
  return r;
}
