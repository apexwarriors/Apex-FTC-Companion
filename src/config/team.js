// ============================================================================
// TEAM SETTINGS for Apex FTC Companion.
// Each device keeps its own team number, region and event (typed on the Setup screen).
// Nothing about any one team is built into the app.
// ============================================================================
const KEY = 'apexfc_team';

function read() {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch { return {}; }
}
const saved = read();

export const TEAM = {
  number: Number(saved.number) || 0,
  name: saved.name || ''
};

// FTC season year as FTCScout/FIRST use it (2026 = the 2026-2027 BIOBUZZ season)
export const SEASON = Number(saved.season) || 2026;

// FTCScout region code for the regional ranking, e.g. USMI (Michigan), USTX (Texas). Empty = world only.
export const REGION = saved.region || '';

export const EVENT = { code: saved.event || '' };

export const isSetUp = () => TEAM.number > 0;

export function saveTeam(s) {
  localStorage.setItem(KEY, JSON.stringify({
    number: Number(s.number) || 0,
    name: String(s.name || '').trim(),
    region: String(s.region || '').trim().toUpperCase(),
    event: s.eventChoice && s.eventChoice !== 'auto' ? s.eventChoice : '',
    season: Number(s.season) || 2026
  }));
  // the event: 'auto' (today's or the next event) or one chosen event code
  const choice = s.eventChoice || 'auto';
  localStorage.setItem('apexfc_setting_eventMode', JSON.stringify(choice === 'auto' ? 'auto' : 'pick'));
  if (choice !== 'auto') localStorage.setItem('apexfc_setting_event', JSON.stringify(choice));
  if (s.eventList) localStorage.setItem('apexfc_teamEvents', JSON.stringify(s.eventList));
}

// The app's own name and makers (shown in the header and the Learn tab)
export const APP = { name: 'Apex FTC Companion', by: 'Apex Warriors | Team 30451' };

// Colours. Red and blue mean ALLIANCE only.
export const COLORS = {
  ink: '#1E2328', steel: '#5B6670', field: '#EEF0EF', brand: '#B92219',
  red: '#D7263D', blue: '#1F5FD1', pollen: '#F2B705'
};
