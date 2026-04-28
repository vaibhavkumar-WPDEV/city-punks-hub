// hub-app.jsx — City Punks hi-fi cyberpunk hub
const { useState, useEffect, useRef, useMemo } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#4dff9c",
  "darkness": 0.2,
  "activeTab": "PLAY",
  "mode": "Royale",
  "pose": "Hero shot",
  "scanlines": true,
  "grain": true,
  "vignette": true
}/*EDITMODE-END*/;

const ACCENTS = [
  { id: "acid",    hex: "#4dff9c", label: "Acid green" },
  { id: "cyan",    hex: "#16e0c8", label: "Cyan" },
  { id: "magenta", hex: "#ff3df0", label: "Magenta" },
  { id: "amber",   hex: "#ffb020", label: "Amber" },
  { id: "violet",  hex: "#9b6bff", label: "Violet" },
];

const NAV = ["PLAY", "LOCKER", "BATTLE PASS", "CAREER"];

const MODES = {
  Royale: { tag: "100-player free-for-all", subtitle: "Solo · Duo · Squad", queue: "1.2M in queue", est: "~22s" },
  Heist:  { tag: "5v5 tactical extraction",  subtitle: "Squad only",         queue: "184K in queue", est: "~38s" },
  Squads: { tag: "Squad-vs-squad ranked",    subtitle: "4-player crews",     queue: "412K in queue", est: "~45s" },
};

const QUESTS = [
  { id: 1, title: "Land in Neon Harbor",     reward: 250, prog: 0.86, done: false },
  { id: 2, title: "Tag 5 enemy operators",   reward: 400, prog: 0.42, done: false },
  { id: 3, title: "Win a match as Wraith",   reward: 600, prog: 0.20, done: false },
  { id: 4, title: "Open 3 black-market caches", reward: 300, prog: 1.00, done: true },
];

const EQUIPMENT = [
  { slot: "HEAD",    name: "Halo Visor S2",     rarity: "Legendary", x: -210, y: -180 },
  { slot: "JACKET",  name: "Wraith Trenchcoat", rarity: "Legendary", x:  210, y: -180 },
  { slot: "WEAPON",  name: "Photon Katana",     rarity: "Legendary", x: -210, y:   80 },
  { slot: "CYBER",   name: "+3 Reflex Boost",   rarity: "Epic",      x:  210, y:   80 },
];

const RARITY_COLOR = {
  Legendary: "#ffb020",
  Epic:      "#9b6bff",
  Rare:      "#16e0c8",
};

const CREW = [
  { tag: "K1RA",     status: "online",  state: "In lobby",  lvl: 47 },
  { tag: "GH0ST_RN", status: "ingame",  state: "In match",  lvl: 52 },
  { tag: "VEX",      status: "online",  state: "In locker", lvl: 31 },
  { tag: "ZER0_DAY", status: "offline", state: "2h ago",    lvl: 64 },
];

// =================== ROOT ===================
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [match, setMatch] = useState(null); // null | "searching" | "found"
  const [questsState, setQuestsState] = useState(QUESTS);
  const [equipOpen, setEquipOpen] = useState(null);

  useEffect(() => {
    document.documentElement.style.setProperty("--neon", t.accent);
    document.documentElement.style.setProperty("--neon-soft", hexA(t.accent, 0.16));
    document.documentElement.style.setProperty("--neon-glow", hexA(t.accent, 0.55));
    document.documentElement.style.setProperty("--darkness", t.darkness);
  }, [t.accent, t.darkness]);

  function startMatch() {
    if (match) { setMatch(null); return; }
    setMatch("searching");
    setTimeout(() => setMatch("found"), 3200);
  }
  function toggleQuest(id) {
    setQuestsState(qs => qs.map(q => q.id === id ? { ...q, done: !q.done, prog: !q.done ? 1 : q.prog } : q));
  }

  return (
    <div className="app" data-screen-label="City Punks Hub">
      <TopNav active={t.activeTab} onTab={(v) => setTweak("activeTab", v)} />

      <main style={{
        display: "grid",
        gridTemplateColumns: "300px 1fr 320px",
        gap: 20,
        padding: "84px 28px 64px",
        maxWidth: 1600,
        margin: "0 auto",
      }}>
        <LeftRail
          mode={t.mode}
          onMode={(v) => setTweak("mode", v)}
          onPlay={startMatch}
          matchState={match}
          quests={questsState}
          onToggleQuest={toggleQuest}
        />
        <CenterStage
          pose={t.pose}
          accent={t.accent}
          equipment={EQUIPMENT}
          onEquip={setEquipOpen}
          mode={t.mode}
        />
        <RightRail accent={t.accent} crew={CREW} />
      </main>

      <BottomBar />

      {match && <MatchmakingOverlay state={match} mode={t.mode} onCancel={() => setMatch(null)} />}
      {equipOpen && <EquipOverlay slot={equipOpen} onClose={() => setEquipOpen(null)} />}

      {/* FX */}
      {t.scanlines && <div className="fx scanlines" />}
      {t.grain && <div className="fx grain" />}
      {t.vignette && <div className="fx vignette" />}

      {/* Tweaks */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Accent" />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
          {ACCENTS.map(a => (
            <button key={a.id}
              onClick={() => setTweak("accent", a.hex)}
              title={a.label}
              style={{
                width: 28, height: 28, borderRadius: 4,
                border: t.accent === a.hex ? "2px solid #fff" : "1px solid rgba(255,255,255,.2)",
                background: a.hex, cursor: "pointer", padding: 0,
                boxShadow: t.accent === a.hex ? `0 0 12px ${a.hex}` : "none",
              }}/>
          ))}
        </div>
        <TweakColor label="Custom" value={t.accent} onChange={(v) => setTweak("accent", v)} />

        <TweakSection label="Atmosphere" />
        <TweakSlider label="Darkness" min={0} max={1} step={0.05} value={t.darkness}
          onChange={(v) => setTweak("darkness", v)} />
        <TweakToggle label="Scanlines" value={t.scanlines} onChange={(v) => setTweak("scanlines", v)} />
        <TweakToggle label="Film grain" value={t.grain} onChange={(v) => setTweak("grain", v)} />
        <TweakToggle label="Vignette" value={t.vignette} onChange={(v) => setTweak("vignette", v)} />

        <TweakSection label="Hero" />
        <TweakRadio label="Pose" value={t.pose}
          options={["Idle", "Hero shot", "3/4 turn"]}
          onChange={(v) => setTweak("pose", v)} />

        <TweakSection label="Match" />
        <TweakRadio label="Mode" value={t.mode}
          options={["Royale", "Heist", "Squads"]}
          onChange={(v) => setTweak("mode", v)} />
        <TweakRadio label="Active tab" value={t.activeTab}
          options={NAV} onChange={(v) => setTweak("activeTab", v)} />
      </TweaksPanel>
    </div>
  );
}

