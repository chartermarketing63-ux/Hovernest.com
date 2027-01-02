/** Code-drawn AeroSim flight view (HUD over a mountain airfield). Shown until a real trailer is added. */
export default function SimScreen() {
  return (
    <figure className="sim-screen" aria-label="Illustration of the AeroSim flight view">
      <div className="sim-bar">
        <span className="sim-dots" aria-hidden><i /><i /><i /></span>
        <span>HOVERNEST AEROSIM</span>
        <span className="sim-bar-r">Lesson 2 · Hover box</span>
      </div>
      <div className="sim-view">
        <svg className="sim-world" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5b6fd6" /><stop offset="0.55" stopColor="#a9b6f0" /><stop offset="1" stopColor="#e9e4f7" />
            </linearGradient>
            <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6f8f4e" /><stop offset="1" stopColor="#3f5a2c" />
            </linearGradient>
          </defs>
          <g className="sim-horizon">
            <rect x="-200" y="-200" width="1040" height="420" fill="url(#sky)" />
            <g className="sim-clouds" fill="#fff" opacity="0.85">
              <ellipse cx="120" cy="70" rx="46" ry="12" /><ellipse cx="150" cy="62" rx="30" ry="12" />
              <ellipse cx="470" cy="50" rx="56" ry="13" /><ellipse cx="505" cy="42" rx="32" ry="12" />
            </g>
            <path d="M-200 220 L40 150 L120 190 L210 120 L300 185 L390 135 L480 190 L560 140 L840 220 Z" fill="#7d86b8" />
            <path d="M-200 220 L60 175 L170 205 L260 170 L380 210 L500 175 L620 205 L840 220 Z" fill="#4f6b45" />
            <rect x="-200" y="218" width="1040" height="400" fill="url(#grass)" />
            <ellipse cx="520" cy="250" rx="70" ry="10" fill="#6c8fd1" opacity="0.8" />
            <path d="M270 218 L370 218 L470 420 L170 420 Z" fill="#3b3a38" />
            <path d="M318 222 L322 222 L326 260 L314 260 Z M311 280 L329 280 L334 330 L306 330 Z" fill="#f4f1e6" opacity="0.9" />
            <g fill="#2f4a27">{[30, 70, 110, 540, 580, 610].map((x) => <path key={x} d={`M${x} 236 l10 -26 l10 26 z`} />)}</g>
          </g>
          {/* training quad */}
          <g className="sim-quad" transform="translate(320 196)">
            <rect x="-22" y="-3" width="44" height="6" rx="3" fill="#1a1917" />
            <rect x="-9" y="-7" width="18" height="10" rx="3" fill="#6a45f0" />
            {[-26, 26].map((x) => <ellipse key={x} cx={x} cy="-6" rx="14" ry="2.4" fill="#1a1917" opacity="0.55" className="sim-prop" />)}
          </g>
        </svg>
        {/* HUD */}
        <div className="sim-hud">
          <div className="sim-hud-l">
            <span><b>4.2</b> m ALT</span>
            <span><b>2.1</b> m/s SPD</span>
            <span><b>78</b> % BAT</span>
          </div>
          <div className="sim-reticle" aria-hidden />
          <div className="sim-hud-r">
            <span className="sim-mode">ANGLE</span>
            <span>Wind 3 m/s ↗</span>
            <span>Cam: Chase</span>
          </div>
        </div>
        <div className="sim-task">
          <span className="sim-task-k">Task</span>
          Hold inside the box for 10 s
          <span className="sim-task-bar"><i /></span>
        </div>
        <div className="sim-sticks" aria-hidden>
          <span><i /></span><span><i className="r" /></span>
        </div>
      </div>
      <figcaption className="sim-cap">Illustration of the flight view. Actual screens may differ.</figcaption>
    </figure>
  );
}
