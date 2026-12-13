// SETUP: each team types its own number once. Saved on this device only.
import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { TEAM, REGION, EVENT, SEASON, saveTeam, APP } from '../config/team.js';
import { Card, Title, Button, Note } from '../components/ui.jsx';
import { EventSelect } from '../components/EventPicker.jsx';
import { fetchTeamEvents } from '../lib/events.js';
import { lsGet } from '../lib/sync.js';

const REGIONS = [
  ['', 'World ranking only'], ['USMI', 'Michigan'], ['USTX', 'Texas'], ['USCA', 'California'], ['USNY', 'New York'],
  ['USFL', 'Florida'], ['USOH', 'Ohio'], ['USIL', 'Illinois'], ['USIN', 'Indiana'], ['USPA', 'Pennsylvania'],
  ['USNJ', 'New Jersey'], ['USGA', 'Georgia'], ['USNC', 'North Carolina'], ['USVA', 'Virginia'], ['USWA', 'Washington'],
  ['USMN', 'Minnesota'], ['USWI', 'Wisconsin'], ['USAZ', 'Arizona'], ['USCO', 'Colorado'], ['CAON', 'Ontario (Canada)']
];

export default function SetupScreen({ onDone, first }) {
  const [f, setF] = useState({ number: TEAM.number || '', name: TEAM.name, region: REGION, season: SEASON,
    eventChoice: lsGet('setting_eventMode', 'auto') === 'auto' ? 'auto' : (lsGet('setting_event', '') || EVENT.code || 'auto') });
  const [events, setEvents] = useState({ list: TEAM.number ? lsGet('teamEvents', []) : [], busy: false, msg: '', for: TEAM.number || 0 });

  // Look up this team's events as soon as a team number is typed
  const find = async (num) => {
    setEvents((e) => ({ ...e, busy: true, msg: '' }));
    const r = await fetchTeamEvents(num);
    setEvents({ list: r.list, busy: false, for: num,
      msg: r.ok ? (r.list.length ? '' : 'No events listed for this team yet. Choose Automatic, or type a code.') : `${r.error}. You can still save and pick the event later.` });
  };
  useEffect(() => {
    const num = Number(f.number);
    if (!(num > 0) || num === events.for) return;
    const t = setTimeout(() => find(num), 700);
    return () => clearTimeout(t);
  }, [f.number]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const ok = Number(f.number) > 0;
  const [confirmReset, setConfirmReset] = useState(false);
  const startOver = () => {
    ['apexfc_team', 'apexfc_setting_event', 'apexfc_setting_eventMode', 'apexfc_teamEvents'].forEach((k) => localStorage.removeItem(k));
    window.location.hash = '#home';
    window.location.reload();
  };
  const save = () => { saveTeam({ ...f, eventList: events.for === Number(f.number) ? events.list : [] }); onDone && onDone(); window.location.reload(); };
  const box = 'w-full min-h-11 px-3 rounded-lg border border-mist bg-paper text-base';
  return (
    <div className="max-w-xl mx-auto space-y-4">
      {first && (
        <div className="text-center pt-4">
          <h1 className="font-display font-bold text-3xl">Welcome to {APP.name}</h1>
          <p className="text-steel">A free helper for any FTC team, made by {APP.by}.</p>
        </div>
      )}
      <Card>
        <Title sub="Saved on this device only. You can change it any time with the gear button.">Your team</Title>
        <div className="space-y-3">
          <label className="block"><span className="text-sm font-semibold">Team number *</span>
            <input className={box} inputMode="numeric" value={f.number} onChange={set('number')} placeholder="e.g. 12345" /></label>
          <label className="block"><span className="text-sm font-semibold">Team name</span>
            <input className={box} value={f.name} onChange={set('name')} placeholder="e.g. Robo Rockets" /></label>
          <label className="block"><span className="text-sm font-semibold">Region (for your regional ranking)</span>
            <select className={box} value={f.region} onChange={set('region')}>
              {REGIONS.map(([c, n]) => <option key={c} value={c}>{n}{c ? ` (${c})` : ''}</option>)}
            </select></label>
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="setup-event" className="text-sm font-semibold">Event (for the match schedule)</label>
              {Number(f.number) > 0 && (
                <button type="button" onClick={() => find(Number(f.number))} disabled={events.busy} className="inline-flex items-center gap-1 text-sm font-semibold text-blue disabled:opacity-50">
                  <RefreshCw className={`w-4 h-4 ${events.busy ? 'animate-spin' : ''}`} /> {events.busy ? 'Finding…' : 'Find our events'}
                </button>
              )}
            </div>
            {Number(f.number) > 0
              ? <EventSelect id="setup-event" list={events.for === Number(f.number) ? events.list : []} value={f.eventChoice} onChange={(v) => setF((x) => ({ ...x, eventChoice: v }))} />
              : <p className="text-sm text-steel">Type your team number first. Your events will appear here.</p>}
            {events.msg && <p className="text-xs text-steel mt-1">{events.msg}</p>}
            <p className="text-xs text-steel mt-1">Automatic picks today's event, or the next one, by itself. You can change it any time on the Matches tab.</p>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button onClick={save} disabled={!ok}>Save</Button>
          {!first && <Button variant="quiet" onClick={onDone}>Cancel</Button>}
        </div>
      </Card>
      {!first && (
        <Card>
          <Title sub="Clears the team number, region and event on this device and shows the welcome screen again. Scouting reports and the pick list are kept.">Start over</Title>
          {!confirmReset
            ? <Button variant="quiet" onClick={() => setConfirmReset(true)}>Start over</Button>
            : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold">Clear the team setup on this device?</span>
                <Button onClick={startOver}>Yes, start over</Button>
                <Button variant="quiet" onClick={() => setConfirmReset(false)}>No</Button>
              </div>
            )}
        </Card>
      )}
      {first && <Note>Everything stays on your device. Teammates can share scouting with the Team share button.</Note>}
    </div>
  );
}