// =================== TOP NAV ===================
function TopNav({ active, onTab }) {
  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, height: 64,
      backdropFilter: "blur(12px)",
      background: "linear-gradient(180deg, rgba(6,7,10,0.92), rgba(6,7,10,0.65))",
      borderBottom: "1px solid var(--line)",
      zIndex: 50,
      display: "flex", alignItems: "center",
      padding: "0 28px",
    }}>
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginRight: 40 }}>
        <BrandSigil />
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: ".18em", lineHeight: 1 }}>
            CITY <span style={{ color: "var(--neon)" }}>PUNKS</span>
          </div>
          <div className="eyebrow" style={{ marginTop: 4, fontSize: 9 }}>v0.7.21 · NEON HARBOR</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ display: "flex", gap: 4, marginLeft: 12 }}>
        {NAV.map(n => {
          const isActive = n === active;
          return (
            <button key={n} onClick={() => onTab(n)}
              className="btn"
              style={{
                background: "transparent",
                color: isActive ? "var(--ink)" : "var(--ink-3)",
                padding: "10px 16px",
                fontSize: 12, letterSpacing: ".22em",
                position: "relative",
              }}>
              {n}
              {isActive && (
                <span style={{
                  position: "absolute", left: 14, right: 14, bottom: 4, height: 2,
                  background: "var(--neon)",
                  boxShadow: "0 0 8px var(--neon-glow)",
                }}/>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ flex: 1 }}/>

      {/* Right side: currency + hero chip */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Currency icon="◇" label="2,140" sub="CR" />
        <Currency icon="◈" label="14,800" sub="VOLT" accent />
        <HeroChip />
      </div>
    </header>
  );
}

function BrandSigil() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32">
      <polygon points="16,2 30,10 30,22 16,30 2,22 2,10" fill="none" stroke="var(--neon)" strokeWidth="1.5"/>
      <polygon points="16,7 25,12 25,20 16,25 7,20 7,12" fill="var(--neon-soft)" stroke="var(--neon)" strokeWidth="1"/>
      <text x="16" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--neon)" fontFamily="JetBrains Mono">CP</text>
    </svg>
  );
}

function Currency({ icon, label, sub, accent }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "8px 12px",
      border: "1px solid var(--line-2)",
      background: "rgba(255,255,255,0.02)",
      borderRadius: 3,
    }}>
      <span style={{ color: accent ? "var(--neon)" : "var(--ink-2)", fontSize: 14 }}>{icon}</span>
      <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{label}</span>
      <span className="eyebrow" style={{ fontSize: 9 }}>{sub}</span>
      <span style={{ color: "var(--neon)", fontSize: 14, marginLeft: 4 }}>+</span>
    </div>
  );
}

function HeroChip() {
  return (
    <button className="btn" style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "6px 12px 6px 6px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid var(--line-2)",
      borderRadius: 3,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 2,
        background: `linear-gradient(135deg, var(--neon-soft), transparent)`,
        border: "1px solid var(--neon)",
        display: "grid", placeItems: "center",
        position: "relative",
      }}>
        <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: "var(--neon)" }}>N7</span>
        <span style={{
          position: "absolute", right: -3, bottom: -3,
          width: 10, height: 10, borderRadius: 5,
          background: "var(--neon)",
          boxShadow: "0 0 8px var(--neon)",
          border: "1.5px solid #06070a",
        }}/>
      </div>
      <div style={{ textAlign: "left" }}>
        <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2 }}>NIX_07</div>
        <div className="eyebrow" style={{ fontSize: 9, marginTop: 2 }}>LVL 42 · WRAITH</div>
      </div>
      <span style={{ color: "var(--ink-3)", marginLeft: 4 }}>▾</span>
    </button>
  );
}

// =================== LEFT RAIL ===================
function LeftRail({ mode, onMode, onPlay, matchState, quests, onToggleQuest }) {
  const m = MODES[mode];
  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <EventBanner />
      <DailyQuests quests={quests} onToggle={onToggleQuest} />
      <ModeLauncher mode={mode} onMode={onMode} m={m} onPlay={onPlay} matchState={matchState} />
    </aside>
  );
}

