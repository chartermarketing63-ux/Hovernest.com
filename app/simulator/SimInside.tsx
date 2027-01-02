'use client';
import { useState } from 'react';

const HANGAR = [
  { group: 'Drones', items: [
    { n: 'Training quad', d: 'Stable and forgiving. Where every pilot starts.' },
    { n: 'Camera drone', d: 'Smooth, steady flying for framing shots.' },
    { n: 'FPV racer', d: 'Light, fast and twitchy. Built for gates and Acro mode.' },
    { n: 'Agricultural sprayer', d: 'Heavy and slow. Fly straight, even passes over the field.' },
    { n: 'Heavy-lift hexacopter', d: 'Six rotors and a big battery for carrying weight.' },
  ] },
  { group: 'Aeroplanes', items: [
    { n: 'Easy trainer', d: 'High wing and gentle stall. Learn to take off and land on a runway.' },
    { n: 'Classic tail-dragger', d: 'Needs rudder on take-off. A real skill test.' },
    { n: 'Wartime fighter I', d: 'Fast and heavy. Keep your speed up in the turns.' },
    { n: 'Wartime fighter II', d: 'A second classic fighter with its own handling.' },
    { n: 'Aerobatic monoplane', d: 'Rolls, loops and knife-edge flight.' },
  ] },
  { group: 'VTOL', items: [
    { n: 'HATZE D1', d: 'Our delivery VTOL. Take off vertically, change to winged flight and release the delivery pod.' },
  ] },
];

const MODES = [
  { n: 'Angle', d: 'The aircraft levels itself when you let go of the sticks. Start here.' },
  { n: 'Rate', d: 'Sticks set how fast it rotates. It stays tilted until you correct it.' },
  { n: 'Acro', d: 'Full manual. Flips, rolls and FPV racing.' },
];
const CAMS = ['Chase', 'Pilot', 'FPV', 'Orbit'];

const TABS = ['Hangar', 'Flight', 'Learn', 'Tune'] as const;

/** Interactive tour of what's inside AeroSim, drawn in the site's style. */
export default function SimInside() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Hangar');
  const [pick, setPick] = useState(HANGAR[0].items[0]);
  const [mode, setMode] = useState(0);
  const [cam, setCam] = useState(0);
  const [wx, setWx] = useState(1);
  const [prop, setProp] = useState(5);
  const [batt, setBatt] = useState(1500);
  const [load, setLoad] = useState(0);

  // Illustrative estimate only: bigger props and batteries help; payload hurts.
  const weight = 0.35 + batt / 6000 + load / 1000;
  const thrust = 0.55 * prop * prop / 25 * 1.9;
  const twr = thrust / weight;
  const mins = Math.max(0, (batt / 1000) * 7.5 * (prop / 5) ** 0.5 / weight * 0.55);

  return (
    <div className="sim-inside">
      <div className="sim-tabs" role="tablist" aria-label="Inside AeroSim">
        {TABS.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : ''} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      <div className="sim-panel" role="tabpanel">
        {tab === 'Hangar' && (
          <div className="sim-hangar">
            <div className="sim-hangar-list">
              {HANGAR.map((g) => (
                <div key={g.group}>
                  <p className="sim-k">{g.group} · {g.items.length}</p>
                  <ul>
                    {g.items.map((a) => (
                      <li key={a.n}><button className={pick.n === a.n ? 'is-on' : ''} onClick={() => setPick(a)}>{a.n}</button></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="sim-hangar-card">
              <p className="sim-k">Selected</p>
              <h3 className="sim-h">{pick.n}</h3>
              <p>{pick.d}</p>
              <span className="sim-fly">Fly ›</span>
            </div>
          </div>
        )}

        {tab === 'Flight' && (
          <div className="sim-flight">
            <div>
              <p className="sim-k">Flight mode</p>
              <div className="sim-seg">{MODES.map((m, i) => <button key={m.n} className={mode === i ? 'is-on' : ''} onClick={() => setMode(i)}>{m.n}</button>)}</div>
              <p className="sim-note">{MODES[mode].d}</p>
            </div>
            <div>
              <p className="sim-k">Camera</p>
              <div className="sim-seg">{CAMS.map((c, i) => <button key={c} className={cam === i ? 'is-on' : ''} onClick={() => setCam(i)}>{c}</button>)}</div>
            </div>
            <div>
              <p className="sim-k">Weather · {wx} of 6</p>
              <input type="range" min={1} max={6} value={wx} onChange={(e) => setWx(+e.target.value)} aria-label="Weather setting" />
              <div className="sim-range-l"><span>Calm morning</span><span>Strong gusts</span></div>
            </div>
            <div>
              <p className="sim-k">Controls</p>
              <p className="sim-note">FlySky FS-SM600 USB transmitter with guided calibration, or the keyboard. Your sticks work in the menus too.</p>
            </div>
          </div>
        )}

        {tab === 'Learn' && (
          <div className="sim-learn">
            <div>
              <p className="sim-k">5 guided lessons</p>
              <ol className="sim-path">
                {[1, 2, 3, 4, 5].map((n) => (
                  <li key={n} className={n === 1 ? 'is-done' : n === 2 ? 'is-now' : ''}>
                    <span>{n}</span>
                    <em>{n === 1 ? 'First take-off' : n === 5 ? 'Figure of eight' : `Lesson ${n}`}</em>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="sim-k">5 scored missions</p>
              <ul className="sim-missions">
                {['Precision landing', 'Gate race', 'Crosswind flying'].map((m, i) => (
                  <li key={m}><span>{m}</span><b>{'★'.repeat(3 - i)}<i>{'★'.repeat(i)}</i></b></li>
                ))}
                <li className="sim-more"><span>+ 2 more missions inside</span></li>
              </ul>
            </div>
          </div>
        )}

        {tab === 'Tune' && (
          <div className="sim-tune">
            <div className="sim-sliders">
              <label>Propeller size <b>{prop}&Prime;</b>
                <input type="range" min={3} max={10} value={prop} onChange={(e) => setProp(+e.target.value)} /></label>
              <label>Battery <b>{batt} mAh</b>
                <input type="range" min={650} max={5000} step={50} value={batt} onChange={(e) => setBatt(+e.target.value)} /></label>
              <label>Payload <b>{load} g</b>
                <input type="range" min={0} max={1000} step={50} value={load} onChange={(e) => setLoad(+e.target.value)} /></label>
            </div>
            <div className="sim-readout">
              <div><b>{mins.toFixed(1)}</b><span>min flight time</span></div>
              <div className={twr < 1.6 ? 'is-warn' : ''}><b>{twr.toFixed(1)}:1</b><span>thrust to weight</span></div>
              <p className="sim-note">{twr < 1.6 ? 'Too heavy to fly well. Bigger props or less payload.' : 'Good to fly. Try it on the airfield.'}</p>
            </div>
          </div>
        )}
      </div>
      <p className="sim-cap sim-cap--light">Interactive illustration of the AeroSim menus. Figures in Tune are examples, not the simulator&apos;s exact numbers.</p>
    </div>
  );
}
