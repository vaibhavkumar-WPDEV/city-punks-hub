// app.jsx — root for hub wireframe
const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "neon": "#16e0c8",
  "activeTab": "PLAY",
  "mode": "Royale"
}/*EDITMODE-END*/;

const NEON_PRESETS = [
  { id: "cyan",    hex: "#16e0c8" },
  { id: "magenta", hex: "#ff3df0" },
  { id: "acid",    hex: "#c6ff2e" },
  { id: "amber",   hex: "#ffb020" },
  { id: "violet",  hex: "#9b6bff" },
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.style.setProperty("--neon", t.neon);
  }, [t.neon]);

  return (
    <div className="stage">
      <div className="header">
        <div className="brand">City Punks
          <span className="sm">Hub Wireframe · Sketch v0.3</span>
        </div>
        <div className="meta">
          Lo-fi · Hand-drawn<br/>
          Game lobby / launcher view<br/>
          1280 × 800 frame
        </div>
      </div>

      <Hub neon={t.neon} activeTab={t.activeTab} mode={t.mode}/>

      <div className="legend">
        <b>City Punks · Hub</b> — top nav (Play / Locker / Battle Pass / Career) with hero level chip ·
        left rail: New Event card, Daily Quests with XP bars, mode picker · center: character on disc with prev/next nudges ·
        right rail: Battle Pass progress + featured bundle. Sketch fidelity intentional — structure first, polish later.
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Active tab" />
        <TweakRadio label="Top nav" value={t.activeTab}
          options={["PLAY","LOCKER","BATTLE PASS","CAREER"]}
          onChange={(v)=>setTweak("activeTab", v)} />

        <TweakSection label="Mode" />
        <TweakRadio label="Selected" value={t.mode}
          options={["Royale","Heist","Squads"]}
          onChange={(v)=>setTweak("mode", v)} />

        <TweakSection label="Neon accent" />
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {NEON_PRESETS.map(p => (
            <button key={p.id}
              onClick={() => setTweak("neon", p.hex)}
              style={{
                width:28,height:28,borderRadius:6,
                border: t.neon === p.hex ? "2px solid #1a1a1a" : ".5px solid rgba(0,0,0,.2)",
                background: p.hex, cursor: "pointer", padding: 0,
              }}/>
          ))}
        </div>
        <TweakColor label="Custom" value={t.neon} onChange={(v)=>setTweak("neon",v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