function EventBanner() {
  return (
    <div className="card anim-fade-up" style={{ padding: 0, height: 160 }}>
      <Corners />
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(80% 100% at 30% 50%, var(--neon-soft) 0%, transparent 70%)",
      }}/>
      <div style={{ position: "relative", padding: 16, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div className="eyebrow" style={{ color: "var(--neon)" }}>◉ LIVE EVENT</div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-.01em" }}>
            Halo Wraiths<br/>
            <span style={{ color: "var(--neon)" }}>Crossover</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 12 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>ENDS IN 03D 14H 22M</div>
            <div style={{ display: "flex", gap: 4 }}>
              <Dot active /><Dot /><Dot />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dot({ active }) {
  return <span style={{
    width: 6, height: 6, borderRadius: 3,
    background: active ? "var(--neon)" : "rgba(255,255,255,.15)",
    boxShadow: active ? "0 0 6px var(--neon-glow)" : "none",
    display: "inline-block",
  }}/>;
}

function DailyQuests({ quests, onToggle }) {
  const completed = quests.filter(q => q.done).length;
  return (
    <div className="card" style={{ padding: 16 }}>
      <Corners />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
        <div className="eyebrow">DAILY QUESTS</div>
        <div className="mono" style={{ fontSize: 11, color: "var(--neon)" }}>{completed}/{quests.length}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {quests.map(q => (
          <button key={q.id}
            onClick={() => onToggle(q.id)}
            className="btn"
            style={{
              background: "transparent",
              padding: 0, textAlign: "left",
              opacity: q.done ? 0.5 : 1,
            }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div style={{
                width: 16, height: 16, marginTop: 2, flexShrink: 0,
                border: `1.5px solid ${q.done ? "var(--neon)" : "var(--ink-4)"}`,
                background: q.done ? "var(--neon)" : "transparent",
                display: "grid", placeItems: "center",
                color: "#02110a",
                fontSize: 10, fontWeight: 700,
              }}>{q.done ? "✓" : ""}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 13, fontWeight: 500, lineHeight: 1.35,
                  textDecoration: q.done ? "line-through" : "none",
                  paddingBottom: 12,
                }}>{q.title}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    flex: 1, height: 4, background: "rgba(255,255,255,0.06)",
                    overflow: "hidden", position: "relative",
                  }}>
                    <div style={{
                      position: "absolute", inset: 0,
                      width: `${q.prog * 100}%`,
                      background: q.done ? "var(--neon)" : "linear-gradient(90deg, var(--neon-glow), var(--neon))",
                    }}/>
                  </div>
                  <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: ".1em" }}>
                    +{q.reward} XP
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      <button className="btn-ghost btn" style={{ width: "100%", marginTop: 14 }}>
        VIEW ALL QUESTS →
      </button>
    </div>
  );
}

function ModeLauncher({ mode, onMode, m, onPlay, matchState }) {
  const modes = ["Royale", "Heist", "Squads"];
  return (
    <div className="card" style={{ padding: 16, position: "relative" }}>
      <Corners />
      <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
        {modes.map(mm => (
          <button key={mm} onClick={() => onMode(mm)} className="btn"
            style={{
              flex: 1,
              padding: "8px 6px",
              background: mode === mm ? "var(--neon-soft)" : "transparent",
              color: mode === mm ? "var(--neon)" : "var(--ink-3)",
              border: `1px solid ${mode === mm ? "var(--neon)" : "var(--line-2)"}`,
              borderRadius: 2,
              fontSize: 10, letterSpacing: ".18em", fontWeight: 700,
            }}>
            {mm.toUpperCase()}
          </button>
        ))}
      </div>
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1 }}>
          {mode.toUpperCase()}
        </div>
        <div className="eyebrow" style={{ marginTop: 6 }}>{m.tag}</div>
        <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4 }}>{m.subtitle}</div>
      </div>
      <button className="btn btn-primary"
        onClick={onPlay}
        style={{ width: "100%", animation: matchState ? "none" : "pulse-neon 2.4s ease-in-out infinite" }}>
        {matchState === "searching" ? "CANCEL SEARCH" : matchState === "found" ? "JOIN MATCH ▶" : "PLAY ▶"}
      </button>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{m.queue}</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--neon)" }}>EST {m.est}</span>
      </div>
    </div>
  );
}

// =================== CENTER STAGE ===================
function CenterStage({ pose, accent, equipment, onEquip, mode }) {
  const stageRef = useRef(null);
  return (
    <section style={{
      position: "relative",
      minHeight: 640,
      display: "flex", flexDirection: "column",
      alignItems: "center",
      gap: 16,
      paddingBottom: 80,
    }} ref={stageRef}>
      {/* Title strip above hero */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        width: "100%", padding: "0 12px",
      }}>
        <div className="eyebrow">◉ READY · {mode.toUpperCase()} QUEUE</div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-ghost btn">CUSTOMIZE</button>
          <button className="btn-ghost btn">EMOTES</button>
        </div>
      </div>

      {/* Hero image slot */}
      <div style={{ position: "relative", width: "100%", flex: 1, display: "grid", placeItems: "center" }}>
        {/* equipment satellites */}
        {equipment.map(e => (
          <button key={e.slot}
            className="btn"
            onClick={() => onEquip(e)}
            style={{
              position: "absolute",
              left: `calc(50% + ${e.x}px)`,
              top: `calc(50% + ${e.y}px)`,
              transform: "translate(-50%, -50%)",
              padding: 10,
              background: "rgba(11,13,18,0.92)",
              backdropFilter: "blur(8px)",
              border: `1px solid ${RARITY_COLOR[e.rarity]}66`,
              borderRadius: 4,
              minWidth: 130,
              maxWidth: 150,
              textAlign: "left",
              color: "var(--ink)",
              animation: `float ${3 + Math.random()}s ease-in-out infinite`,
              zIndex: 6,
              boxShadow: `0 4px 12px rgba(0,0,0,.6), 0 0 12px ${RARITY_COLOR[e.rarity]}22`,
            }}>
            <div className="eyebrow" style={{ fontSize: 9, color: RARITY_COLOR[e.rarity] }}>
              {e.rarity.toUpperCase()} · {e.slot}
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 6, lineHeight: 1.25, paddingBottom: 10, color: "#e8eef5" }}>{e.name}</div>
            <div style={{ display: "flex", gap: 2 }}>
              {[0,1,2,3,4].map(i => (
                <span key={i} style={{
                  width: 12, height: 2,
                  background: i < (e.rarity === "Legendary" ? 5 : e.rarity === "Epic" ? 4 : 3) ? RARITY_COLOR[e.rarity] : "rgba(255,255,255,0.1)",
                }}/>
              ))}
            </div>
          </button>
        ))}

        <HeroSlot pose={pose} accent={accent} />

        <NamePlate />
      </div>
    </section>
  );
}

