// hub.jsx — sketch hub wireframe (game lobby/launcher)
// matches the sketch reference: top nav, left rail (event/quests/mode),
// center character on disc, right rail (battle pass, bundle).

function Hub({ neon, activeTab, mode }) {
  const W = 1280;
  const H = 800;

  // top nav items
  const navItems = ["PLAY", "LOCKER", "BATTLE PASS", "CAREER"];

  // helper for sketchy box
  const SketchBox = ({x, y, w, h, fill="#fbf8f1", sw=1.8, dashed=false, rx=4}) => {
    const dash = dashed ? "5 4" : "";
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={fill} rx={rx} ry={rx}
          stroke="#1a1a1a" strokeWidth={sw} strokeDasharray={dash}
          strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    );
  };

  return (
    <div className="frame" data-screen-label="Hub Wireframe">
      <div className="frame-bar">
        <div className="dots"><i/><i/><i/></div>
        <span>citypunks.gg / hub · 1280 × 800</span>
        <span>SKETCH</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} width="100%" preserveAspectRatio="xMidYMid meet">
        {/* ============ TOP NAV ============ */}
        <g>
          {/* brand wordmark */}
          <text x="40" y="58" fontFamily="Caveat, cursive" fontWeight="700" fontSize="36" fill="#1a1a1a">
            CITY PUNKS
          </text>

          {/* nav items */}
          {(() => {
            let cx = 380;
            return navItems.map((label, i) => {
              const w = label.length * 14 + 20;
              const isActive = label === activeTab;
              const node = (
                <g key={label}>
                  {isActive && (
                    <SketchBox x={cx - 10} y={28} w={w} h={42} sw={2.2}/>
                  )}
                  <text x={cx + w/2 - 10} y={58}
                    textAnchor="middle"
                    fontFamily="Caveat, cursive"
                    fontWeight={isActive ? 700 : 500}
                    fontSize="28"
                    fill="#1a1a1a">
                    {label}
                  </text>
                </g>
              );
              cx += w + 40;
              return node;
            });
          })()}

          {/* hero level chip top-right */}
          <g transform={`translate(${W - 240}, 20)`}>
            <SketchBox x={0} y={0} w={200} h={56} sw={2}/>
            {/* avatar bubble */}
            <circle cx="28" cy="28" r="18" fill="none" stroke="#1a1a1a" strokeWidth="1.8"/>
            <circle cx="28" cy="22" r="6" fill="none" stroke="#1a1a1a" strokeWidth="1.4"/>
            <path d="M 14 40 Q 28 32 42 40" fill="none" stroke="#1a1a1a" strokeWidth="1.4"/>
            {/* tiny neon dot status */}
            <circle cx="42" cy="14" r="4" fill={neon} stroke="#1a1a1a" strokeWidth="1"/>

            <text x="58" y="24" fontFamily="Caveat, cursive" fontWeight="700" fontSize="18" fill="#1a1a1a">HERO</text>
            <text x="58" y="44" fontFamily="Space Mono, monospace" fontSize="13" fill="#1a1a1a" letterSpacing=".15em">LVL 42</text>

            {/* dropdown caret */}
            <path d="M 178 26 L 186 34 L 194 26" fill="none" stroke="#1a1a1a" strokeWidth="1.6" strokeLinecap="round"/>
          </g>

          {/* underline rule */}
          <line x1="40" y1="92" x2={W - 40} y2="92" stroke="#1a1a1a" strokeWidth="2"/>
          <line x1="40" y1="96" x2={W - 40} y2="96" stroke="#1a1a1a" strokeWidth=".8" strokeDasharray="3 4"/>
        </g>

        {/* ============ LEFT RAIL ============ */}
        <g transform="translate(40, 124)">
          {/* NEW EVENT */}
          <SketchBox x={0} y={0} w={220} h={180}/>
          <text x="14" y="32" fontFamily="Caveat, cursive" fontWeight="700" fontSize="22" fill="#1a1a1a">NEW EVENT</text>
          {/* event illo: sigil with neon ring */}
          <g transform="translate(110, 108)">
            <ellipse cx="0" cy="0" rx="68" ry="22" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
            <ellipse cx="0" cy="0" rx="68" ry="22" fill="none" stroke={neon} strokeWidth="3" transform="rotate(-12)"/>
            <text x="0" y="8" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="36" fill="#1a1a1a">CP</text>
          </g>
          {/* page dots */}
          <g transform="translate(14, 162)">
            <circle cx="0" cy="0" r="3" fill={neon} stroke="#1a1a1a" strokeWidth="1"/>
            <circle cx="12" cy="0" r="3" fill="none" stroke="#1a1a1a" strokeWidth="1"/>
            <circle cx="24" cy="0" r="3" fill="none" stroke="#1a1a1a" strokeWidth="1"/>
          </g>
          <text x="206" y="166" textAnchor="end"
            fontFamily="Space Mono, monospace" fontSize="9.5" fill="#7a7770" letterSpacing=".15em">
            03D 14H
          </text>

          {/* DAILY QUESTS */}
          <SketchBox x={0} y={200} w={220} h={260}/>
          <text x="14" y="230" fontFamily="Caveat, cursive" fontWeight="700" fontSize="22" fill="#1a1a1a">DAILY QUESTS</text>

          {[0, 1, 2].map(i => (
            <g key={i} transform={`translate(14, ${252 + i * 60})`}>
              {/* quest title scribble */}
              <line x1="0" y1="0" x2="120" y2="0" stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round"/>
              <line x1="0" y1="6" x2="80" y2="6" stroke="#1a1a1a" strokeWidth="1.2" opacity=".6"/>
              {/* xp bar */}
              <g transform="translate(0, 22)">
                <rect x="0" y="0" width="140" height="10" rx="5" fill="none" stroke="#1a1a1a" strokeWidth="1.4"/>
                <rect x="2" y="2" width={[90, 56, 30][i]} height="6" rx="3" fill={neon}/>
                <text x="160" y="9" fontFamily="Space Mono, monospace" fontSize="10" fontWeight="700" letterSpacing=".15em" fill="#1a1a1a">XP</text>
              </g>
            </g>
          ))}

          {/* view all */}
          <line x1="0" y1="430" x2="220" y2="430" stroke="#1a1a1a" strokeWidth=".8" strokeDasharray="3 3"/>
          <text x="14" y="450" fontFamily="Caveat, cursive" fontWeight="700" fontSize="18" fill="#1a1a1a">VIEW ALL  →</text>

          {/* MODE / ROYALE BLOCK */}
          <SketchBox x={0} y={480} w={220} h={150}/>
          <text x="14" y="514" fontFamily="Caveat, cursive" fontWeight="700" fontSize="32" fill="#1a1a1a">{mode.toUpperCase()}</text>
          {/* big play button */}
          <g transform="translate(14, 530)">
            <rect x="0" y="0" width="192" height="44" rx="6" fill={neon} stroke="#1a1a1a" strokeWidth="2"/>
            <text x="96" y="30" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="24" fill="#1a1a1a">PLAY  ▶</text>
          </g>
          <text x="14" y="612" fontFamily="Space Mono, monospace" fontSize="11" letterSpacing=".15em" fill="#1a1a1a">CHANGE MODE  →</text>
        </g>

        {/* ============ CENTER CHARACTER ============ */}
        <g transform="translate(290, 124)">
          {/* prev / next nudges */}
          <g transform="translate(20, 280)">
            <circle cx="0" cy="0" r="22" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
            <path d="M 5 -7 L -6 0 L 5 7" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="translate(680, 280)">
            <circle cx="0" cy="0" r="22" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
            <path d="M -5 -7 L 6 0 L -5 7" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </g>

          {/* character sketch (rough — head + jacket + legs) */}
          <g transform="translate(350, 80)" stroke="#1a1a1a" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* head */}
            <ellipse cx="0" cy="0" rx="38" ry="46"/>
            {/* visor / shades */}
            <path d="M -28 -6 Q 0 -14 28 -6" stroke={neon} strokeWidth="4"/>
            {/* halo behind head */}
            <ellipse cx="2" cy="-12" rx="48" ry="14" stroke="#1a1a1a" strokeWidth="1.4" opacity=".7"/>
            {/* neck */}
            <path d="M -8 42 L -10 56 M 8 42 L 10 56"/>
            {/* shoulders / jacket */}
            <path d="M -64 70 Q 0 56 64 70 L 70 220 Q 0 232 -70 220 Z"/>
            {/* jacket detail line */}
            <line x1="0" y1="60" x2="0" y2="220" strokeWidth="1.4" strokeDasharray="3 4"/>
            {/* arm left */}
            <path d="M -64 70 Q -100 130 -90 200 Q -84 224 -70 226"/>
            {/* arm right + raised forearm */}
            <path d="M 64 70 Q 96 100 88 130 Q 70 152 56 130 Q 44 110 56 90"/>
            {/* legs */}
            <path d="M -36 220 Q -42 300 -28 360 Q -12 372 0 360"/>
            <path d="M 36 220 Q 42 300 28 360 Q 12 372 0 360"/>
            {/* boots */}
            <path d="M -42 360 Q -34 374 -10 372"/>
            <path d="M 42 360 Q 34 374 10 372"/>
          </g>

          {/* disc / podium */}
          <g transform="translate(350, 470)">
            <ellipse cx="0" cy="0" rx="220" ry="38" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
            <ellipse cx="0" cy="0" rx="220" ry="38" fill={neon} opacity=".18"/>
            <ellipse cx="0" cy="-4" rx="200" ry="30" fill="none" stroke="#1a1a1a" strokeWidth="1.2" strokeDasharray="4 4"/>
            {/* shadow streaks under feet */}
            <path d="M -30 6 Q -10 12 10 6" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
            <path d="M -10 14 Q 5 18 22 12" fill="none" stroke="#1a1a1a" strokeWidth="1.4"/>
          </g>

          {/* equipment chips floating around character */}
          <g transform="translate(60, 90)">
            <SketchBox x={0} y={0} w={80} h={48} sw={1.6}/>
            <text x="40" y="20" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="9" letterSpacing=".15em" fill="#7a7770">HEAD</text>
            <text x="40" y="36" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="14">— empty —</text>
          </g>
          <g transform="translate(60, 260)">
            <SketchBox x={0} y={0} w={80} h={48} sw={1.6}/>
            <text x="40" y="20" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="9" letterSpacing=".15em" fill="#7a7770">WEAPON</text>
            <text x="40" y="36" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="14">Volt-12</text>
          </g>
          <g transform="translate(560, 90)">
            <SketchBox x={0} y={0} w={80} h={48} sw={1.6}/>
            <text x="40" y="20" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="9" letterSpacing=".15em" fill="#7a7770">JACKET</text>
            <text x="40" y="36" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="14">Halo S2</text>
          </g>
          <g transform="translate(560, 260)">
            <SketchBox x={0} y={0} w={80} h={48} sw={1.6}/>
            <text x="40" y="20" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="9" letterSpacing=".15em" fill="#7a7770">CYBER</text>
            <text x="40" y="36" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="14">+3 Reflex</text>
          </g>

          {/* hero name plate beneath disc */}
          <g transform="translate(350, 540)">
            <text x="0" y="0" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="36" fill="#1a1a1a">NIX_07</text>
            <line x1="-50" y1="10" x2="50" y2="10" stroke={neon} strokeWidth="3"/>
            <text x="0" y="34" textAnchor="middle" fontFamily="Space Mono, monospace" fontSize="11" letterSpacing=".2em" fill="#7a7770">HALO WRAITHS · NEON HARBOR</text>
          </g>

          {/* mode chips above character */}
          <g transform="translate(160, 30)">
            {["SOLO", "DUO", "SQUAD"].map((m, i) => (
              <g key={m} transform={`translate(${i * 130}, 0)`}>
                <rect x="0" y="0" width="110" height="32" rx="16" fill={i === 0 ? neon : "none"} stroke="#1a1a1a" strokeWidth="1.8"/>
                <text x="55" y="21" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="18" fill="#1a1a1a">{m}</text>
              </g>
            ))}
          </g>
        </g>

        {/* ============ RIGHT RAIL ============ */}
        <g transform={`translate(${W - 260}, 124)`}>
          {/* BATTLE PASS */}
          <SketchBox x={0} y={0} w={220} h={180}/>
          <text x="14" y="32" fontFamily="Caveat, cursive" fontWeight="700" fontSize="22" fill="#1a1a1a">BATTLE PASS</text>
          <text x="14" y="56" fontFamily="Caveat, cursive" fontWeight="500" fontSize="20" fill="#1a1a1a">LVL 42</text>
          <line x1="14" y1="64" x2="100" y2="64" stroke={neon} strokeWidth="3"/>

          {/* progress bar */}
          <g transform="translate(14, 84)">
            <rect x="0" y="0" width="192" height="14" rx="7" fill="none" stroke="#1a1a1a" strokeWidth="1.6"/>
            <rect x="2" y="2" width="138" height="10" rx="5" fill={neon}/>
            <text x="0" y="32" fontFamily="Space Mono, monospace" fontSize="10" letterSpacing=".15em" fill="#7a7770">2,140 / 3,000 XP</text>
          </g>

          {/* trophy icon */}
          <g transform="translate(168, 122)">
            <path d="M -16 0 L 16 0 L 12 18 L -12 18 Z" fill="none" stroke="#1a1a1a" strokeWidth="1.8"/>
            <path d="M -16 4 Q -24 4 -24 -8 L -18 -8" fill="none" stroke="#1a1a1a" strokeWidth="1.4"/>
            <path d="M 16 4 Q 24 4 24 -8 L 18 -8" fill="none" stroke="#1a1a1a" strokeWidth="1.4"/>
            <line x1="-10" y1="22" x2="10" y2="22" stroke="#1a1a1a" strokeWidth="2"/>
          </g>
          <text x="14" y="158" fontFamily="Space Mono, monospace" fontSize="11" letterSpacing=".15em" fill="#1a1a1a">VIEW REWARDS  →</text>

          {/* MIDNITE BUNDLE → CITY PUNKS BUNDLE */}
          <SketchBox x={0} y={200} w={220} h={260}/>
          <text x="14" y="232" fontFamily="Caveat, cursive" fontWeight="700" fontSize="22" fill="#1a1a1a">CITY PUNKS</text>
          <text x="14" y="256" fontFamily="Caveat, cursive" fontWeight="700" fontSize="22" fill="#1a1a1a">BUNDLE</text>

          {/* squiggly preview hint */}
          <path d="M 14 274 Q 42 260 70 274 T 130 274 T 200 274"
            fill="none" stroke="#1a1a1a" strokeWidth="1.6"/>

          {/* bundle items as stacked silhouettes */}
          <g transform="translate(14, 290)">
            <rect x="0" y="0" width="60" height="80" rx="4" fill="none" stroke="#1a1a1a" strokeWidth="1.6"/>
            <line x1="0" y1="0" x2="60" y2="80" stroke="#1a1a1a" strokeWidth=".8" opacity=".5"/>
            <line x1="60" y1="0" x2="0" y2="80" stroke="#1a1a1a" strokeWidth=".8" opacity=".5"/>

            <rect x="68" y="0" width="60" height="80" rx="4" fill="none" stroke="#1a1a1a" strokeWidth="1.6"/>
            <line x1="68" y1="0" x2="128" y2="80" stroke="#1a1a1a" strokeWidth=".8" opacity=".5"/>
            <line x1="128" y1="0" x2="68" y2="80" stroke="#1a1a1a" strokeWidth=".8" opacity=".5"/>

            <rect x="136" y="0" width="60" height="80" rx="4" fill={neon} opacity=".25" stroke="#1a1a1a" strokeWidth="1.6"/>
            <text x="166" y="46" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="16">+5</text>
          </g>

          {/* buy button */}
          <g transform="translate(14, 396)">
            <rect x="0" y="0" width="192" height="44" rx="6" fill="none" stroke="#1a1a1a" strokeWidth="2"/>
            <text x="96" y="30" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="22" fill="#1a1a1a">BUY · 2000</text>
            {/* coin icon */}
            <circle cx="166" cy="22" r="9" fill={neon} stroke="#1a1a1a" strokeWidth="1.4"/>
          </g>

          {/* CREW / FRIENDS strip */}
          <SketchBox x={0} y={480} w={220} h={150}/>
          <text x="14" y="510" fontFamily="Caveat, cursive" fontWeight="700" fontSize="22" fill="#1a1a1a">CREW</text>

          {[0,1,2].map(i => (
            <g key={i} transform={`translate(14, ${528 + i*30})`}>
              <circle cx="12" cy="12" r="10" fill="none" stroke="#1a1a1a" strokeWidth="1.6"/>
              <circle cx={12 + 18} cy="6" r="3" fill={i === 0 ? neon : "#cfc9bd"} stroke="#1a1a1a" strokeWidth="1"/>
              <line x1="36" y1="10" x2="120" y2="10" stroke="#1a1a1a" strokeWidth="2"/>
              <line x1="36" y1="16" x2="80" y2="16" stroke="#1a1a1a" strokeWidth="1" opacity=".6"/>
              <text x="200" y="14" textAnchor="end" fontFamily="Space Mono, monospace" fontSize="9" letterSpacing=".1em" fill="#7a7770">
                {i === 0 ? "ONLINE" : i === 1 ? "IN-GAME" : "OFFLINE"}
              </text>
            </g>
          ))}
        </g>

        {/* ============ BOTTOM STATUS BAR ============ */}
        <g transform={`translate(0, ${H - 36})`}>
          <line x1="40" y1="0" x2={W - 40} y2="0" stroke="#1a1a1a" strokeWidth="1.2" strokeDasharray="4 4"/>
          <g transform="translate(40, 22)">
            <text x="0" y="0" fontFamily="Space Mono, monospace" fontSize="11" letterSpacing=".15em" fill="#1a1a1a">
              ◯ STORE
            </text>
            <text x="100" y="0" fontFamily="Space Mono, monospace" fontSize="11" letterSpacing=".15em" fill="#1a1a1a">
              ◯ SOCIAL
            </text>
            <text x="210" y="0" fontFamily="Space Mono, monospace" fontSize="11" letterSpacing=".15em" fill="#1a1a1a">
              ◯ SETTINGS
            </text>
          </g>
          <g transform={`translate(${W - 40}, 22)`}>
            <text x="0" y="0" textAnchor="end" fontFamily="Space Mono, monospace" fontSize="11" letterSpacing=".15em" fill="#1a1a1a">
              ⌁ 28ms · NEON HARBOR · 2.4M ONLINE
            </text>
          </g>
        </g>
      </svg>

      <div className="scroll-hint">↑ single-screen hub · 1280 × 800 reference frame</div>
    </div>
  );
}

window.Hub = Hub;