function HeroSlot({ pose, accent }) {
  // map pose to image transform — fakes 3D camera angles on a 2D image
  const poseTx = {
    "Idle":      { rotateY: 0,   scale: 1.00, rotateX: 0 },
    "Hero shot": { rotateY: 0,   scale: 1.06, rotateX: 2 },
    "3/4 turn":  { rotateY: -14, scale: 1.02, rotateX: 1 },
  }[pose] || { rotateY: 0, scale: 1, rotateX: 0 };

  return (
    <div style={{
      position: "relative",
      width: 520, height: 640,
      display: "grid", placeItems: "center",
      zIndex: 2,
      perspective: 1400,
    }}>
      {/* deep glow halo behind character */}
      <div style={{
        position: "absolute", left: "50%", top: "30%",
        transform: "translate(-50%, -50%)",
        width: 460, height: 460,
        background: `radial-gradient(50% 50% at 50% 50%, ${accent}55 0%, ${accent}18 35%, transparent 70%)`,
        filter: "blur(28px)",
        zIndex: 0,
        animation: "pulse-neon 4s ease-in-out infinite",
      }}/>

      {/* skyline backdrop — soft buildings silhouette */}
      <div style={{
        position: "absolute", left: 0, right: 0, top: 30, bottom: 120,
        backgroundImage: `
          linear-gradient(180deg, transparent 0%, rgba(0,0,0,.6) 90%),
          linear-gradient(180deg, rgba(6,7,10,0) 0%, ${accent}10 70%, transparent 100%)
        `,
        zIndex: 0,
        opacity: .7,
        maskImage: "radial-gradient(60% 80% at 50% 50%, black 40%, transparent 80%)",
      }}/>

      {/* holographic platform */}
      <Platform accent={accent} />

      {/* HERO 3D MODEL — actual character */}
      <Hero3D pose={pose} accent={accent} />

      {/* HUD overlay framing the character — bracket marks */}
      <HudFrame accent={accent} />

      {/* prev / next nudge buttons */}
      <NudgeButton side="left" accent={accent} />
      <NudgeButton side="right" accent={accent} />
    </div>
  );
}

function Hero3D({ pose, accent }) {
  const mountRef = useRef(null);
  const stateRef = useRef({});
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [progress, setProgress] = useState(0);

  // map pose -> camera offsets
  const POSE = {
    "Idle":      { yaw: 0,    pitch: 0.05, dist: 1.00 },
    "Hero shot": { yaw: 0,    pitch: 0.10, dist: 0.90 },
    "3/4 turn":  { yaw: -0.5, pitch: 0.05, dist: 1.00 },
  };

  useEffect(() => {
    if (!mountRef.current) return;

    let cancelled = false;
    let cleanup = () => {};

    const init = () => {
      if (cancelled) return;
      const T = window.THREE;
      const Loader = window.GLTFLoader;
      const Orbit = window.OrbitControls;
      const Room = window.RoomEnvironment;
      if (!T || !Loader) {
        // wait for module to set globals
        window.addEventListener("three-ready", init, { once: true });
        return;
      }

      const mount = mountRef.current;
      const w = mount.clientWidth;
      const h = mount.clientHeight;

      const scene = new T.Scene();
      scene.background = null;

      const camera = new T.PerspectiveCamera(32, w / h, 0.1, 100);
      camera.position.set(0, 1.4, 4.2);

      const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      renderer.outputColorSpace = T.SRGBColorSpace;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      mount.appendChild(renderer.domElement);

      // env (subtle reflections)
      try {
        const pmrem = new T.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new Room(), 0.04).texture;
      } catch (e) { /* ignore */ }

      // accent-colored 3-point lighting
      const accentColor = new T.Color(accent);
      const key = new T.DirectionalLight(0xffffff, 1.2);
      key.position.set(2.5, 4, 3);
      scene.add(key);

      const rim = new T.DirectionalLight(accentColor, 2.4);
      rim.position.set(-3, 2.5, -2);
      scene.add(rim);

      const fill = new T.DirectionalLight(0xa8c0ff, 0.4);
      fill.position.set(-2, 1, 2);
      scene.add(fill);

      const ambient = new T.AmbientLight(0xffffff, 0.18);
      scene.add(ambient);

      // platform underglow disc
      const discGeo = new T.CircleGeometry(1.4, 64);
      const discMat = new T.MeshBasicMaterial({
        color: accentColor, transparent: true, opacity: 0.0, depthWrite: false,
      });
      const disc = new T.Mesh(discGeo, discMat);
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = -0.001;
      scene.add(disc);

      // controls (orbit but locked range)
      let controls = null;
      if (Orbit) {
        controls = new Orbit(camera, renderer.domElement);
        controls.enablePan = false;
        controls.enableZoom = false;
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.minPolarAngle = Math.PI / 2.6;
        controls.maxPolarAngle = Math.PI / 1.9;
        controls.target.set(0, 1.0, 0);
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.6;
      }

      // load GLB
      const loader = new Loader();
      let model = null;
      loader.load(
        "uploads/pixellabs-voodoo-doll-3767.glb",
        (gltf) => {
          if (cancelled) return;
          model = gltf.scene;

          // center & scale model so it fits ~2 units tall
          const box = new T.Box3().setFromObject(model);
          const size = new T.Vector3(); box.getSize(size);
          const center = new T.Vector3(); box.getCenter(center);
          const maxDim = Math.max(size.x, size.y, size.z);
          const targetH = 2.0;
          const scale = maxDim > 0 ? targetH / maxDim : 1;
          model.scale.setScalar(scale);
          // recompute box after scale, then center XZ and ground Y
          const box2 = new T.Box3().setFromObject(model);
          const c2 = new T.Vector3(); box2.getCenter(c2);
          model.position.x -= c2.x;
          model.position.z -= c2.z;
          model.position.y -= box2.min.y; // feet at y=0
          stateRef.current.groundY = 0;

          // animations (if any)
          if (gltf.animations && gltf.animations.length) {
            const mixer = new T.AnimationMixer(model);
            mixer.clipAction(gltf.animations[0]).play();
            stateRef.current.mixer = mixer;
          }

          model.traverse(o => {
            if (o.isMesh) {
              o.castShadow = true;
              if (o.material) {
                o.material.envMapIntensity = 0.8;
              }
            }
          });

          scene.add(model);
          stateRef.current.model = model;

          // re-aim camera based on actual size
          const dist = Math.max(3.2, maxDim * scale * 2.2);
          camera.position.set(0, targetH * 0.7, dist);
          if (controls) {
            controls.target.set(0, targetH * 0.5, 0);
            controls.update();
          }
          stateRef.current.baseDist = dist;
          setStatus("ready");
        },
        (e) => {
          if (e.lengthComputable) setProgress(e.loaded / e.total);
        },
        (err) => {
          console.error("GLB load failed", err);
          setStatus("error");
        }
      );

      // resize
      const onResize = () => {
        const W = mount.clientWidth;
        const H = mount.clientHeight;
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
        renderer.setSize(W, H);
      };
      window.addEventListener("resize", onResize);

      // animation loop
      let raf = 0;
      const clock = new T.Clock();
      const animate = () => {
        const dt = clock.getDelta();
        const t = clock.elapsedTime;

        if (stateRef.current.mixer) stateRef.current.mixer.update(dt);

        // gentle bob
        if (stateRef.current.model) {
          stateRef.current.model.position.y = (stateRef.current.groundY ?? 0) + Math.sin(t * 1.2) * 0.04;
        }

        // pulse disc
        discMat.opacity = 0.18 + Math.sin(t * 2) * 0.04;

        if (controls) controls.update();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(animate);
      };
      animate();

      stateRef.current = { ...stateRef.current, scene, camera, renderer, controls, rim, disc, ambient, key };

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        if (controls) controls.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
    };

    init();
    return () => { cancelled = true; cleanup(); };
  }, []);

  // react to accent changes
  useEffect(() => {
    const T = window.THREE;
    if (!T || !stateRef.current.rim) return;
    const c = new T.Color(accent);
    stateRef.current.rim.color = c;
    if (stateRef.current.disc) stateRef.current.disc.material.color = c;
  }, [accent]);

  // react to pose
  useEffect(() => {
    const T = window.THREE;
    const s = stateRef.current;
    if (!T || !s.camera || !s.controls) return;
    const p = POSE[pose] || POSE["Idle"];
    const r = (s.baseDist || 4.2) * p.dist;
    const x = Math.sin(p.yaw) * r;
    const z = Math.cos(p.yaw) * r;
    const y = 1.4 + p.pitch * 1.2;
    let frame = 0;
    const start = s.camera.position.clone();
    const end = new T.Vector3(x, y, z);
    const tween = () => {
      frame++;
      const k = Math.min(1, frame / 30);
      const ek = 1 - Math.pow(1 - k, 3);
      s.camera.position.lerpVectors(start, end, ek);
      s.controls.update();
      if (k < 1) requestAnimationFrame(tween);
    };
    tween();
  }, [pose]);

  return (
    <div style={{
      position: "relative", zIndex: 3,
      width: 520, height: 600,
      display: "grid", placeItems: "center",
    }}>
      <div ref={mountRef} style={{
        position: "absolute", inset: 0,
        cursor: "grab",
        filter: `drop-shadow(0 30px 36px rgba(0,0,0,.85))`,
      }}/>
      {status === "loading" && (
        <div style={{
          position: "absolute", inset: 0,
          display: "grid", placeItems: "center",
          color: accent, fontFamily: "JetBrains Mono, monospace",
          fontSize: 11, letterSpacing: ".22em",
          pointerEvents: "none",
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: 60, height: 60,
              border: "2px solid rgba(255,255,255,0.1)",
              borderTopColor: accent,
              borderRadius: "50%",
              animation: "spin-slow 1s linear infinite",
              margin: "0 auto 14px",
            }}/>
            ◉ LOADING MODEL · {Math.round(progress * 100)}%
          </div>
        </div>
      )}
      {status === "error" && (
        <div style={{
          position: "absolute", inset: 0,
          display: "grid", placeItems: "center",
          color: "var(--warn)", fontFamily: "JetBrains Mono, monospace",
          fontSize: 11, letterSpacing: ".15em",
          textAlign: "center", padding: 30,
          pointerEvents: "none",
        }}>
          ⚠ MODEL LOAD FAILED<br/>
          <span style={{ color: "var(--ink-3)", marginTop: 6, display: "block" }}>
            check uploads/ path
          </span>
        </div>
      )}
    </div>
  );
}

function HudFrame({ accent }) {
  // tactical brackets framing the character
  const Bracket = ({ style }) => (
    <span style={{
      position: "absolute",
      width: 22, height: 22,
      borderColor: accent,
      borderStyle: "solid",
      borderWidth: 0,
      filter: `drop-shadow(0 0 4px ${accent})`,
      ...style,
    }}/>
  );
  return (
    <div style={{ position: "absolute", inset: 60, pointerEvents: "none", zIndex: 4 }}>
      <Bracket style={{ top: 0,    left: 0,    borderTopWidth: 2, borderLeftWidth: 2 }}/>
      <Bracket style={{ top: 0,    right: 0,   borderTopWidth: 2, borderRightWidth: 2 }}/>
      <Bracket style={{ bottom: 0, left: 0,    borderBottomWidth: 2, borderLeftWidth: 2 }}/>
      <Bracket style={{ bottom: 0, right: 0,   borderBottomWidth: 2, borderRightWidth: 2 }}/>

      {/* center crosshair tick (top) */}
      <div style={{
        position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)",
        width: 1, height: 14, background: accent,
        boxShadow: `0 0 4px ${accent}`,
      }}/>
      <div style={{
        position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
        fontFamily: "JetBrains Mono, monospace",
        fontSize: 9, letterSpacing: ".2em", color: accent,
        whiteSpace: "nowrap",
      }}>◉ TARGET LOCK</div>

      {/* side scale ticks */}
      <div style={{
        position: "absolute", top: "50%", left: -18, transform: "translateY(-50%)",
        display: "flex", flexDirection: "column", gap: 6,
      }}>
        {[0,1,2,3,4,5].map(i => (
          <span key={i} style={{
            width: i === 2 ? 12 : 6, height: 1,
            background: i === 2 ? accent : "rgba(255,255,255,.3)",
          }}/>
        ))}
      </div>
    </div>
  );
}

function SilhouetteFigure({ accent }) {
  // simple SVG female cyberpunk silhouette as placeholder
  return (
    <svg viewBox="0 0 200 280" width="100%" height="100%" style={{ maxHeight: 380 }}>
      <defs>
        <linearGradient id="figGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.6"/>
          <stop offset="100%" stopColor={accent} stopOpacity="0.05"/>
        </linearGradient>
      </defs>
      {/* head */}
      <ellipse cx="100" cy="38" rx="22" ry="28" fill="url(#figGrad)" stroke={accent} strokeWidth="1.5"/>
      {/* visor */}
      <rect x="80" y="32" width="40" height="6" fill={accent} opacity="0.9"/>
      {/* hair shape */}
      <path d="M 78 30 Q 80 14 100 12 Q 122 14 122 32 L 124 50 L 118 38 L 116 28 L 102 20 L 86 30 Z" fill={accent} opacity=".25"/>
      {/* neck */}
      <rect x="92" y="62" width="16" height="10" fill="url(#figGrad)" stroke={accent} strokeWidth="1"/>
      {/* shoulders / coat */}
      <path d="M 60 80 Q 100 66 140 80 L 150 200 Q 100 215 50 200 Z" fill="url(#figGrad)" stroke={accent} strokeWidth="1.5"/>
      {/* coat seam */}
      <line x1="100" y1="72" x2="100" y2="200" stroke={accent} strokeWidth="0.8" strokeDasharray="2 3"/>
      {/* arm raised */}
      <path d="M 140 80 Q 162 100 156 130 Q 144 150 130 132 Q 122 116 132 100" fill="url(#figGrad)" stroke={accent} strokeWidth="1.3"/>
      {/* arm down */}
      <path d="M 60 80 Q 42 130 50 200" fill="none" stroke={accent} strokeWidth="1.5"/>
      {/* legs */}
      <path d="M 70 200 Q 70 240 76 270 L 88 272 Q 90 240 90 200 Z" fill="url(#figGrad)" stroke={accent} strokeWidth="1.3"/>
      <path d="M 130 200 Q 130 240 124 270 L 112 272 Q 110 240 110 200 Z" fill="url(#figGrad)" stroke={accent} strokeWidth="1.3"/>
      {/* glowing chestplate accent */}
      <circle cx="100" cy="110" r="6" fill={accent} opacity="0.9"/>
      <circle cx="100" cy="110" r="10" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.5"/>
    </svg>
  );
}

function Platform({ accent }) {
  return (
    <div style={{
      position: "absolute", left: "50%", bottom: 16,
      transform: "translateX(-50%)",
      width: 420, height: 90,
      pointerEvents: "none",
      zIndex: 1,
    }}>
      <svg viewBox="0 0 420 90" width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="platGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.7"/>
            <stop offset="60%" stopColor={accent} stopOpacity="0.2"/>
            <stop offset="100%" stopColor={accent} stopOpacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="210" cy="45" rx="200" ry="36" fill="url(#platGrad)"/>
        <ellipse cx="210" cy="45" rx="200" ry="36" fill="none" stroke={accent} strokeWidth="2" opacity="0.9"/>
        <ellipse cx="210" cy="42" rx="180" ry="30" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.6" strokeDasharray="4 4"/>
        <ellipse cx="210" cy="38" rx="156" ry="22" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.4" strokeDasharray="2 5"/>
        {/* tick marks */}
        {[0, 60, 120, 180, 240, 300].map(deg => {
          const r = (deg * Math.PI) / 180;
          const x1 = 210 + Math.cos(r) * 200;
          const y1 = 45 + Math.sin(r) * 36;
          const x2 = 210 + Math.cos(r) * 210;
          const y2 = 45 + Math.sin(r) * 38;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth="2"/>;
        })}
      </svg>
    </div>
  );
}

function NudgeButton({ side, accent }) {
  return (
    <button className="btn" style={{
      position: "absolute",
      [side]: -10, top: "50%",
      transform: "translateY(-50%)",
      width: 44, height: 44,
      background: "rgba(11,13,18,0.8)",
      border: `1px solid ${accent}66`,
      borderRadius: "50%",
      backdropFilter: "blur(6px)",
      color: accent,
      fontSize: 16,
      display: "grid", placeItems: "center",
      zIndex: 4,
    }}>
      {side === "left" ? "←" : "→"}
    </button>
  );
}

function NamePlate() {
  return (
    <div style={{
      position: "absolute", bottom: 80, left: "50%",
      transform: "translateX(-50%)",
      textAlign: "center",
      zIndex: 5,
    }}>
      <div style={{
        fontSize: 36, fontWeight: 700, letterSpacing: ".06em",
        textShadow: "0 0 16px var(--neon-glow)",
      }} className="anim-flicker">
        NIX_07
      </div>
      <div style={{
        height: 1, width: 120, margin: "4px auto",
        background: "var(--neon)",
        boxShadow: "0 0 6px var(--neon-glow)",
      }}/>
      <div className="eyebrow">HALO WRAITHS · NEON HARBOR · LVL 42</div>
    </div>
  );
}

// =================== RIGHT RAIL ===================
function RightRail({ accent, crew }) {
  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <BattlePassCard accent={accent}/>
      <BundleCard accent={accent}/>
      <CrewCard crew={crew}/>
    </aside>
  );
}

function BattlePassCard({ accent }) {
  return (
    <div className="card" style={{ padding: 16 }}>
      <Corners />
      <div className="eyebrow">BATTLE PASS · S07</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: ".15em", marginTop: 4 }}>42d LEFT</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 10 }}>
        <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1 }}>LVL 42</div>
        <div style={{ fontSize: 13, color: "var(--ink-3)" }}>/ 100</div>
      </div>
      <div style={{ marginTop: 14 }}>
        <div style={{
          height: 6, background: "rgba(255,255,255,0.06)",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            width: "71%",
            background: `linear-gradient(90deg, ${accent}80, ${accent})`,
            animation: "barFill 1.4s ease-out",
          }}/>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
          <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>2,140 / 3,000 XP</span>
          <span className="mono" style={{ fontSize: 10, color: accent }}>+860 → LVL 43</span>
        </div>
      </div>

      {/* Next reward preview */}
      <div style={{
        marginTop: 14, padding: 10,
        border: "1px solid var(--line)",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{
          width: 36, height: 36,
          background: `linear-gradient(135deg, ${accent}40, transparent)`,
          border: `1px solid ${accent}`,
          display: "grid", placeItems: "center",
          color: accent, fontSize: 16,
        }}>◇</div>
        <div style={{ flex: 1 }}>
          <div className="eyebrow" style={{ fontSize: 9 }}>NEXT REWARD · LVL 43</div>
          <div style={{ fontSize: 12, fontWeight: 600, marginTop: 2 }}>Wraith Spray "GHOST"</div>
        </div>
      </div>
      <button className="btn-ghost btn" style={{ width: "100%", marginTop: 12 }}>VIEW REWARDS →</button>
    </div>
  );
}

function BundleCard({ accent }) {
  return (
    <div className="card" style={{ padding: 16, position: "relative" }}>
      <Corners />
      <div style={{
        position: "absolute", top: 12, right: 12,
        padding: "2px 8px",
        background: accent, color: "#02110a",
        fontSize: 9, fontWeight: 700, letterSpacing: ".15em",
      }}>−40%</div>
      <div className="eyebrow">FEATURED BUNDLE</div>
      <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6, lineHeight: 1.15, letterSpacing: "-.01em" }}>
        Neon Harbor<br/>
        Starter Pack
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
        {["Skin", "Glide", "Spray", "+5"].map((t, i) => (
          <div key={t} style={{
            flex: 1, aspectRatio: "1",
            border: `1px solid ${i === 3 ? accent : "var(--line-2)"}`,
            background: i === 3 ? `${accent}20` : "rgba(255,255,255,0.02)",
            display: "grid", placeItems: "center",
            fontSize: 10, fontWeight: 700,
            color: i === 3 ? accent : "var(--ink-3)",
            letterSpacing: ".1em",
          }}>{t}</div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 14 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: accent }}>2,000</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", letterSpacing: ".15em" }}>VOLT</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink-4)", textDecoration: "line-through", marginLeft: "auto" }}>3,400</span>
      </div>
      <button className="btn btn-primary" style={{ width: "100%", marginTop: 12, padding: "12px 16px", fontSize: 13 }}>
        BUY BUNDLE ◈
      </button>
    </div>
  );
}

function CrewCard({ crew }) {
  return (
    <div className="card" style={{ padding: 16 }}>
      <Corners />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div className="eyebrow">CREW</div>
        <span className="mono" style={{ fontSize: 11, color: "var(--neon)" }}>
          {crew.filter(c => c.status !== "offline").length}/{crew.length} ONLINE
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
        {crew.map(c => (
          <div key={c.tag} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: 8,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--line)",
          }}>
            <div style={{
              width: 28, height: 28,
              background: c.status === "offline" ? "rgba(255,255,255,0.04)" : "var(--neon-soft)",
              border: `1px solid ${c.status === "offline" ? "var(--line-2)" : "var(--neon)"}`,
              display: "grid", placeItems: "center",
              fontSize: 10, fontWeight: 700,
              color: c.status === "offline" ? "var(--ink-3)" : "var(--neon)",
              fontFamily: "JetBrains Mono",
            }}>{c.tag.slice(0,2)}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2 }}>{c.tag}</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 2 }}>
                LVL {c.lvl} · {c.state}
              </div>
            </div>
            <span style={{
              width: 6, height: 6, borderRadius: 3,
              background: c.status === "online" ? "var(--neon)" :
                          c.status === "ingame" ? "#ffb020" : "var(--ink-4)",
              boxShadow: c.status !== "offline" ? "0 0 6px currentColor" : "none",
            }}/>
          </div>
        ))}
      </div>
      <button className="btn-ghost btn" style={{ width: "100%", marginTop: 12 }}>+ INVITE FRIEND</button>
    </div>
  );
}

// =================== BOTTOM BAR ===================
function BottomBar() {
  return (
    <footer style={{
      position: "fixed", bottom: 0, left: 0, right: 0, height: 40,
      background: "linear-gradient(0deg, rgba(6,7,10,0.95), rgba(6,7,10,0.7))",
      backdropFilter: "blur(8px)",
      borderTop: "1px solid var(--line)",
      display: "flex", alignItems: "center", gap: 24,
      padding: "0 28px",
      zIndex: 50,
      fontSize: 11,
    }}>
      <div style={{ display: "flex", gap: 18 }}>
        {["STORE", "SOCIAL", "REPLAYS", "SETTINGS"].map(x => (
          <button key={x} className="btn" style={{
            background: "transparent", color: "var(--ink-3)",
            padding: "4px 0", letterSpacing: ".2em", fontSize: 10,
          }}>◯ {x}</button>
        ))}
      </div>
      <div style={{ flex: 1 }}/>
      <div className="mono" style={{ display: "flex", gap: 18, color: "var(--ink-3)", fontSize: 10, letterSpacing: ".1em" }}>
        <span><span style={{ color: "var(--neon)" }}>⌁</span> 28ms</span>
        <span>NEON HARBOR · NA-EAST</span>
        <span><span style={{ color: "var(--neon)" }}>●</span> 2.4M ONLINE</span>
        <span>PATCH v0.7.21</span>
      </div>
    </footer>
  );
}

// =================== OVERLAYS ===================
function MatchmakingOverlay({ state, mode, onCancel }) {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(6,7,10,0.85)",
      backdropFilter: "blur(8px)",
      display: "grid", placeItems: "center",
      animation: "fadeUp .3s ease",
    }}>
      <div style={{
        textAlign: "center", padding: 40,
        border: "1px solid var(--neon)",
        background: "rgba(11,13,18,0.95)",
        minWidth: 400,
        boxShadow: "0 0 60px var(--neon-glow)",
      }}>
        <Corners />
        <div className="eyebrow" style={{ color: "var(--neon)" }}>
          {state === "found" ? "◉ MATCH FOUND" : "◉ SEARCHING"}
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, marginTop: 12, letterSpacing: "-.02em" }}>
          {mode.toUpperCase()}
        </div>
        {state === "searching" && (
          <>
            <div style={{
              width: 60, height: 60, margin: "20px auto",
              border: "2px solid var(--line)",
              borderTopColor: "var(--neon)",
              borderRadius: "50%",
              animation: "spin-slow 1s linear infinite",
            }}/>
            <div className="mono" style={{ fontSize: 12, color: "var(--ink-3)", letterSpacing: ".15em" }}>
              MATCHING WITH 99 OPERATORS
            </div>
          </>
        )}
        {state === "found" && (
          <>
            <div style={{ fontSize: 14, color: "var(--ink-2)", marginTop: 16 }}>
              Lobby ready. Drop in 5 seconds.
            </div>
            <button className="btn btn-primary" style={{ marginTop: 24, padding: "14px 40px" }}>
              JOIN MATCH ▶
            </button>
          </>
        )}
        <button className="btn-ghost btn" onClick={onCancel} style={{ marginTop: 16 }}>
          {state === "found" ? "DECLINE" : "CANCEL"}
        </button>
      </div>
    </div>
  );
}

function EquipOverlay({ slot, onClose }) {
  const items = [
    { name: slot.name, rarity: slot.rarity, equipped: true },
    { name: "Standard Issue",  rarity: "Common", equipped: false },
    { name: "Recon Variant",   rarity: "Rare",   equipped: false },
    { name: "Black Ice",       rarity: "Epic",   equipped: false },
    { name: "Pulse Mk-II",     rarity: "Rare",   equipped: false },
  ];
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(6,7,10,0.85)",
      backdropFilter: "blur(6px)",
      display: "grid", placeItems: "center",
      animation: "fadeUp .25s ease",
    }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: 560, padding: 24,
        background: "rgba(11,13,18,0.98)",
        border: `1px solid ${RARITY_COLOR[slot.rarity]}`,
        boxShadow: `0 0 40px ${RARITY_COLOR[slot.rarity]}40`,
        position: "relative",
      }}>
        <Corners />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
          <div className="eyebrow" style={{ color: RARITY_COLOR[slot.rarity] }}>
            {slot.slot} · LOCKER
          </div>
          <button className="btn" onClick={onClose} style={{
            background: "transparent", color: "var(--ink-3)", fontSize: 18, padding: 4,
          }}>✕</button>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 18 }}>
          {slot.slot.charAt(0) + slot.slot.slice(1).toLowerCase()} Slot
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {items.map((it, i) => (
            <div key={i} style={{
              padding: 12, aspectRatio: "1",
              border: `1px solid ${it.equipped ? RARITY_COLOR[it.rarity] : "var(--line)"}`,
              background: it.equipped ? `${RARITY_COLOR[it.rarity]}15` : "rgba(255,255,255,0.02)",
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              cursor: "pointer",
            }}>
              <div className="eyebrow" style={{ fontSize: 9, color: RARITY_COLOR[it.rarity] }}>
                {it.rarity.toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2 }}>{it.name}</div>
                {it.equipped && (
                  <div className="mono" style={{ fontSize: 9, color: "var(--neon)", marginTop: 4, letterSpacing: ".15em" }}>
                    ◉ EQUIPPED
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 18, padding: "12px 16px", fontSize: 13 }}>
          OPEN FULL LOCKER →
        </button>
      </div>
    </div>
  );
}

// =================== UTILS ===================
function Corners() {
  return (<>
    <span className="corner tl"/><span className="corner tr"/>
    <span className="corner bl"/><span className="corner br"/>
  </>);
}

function hexA(hex, a) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0,2), 16);
  const g = parseInt(h.slice(2,4), 16);
  const b = parseInt(h.slice(4,6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
