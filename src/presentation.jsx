 import React from 'react'
import {
  Deck, Slide, Heading, Text, Notes, FlexBox, Box, DeckContext, Appear,
} from 'spectacle'
import { theme, NAVY, SLATE, MUTED, TEAL, BLUE, BG, WHITE, BORDER } from './theme.js'

// ── Design helpers ──────────────────────────────────────────────────────────

const G = ({ children, from = TEAL, to = BLUE }) => (
  <span style={{
    background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  }}>{children}</span>
)

const Rule = ({ color = TEAL, width = 40 }) => (
  <Box style={{
    height: 3,
    width,
    background: `linear-gradient(to right, ${color}, ${color}44)`,
    borderRadius: 2,
    marginBottom: 24,
  }} />
)

// ── Slide base styles ───────────────────────────────────────────────────────
const SW = { backgroundColor: WHITE, padding: '52px 72px' }

// ── Requirements evolutie ────────────────────────────────────────────────────

const GHERKIN = `Feature: Employee Management
  As a logged-in user
  I want to create, update, and delete employee records
  So that the team roster stays accurate

  Background:
    Given I am logged in
    And I am on the Employees page

  # ── Creating an employee ──────────────────────────────────

  Scenario: Opening the Add Employee modal
    When I click the "Add Employee" button in the page header
    Then the Employee Form modal opens in create mode
    And the modal title is "Add Employee"
    And all form fields are empty
    And the first input (First Name) receives focus automatically`

function gherkinLine(line, i) {
  const tr = line.trimStart()
  const pad = line.length - tr.length
  const ws = ' '.repeat(pad)
  if (tr.startsWith('#'))
    return <div key={i}><span style={{ color: '#64748b' }}>{ws}{tr}</span></div>
  const sectionKws = ['Feature:', 'Background:', 'Scenario:', 'Scenario Outline:', 'Examples:']
  for (const kw of sectionKws)
    if (tr.startsWith(kw))
      return <div key={i}><span style={{ color: '#0d9488', fontWeight: 700 }}>{ws}{kw}</span><span style={{ color: '#e2e8f0' }}>{tr.slice(kw.length)}</span></div>
  const narrativeKws = ['As a ', 'I want ', 'So that ']
  for (const kw of narrativeKws)
    if (tr.startsWith(kw))
      return <div key={i}><span style={{ color: '#818cf8', fontStyle: 'italic' }}>{ws}{kw}</span><span style={{ color: '#c7d2fe', fontStyle: 'italic' }}>{tr.slice(kw.length)}</span></div>
  const stepKws = ['Given ', 'When ', 'Then ', 'And ', 'But ']
  for (const kw of stepKws)
    if (tr.startsWith(kw))
      return <div key={i}><span style={{ color: '#38bdf8', fontWeight: 600 }}>{ws}{kw}</span><span style={{ color: '#e2e8f0' }}>{tr.slice(kw.length)}</span></div>
  return <div key={i}><span style={{ color: '#94a3b8' }}>{line || ' '}</span></div>
}

function RequirementsEvolutie({ phase }) {
  const ff = 'Inter, sans-serif'
  const configs = [
    {
      dark: false, accent: SLATE,
      eyebrow: '1 van 3 · Requirements — Voor AI',
      headline: 'Één reviewer. Alle vragen tegelijk.',
      bullets: [
        'Tech Team reviewt kwaliteit, functioneel én intent in één reviewmoment.',
        'Drie soorten expertise, één overbelaste reviewronde.',
        'Systematische checks vallen weg tussen de grote discussies.',
      ],
    },
    {
      dark: true, accent: TEAL,
      eyebrow: '1 van 3 · Requirements — Fase 1',
      headline: 'AI doet de kwaliteitscheck.',
      bullets: [
        "AI Agent screent elk requirement: tegenstrijdigheden, ontbrekende scenario's, onduidelijkheden.",
        'Analist bewaakt de functionele intent: is dit wat de klant écht nodig heeft?',
        'Tech Lead checkt de technische fit: past dit in het huidige technische design?',
      ],
    },
    {
      dark: true, accent: BLUE,
      eyebrow: '1 van 3 · Requirements — Fase 2',
      headline: 'De AIGeneer schrijft mee.',
      bullets: [
        "Requirements én BDD-scenario's in Gherkin worden door de AIGeneer opgesteld — een AI Agent valideert ze op volledigheid en consistentie.",
        'AIGeneer blijft eindverantwoordelijk: AI ondersteunt, mens beslist.',
        "Die feature files worden straks de bron voor je acceptance tests — één investering, twee keer rendement.",
      ],
    },
  ]
  const c = configs[phase]
  const bg = c.dark ? NAVY : BG
  const headlineColor = c.dark ? WHITE : NAVY
  const textColor = c.dark ? `${WHITE}CC` : SLATE
  const eyebrowColor = c.dark ? c.accent : MUTED
  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: bg, display: 'flex', overflow: 'hidden' }}>
      {/* Content column */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '52px 80px', boxSizing: 'border-box', minWidth: 0 }}>
        {c.dark && <>
          <div style={{ position: 'absolute', right: -60, top: -60, width: 300, height: 300, borderRadius: '50%', border: `1px solid ${c.accent}18`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 20, top: 20, width: 160, height: 160, borderRadius: '50%', border: `1px solid ${c.accent}10`, pointerEvents: 'none' }} />
        </>}
        <p style={{ color: eyebrowColor, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: ff }}>{c.eyebrow}</p>
        <div style={{ height: 3, width: 40, background: `linear-gradient(to right, ${c.accent}, ${c.accent}44)`, borderRadius: 2, marginBottom: 28 }} />
        <p style={{ color: headlineColor, fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.1, margin: '0 0 36px', fontFamily: ff, maxWidth: '90%' }}>{c.headline}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {c.bullets.map((b, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <span style={{ color: c.accent, fontSize: '1.1rem', lineHeight: 1.5, fontFamily: ff, flexShrink: 0 }}>—</span>
              <p style={{ color: textColor, fontSize: '1.0rem', lineHeight: 1.6, margin: 0, fontFamily: ff }}>{b}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Illustration panel — sprite sheet, one scene per phase */}
      <div style={{
        width: '36%',
        flexShrink: 0,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: c.dark ? NAVY : BG,
        borderLeft: c.dark ? `1px solid ${c.accent}18` : `1px solid ${SLATE}15`,
      }}>
        <img alt="" src="/Gemini_Generated_Image_hhm3vwhhm3vwhhm3.png" style={{
          width: 'auto',
          height: '306%',
          position: 'absolute',
          top: `calc(${-phase * 100}% - 1%)`,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'block',
        }} />
      </div>
      {phase === 2 && (
        <Appear>
          <div style={{
            position: 'absolute', inset: 0, zIndex: 10,
            background: NAVY,
            display: 'flex',
          }}>
            {/* Left: context */}
            <div style={{ width: '34%', flexShrink: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '56px 52px', borderRight: `1px solid ${BLUE}20` }}>
              <p style={{ color: BLUE, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: ff }}>
                Voorbeeld
              </p>
              <div style={{ height: 3, width: 40, background: `linear-gradient(to right, ${BLUE}, ${TEAL})`, borderRadius: 2, marginBottom: 28 }} />
              <p style={{ color: WHITE, fontSize: '2rem', fontWeight: 900, lineHeight: 1.15, margin: '0 0 24px', fontFamily: ff }}>
                BDD-scenario
              </p>
              <p style={{ color: `${WHITE}66`, fontSize: '0.88rem', lineHeight: 1.7, margin: 0, fontFamily: ff }}>
                Een <strong style={{ color: `${WHITE}99` }}>Gherkin</strong> feature file — leesbaar voor zowel business als dev.
              </p>
              <p style={{ color: `${WHITE}44`, fontSize: '0.78rem', lineHeight: 1.65, margin: '20px 0 0', fontFamily: ff }}>
                Dezelfde feature file is straks de bron voor de geautomatiseerde acceptance tests.
              </p>
            </div>
            {/* Right: code */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 52px' }}>
              <pre style={{
                fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
                fontSize: '0.82rem', lineHeight: 1.8, margin: 0,
                whiteSpace: 'pre', background: `${WHITE}05`,
                border: `1px solid ${BLUE}25`, borderRadius: 10,
                padding: '28px 36px', width: '100%',
              }}>
                {GHERKIN.split('\n').map((line, i) => gherkinLine(line, i))}
              </pre>
            </div>
          </div>
        </Appear>
      )}
    </div>
  )
}


// ── Code evolutie ────────────────────────────────────────────────────────────

function CodeEvolutie({ phase }) {
  const ff = 'Inter, sans-serif'
  const configs = [
    {
      dark: false, accent: SLATE,
      eyebrow: '2 van 3 · Code-ontwikkeling — Voor AI',
      headline: 'Developer doet alles zelf.',
      bullets: [
        'Van technische analyse tot pull request: één persoon, alles tegelijk.',
        'De PR review als enig vangnet: code quality, context en architectuur — allemaal in één review.',
        'Hoog volume, hoge mentale belasting, trage feedback loop.',
      ],
    },
    {
      dark: true, accent: TEAL,
      eyebrow: '2 van 3 · Code-ontwikkeling — Fase 1',
      headline: 'AI versnelt de uitvoering.',
      bullets: [
        'Implementatie en unit tests AI-assisted: developer stuurt, AI voert uit.',
        'PR review gesplitst: een AI Agent doet de eerste pass (conventies, bugs, code smells), het team focust op context en intent.',
        'Minder routinewerk schrijven — meer tijd voor wat écht telt.',
      ],
    },
    {
      dark: true, accent: BLUE,
      eyebrow: '2 van 3 · Code-ontwikkeling — Fase 2',
      headline: 'AI Agent schrijft en test de code.',
      bullets: [
        "AI Agent implementeert volledig op basis van de BDD-scenario's — inclusief unit- en acceptance tests.",
        'AIGeneer bewaakt de architectuur en keurt goed via een grondige PR review.',
        'Technische kennis verschuift van code schrijven naar code beoordelen. De driving seat blijft bij de mens.',
      ],
    },
  ]
  const c = configs[phase]
  const bg = c.dark ? NAVY : BG
  const headlineColor = c.dark ? WHITE : NAVY
  const textColor = c.dark ? `${WHITE}CC` : SLATE
  const eyebrowColor = c.dark ? c.accent : MUTED
  const cornerImgs = ['/img.png', '/img_1.png', '/img_3.png']
  const cornerImg = cornerImgs[phase]
  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: bg, overflow: 'hidden' }}>
      {/* Decorative circles for dark slides */}
      {c.dark && <>
        <div style={{ position: 'absolute', right: -80, top: -80, width: 420, height: 420, borderRadius: '50%', border: `1px solid ${c.accent}18`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 40, top: 40, width: 220, height: 220, borderRadius: '50%', border: `1px solid ${c.accent}10`, pointerEvents: 'none' }} />
      </>}
      {/* Corner background image */}
      {cornerImg && <img alt="" src={cornerImg} style={{
        position: 'absolute', bottom: -80, right: -80,
        width: 520, height: 520,
        pointerEvents: 'none',
        opacity: 0.50,
        maskImage: 'radial-gradient(ellipse 80% 80% at 80% 80%, black 30%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 80% 80%, black 30%, transparent 75%)',
      }} />}
      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '52px 96px', boxSizing: 'border-box' }}>
        <p style={{ color: eyebrowColor, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: ff }}>{c.eyebrow}</p>
        <div style={{ height: 3, width: 40, background: `linear-gradient(to right, ${c.accent}, ${c.accent}44)`, borderRadius: 2, marginBottom: 28 }} />
        <p style={{ color: headlineColor, fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.1, margin: '0 0 36px', fontFamily: ff, maxWidth: '68%' }}>{c.headline}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: '65%' }}>
          {c.bullets.map((b, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <span style={{ color: c.accent, fontSize: '1.1rem', lineHeight: 1.5, fontFamily: ff, flexShrink: 0 }}>—</span>
              <p style={{ color: textColor, fontSize: '1.0rem', lineHeight: 1.6, margin: 0, fontFamily: ff }}>{b}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Testing timeline SVG ─────────────────────────────────────────────────────

function TestingTimeline({ phase, dark }) {
  const ff = 'Inter, sans-serif'
  const W = 1200, H = 110, Y = 44
  const nodes = [
    { x: 100,  label: 'Requirements' },
    { x: 390,  label: 'Development'  },
    { x: 720,  label: 'Testing'      },
    { x: 1060, label: 'Delivery'     },
  ]
  const mutedLine  = dark ? 'rgba(255,255,255,0.15)' : 'rgba(71,85,105,0.22)'
  const mutedDot   = dark ? 'rgba(255,255,255,0.20)' : 'rgba(71,85,105,0.28)'
  const labelColor = dark ? 'rgba(255,255,255,0.38)' : 'rgba(71,85,105,0.55)'

  const segColor = (i) => {
    if (phase === 0) return i === 2 ? 'rgba(239,68,68,0.55)' : mutedLine
    if (phase === 1) return i >= 1 ? 'rgba(13,148,136,0.45)' : mutedLine
    return 'rgba(34,197,94,0.55)'
  }

  const nodeStyle = (i) => {
    if (phase === 0) {
      if (i === 3) return { r: 16, fill: null, stroke: '#ef4444', sw: 2.5, icon: '!', ic: '#ef4444' }
      return { r: 5, fill: mutedDot, stroke: null, sw: 0, icon: null }
    }
    if (phase === 1) {
      if (i === 1) return { r: 14, fill: '#0d9488', stroke: null, sw: 0, icon: '✓', ic: '#fff' }
      if (i === 2) return { r: 14, fill: '#0d9488', stroke: null, sw: 0, icon: '✓', ic: '#fff' }
      if (i === 3) return { r: 8,  fill: null, stroke: 'rgba(13,148,136,0.4)', sw: 2, icon: null }
      return { r: 5, fill: mutedDot, stroke: null, sw: 0, icon: null }
    }
    return { r: 14, fill: '#22c55e', stroke: null, sw: 0, icon: '✓', ic: '#fff' }
  }

  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} style={{ fontFamily: ff, display: 'block' }}>
      {nodes.slice(0, -1).map((n, i) => (
        <line key={i} x1={n.x} y1={Y} x2={nodes[i + 1].x} y2={Y}
          stroke={segColor(i)} strokeWidth={2}
          strokeDasharray={phase === 0 && i === 2 ? '7 5' : undefined} />
      ))}
      {nodes.map((node, i) => {
        const s = nodeStyle(i)
        return (
          <g key={i}>
            {s.fill
              ? <circle cx={node.x} cy={Y} r={s.r} fill={s.fill} />
              : <circle cx={node.x} cy={Y} r={s.r} fill="none" stroke={s.stroke} strokeWidth={s.sw} />}
            {s.icon && (
              <text x={node.x} y={Y + 5} textAnchor="middle" fill={s.ic}
                fontSize={s.icon === '!' ? 14 : 12} fontWeight="bold">{s.icon}</text>
            )}
            <text x={node.x} y={Y + s.r + 18} textAnchor="middle"
              fill={labelColor} fontSize={10.5} letterSpacing="0.04em">{node.label}</text>
          </g>
        )
      })}
      {phase === 0 && (
        <text x={1060} y={Y - 26} textAnchor="middle" fill="#ef4444"
          fontSize={10} opacity={0.8} letterSpacing="0.08em">LAAT ONTDEKT</text>
      )}
      {phase === 1 && (
        <g>
          <rect x={511} y={Y - 38} width={88} height={19} rx={3} fill="#0d9488" fillOpacity={0.15} />
          <text x={555} y={Y - 24} textAnchor="middle" fill="#0d9488"
            fontSize={9.5} letterSpacing="0.1em">AI‑ASSISTED</text>
        </g>
      )}
      {phase === 2 && (
        <g>
          <rect x={1016} y={Y - 38} width={88} height={19} rx={3} fill="#22c55e" fillOpacity={0.15} />
          <text x={1060} y={Y - 24} textAnchor="middle" fill="#22c55e"
            fontSize={9.5} letterSpacing="0.1em">CI/CD AUTO</text>
        </g>
      )}
    </svg>
  )
}

// ── Testing evolutie ─────────────────────────────────────────────────────────

function TestingEvolutie({ phase }) {
  const ff = 'Inter, sans-serif'
  const configs = [
    {
      dark: false, accent: SLATE,
      eyebrow: '3 van 3 · Testing & Delivery — Voor AI',
      headline: 'Vakwerk. Maar laat en arbeidsintensief.',
      bullets: [
        "Requirements en testscenario's werden zorgvuldig opgesteld — door mensen met kennis van zaken, maar op twee aparte sporen.",
        'Verificatie gebeurde aan het einde van het traject — pas daar wist je zeker of het klopte.',
        'Hoe later een fout opduikt, hoe duurder de oplossing. Dat is geen verwijt — dat is gewoon hoe het werkt.',
      ],
    },
    {
      dark: true, accent: TEAL,
      eyebrow: '3 van 3 · Testing & Delivery — Fase 1',
      headline: 'AI-assisted testing.',
      bullets: [
        "QA-Engineer schrijft scenario's en tests met AI-hulp: sneller, hogere test coverage.",
        'AI genereert de randgevallen die een mens zou missen.',
        'QA-Engineer focust op intentie en gedrag — niet meer op checklist werk.',
      ],
    },
    {
      dark: true, accent: BLUE,
      eyebrow: '3 van 3 · Testing & Delivery — Fase 2',
      headline: 'Alles komt samen.',
      bullets: [
        "De BDD-scenario's uit stap 1 zijn de bron: een AI Agent genereert de volledige E2E test suite.",
        '"Is dit wat de klant wil?" werd al beantwoord in de requirements fase — niet op het einde.',
        'AIGeneer keurt goed op gedrag en intent. CI/CD deployt automatisch.',
      ],
    },
  ]
  const c = configs[phase]
  const bg = c.dark ? NAVY : BG
  const headlineColor = c.dark ? WHITE : NAVY
  const textColor = c.dark ? `${WHITE}CC` : SLATE
  const eyebrowColor = c.dark ? c.accent : MUTED
  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: bg, overflow: 'hidden' }}>
      {c.dark && <>
        <div style={{ position: 'absolute', right: -80, top: -80, width: 420, height: 420, borderRadius: '50%', border: `1px solid ${c.accent}18`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 40, top: 40, width: 220, height: 220, borderRadius: '50%', border: `1px solid ${c.accent}10`, pointerEvents: 'none' }} />
      </>}
      <div style={{ position: 'absolute', bottom: 36, left: 0, right: 0, pointerEvents: 'none', opacity: 0.65 }}>
        <TestingTimeline phase={phase} dark={c.dark} />
      </div>
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '52px 96px 160px', boxSizing: 'border-box' }}>
        <p style={{ color: eyebrowColor, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: ff }}>{c.eyebrow}</p>
        <div style={{ height: 3, width: 40, background: `linear-gradient(to right, ${c.accent}, ${c.accent}44)`, borderRadius: 2, marginBottom: 28 }} />
        <p style={{ color: headlineColor, fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.1, margin: '0 0 36px', fontFamily: ff, maxWidth: '78%' }}>{c.headline}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: '65%' }}>
          {c.bullets.map((b, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <span style={{ color: c.accent, fontSize: '1.1rem', lineHeight: 1.5, fontFamily: ff, flexShrink: 0 }}>—</span>
              <p style={{ color: textColor, fontSize: '1.0rem', lineHeight: 1.6, margin: 0, fontFamily: ff }}>{b}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


// ── Presentation ────────────────────────────────────────────────────────────

function ClickToAdvance() {
  const { stepForward } = React.useContext(DeckContext)
  React.useEffect(() => {
    const handleClick = (e) => {
      if (e.target.closest('button, a, input, select, textarea')) return
      stepForward()
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [stepForward])
  return null
}

export default function Presentation() {
  return (
    <Deck theme={theme} template={() => null}>
      <ClickToAdvance />

      {/* ── 1. Titelpagina ──────────────────────────────────────────── */}
      <Slide style={{ ...SW, padding: 0 }}>
        {/* Absolute full-bleed layout to bypass Spectacle's content wrapper */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
          {/* Left accent bar */}
          <div style={{
            width: 6,
            background: `linear-gradient(to bottom, ${TEAL}, ${BLUE})`,
            flexShrink: 0,
          }} />
          {/* Main content */}
          <div style={{ flex: 1, padding: '56px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p style={{
              color: MUTED,
              fontSize: '0.68rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 600,
              margin: '0 0 32px',
              fontFamily: 'Inter, sans-serif',
            }}>
              Interne sessie · Collide × The Value Hub
            </p>
            <h1 style={{
              color: NAVY,
              fontSize: '3.8rem',
              fontWeight: 900,
              lineHeight: 1.1,
              margin: '0 0 24px',
              fontFamily: 'Inter, sans-serif',
              textAlign: 'left',
            }}>
              AI in ons<br />
              <G from={TEAL} to={BLUE}>ontwikkelingsproces</G>
            </h1>
            <p style={{ color: SLATE, fontSize: '1.15rem', margin: '0 0 60px', fontWeight: 300, fontFamily: 'Inter, sans-serif' }}>
              Van snelheid naar beheersbaarheid — en terug
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
              <div>
                <p style={{ color: NAVY, fontSize: '1rem', fontWeight: 700, margin: '0 0 4px', fontFamily: 'Inter, sans-serif' }}>Berten De Schutter</p>
                <p style={{ color: TEAL, fontSize: '0.85rem', margin: 0, fontFamily: 'Inter, sans-serif' }}>Collide</p>
              </div>
              <div style={{ width: 1, background: BORDER, margin: '0 36px', height: 32 }} />
              <div>
                <p style={{ color: NAVY, fontSize: '1rem', fontWeight: 700, margin: '0 0 4px', fontFamily: 'Inter, sans-serif' }}>Rubin Beckers</p>
                <p style={{ color: BLUE, fontSize: '0.85rem', margin: 0, fontFamily: 'Inter, sans-serif' }}>The Value Hub</p>
              </div>
            </div>
          </div>
          {/* Right image panel — replace img src with generated image */}
          <div style={{
            width: '36%',
            flexShrink: 0,
            borderLeft: `1px solid ${TEAL}18`,
            overflow: 'hidden',
            background: `linear-gradient(160deg, ${TEAL}0a 0%, ${BLUE}07 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img
              src="/title-image.png"
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>
        </div>
        <Notes>
          <em>Wacht tot iedereen zit. Start rustig.</em>
        </Notes>
      </Slide>

      {/* ── 2. Intro — split visitekaartjes ─────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: '#001827' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>

          {/* ── Berten / Collide — dark card ── */}
          <div style={{
            flex: 1,
            backgroundColor: '#001827',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '56px 60px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Decorative circle background */}
            <div style={{
              position: 'absolute', bottom: -80, right: -80,
              width: 280, height: 280, borderRadius: '50%',
              border: '1.5px solid #37E28420', pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute', bottom: -20, right: -20,
              width: 160, height: 160, borderRadius: '50%',
              border: '1.5px solid #37E28430', pointerEvents: 'none',
            }} />

            {/* Photo placeholder */}
            <div style={{
              width: 160, height: 160, borderRadius: '50%',
              background: '#37E28420',
              border: '2px solid #37E28460',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 28,
              fontSize: '1.6rem', fontWeight: 800,
              color: '#37E284',
              fontFamily: 'Inter, sans-serif',
              overflow: 'hidden',
            }}>
              <img src="/berten.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <p style={{ color: '#37E284', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 10px', fontFamily: 'Inter, sans-serif' }}>
              Software Architect
            </p>
            <h2 style={{ color: '#FAFAFE', fontSize: '2rem', fontWeight: 800, margin: '0 0 4px', fontFamily: 'Inter, sans-serif', lineHeight: 1.15 }}>
              Berten<br />De Schutter
            </h2>
            <img src="/logo-collide.svg" alt="Collide" style={{ height: 22, marginTop: 20, opacity: 0.9, alignSelf: 'flex-start' }} />
            <p style={{ color: '#37E28480', fontSize: '0.92rem', margin: '8px 0 0', fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em', alignSelf: 'flex-start' }}>
              collide.be
            </p>
          </div>

          {/* ── Divider ── */}
          <div style={{ width: 1, background: 'linear-gradient(to bottom, transparent, #37E28440, transparent)', flexShrink: 0 }} />

          {/* ── Rubin / The Value Hub — light card ── */}
          <div style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-end',
            padding: '56px 60px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Decorative circle background */}
            <div style={{
              position: 'absolute', top: -80, left: -80,
              width: 280, height: 280, borderRadius: '50%',
              border: '1.5px solid #F0B23B25', pointerEvents: 'none',
            }} />
            <div style={{
              position: 'absolute', top: -20, left: -20,
              width: 160, height: 160, borderRadius: '50%',
              border: '1.5px solid #F0B23B35', pointerEvents: 'none',
            }} />

            {/* Photo placeholder */}
            <div style={{
              width: 160, height: 160, borderRadius: '50%',
              background: '#F0B23B18',
              border: '2px solid #F0B23B55',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 28,
              fontSize: '1.6rem', fontWeight: 800,
              color: '#F0B23B',
              fontFamily: 'Inter, sans-serif',
              overflow: 'hidden',
              alignSelf: 'flex-end',
            }}>
              <img src="/_JVR5052.jpg" alt="Rubin Beckers" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <p style={{ color: '#F0B23B', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 10px', fontFamily: 'Inter, sans-serif', textAlign: 'right' }}>
              Software Delivery Lead
            </p>
            <h2 style={{ color: '#181946', fontSize: '2rem', fontWeight: 800, margin: '0 0 4px', fontFamily: 'Inter, sans-serif', lineHeight: 1.15, textAlign: 'right' }}>
              Rubin<br />Beckers
            </h2>
            <img src="/logo-thevaluehub.png" alt="The Value Hub" style={{ height: 28, marginTop: 20, opacity: 0.85 }} />
            <p style={{ color: '#F0B23B80', fontSize: '0.92rem', margin: '8px 0 0', fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em', textAlign: 'right' }}>
              thevaluehub.be
            </p>
          </div>

          {/* ── Bottom tagline bar ── */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            padding: '16px 60px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.25)',
            backdropFilter: 'blur(8px)',
          }}>
            <p style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.85rem',
              fontFamily: 'Inter, sans-serif',
              margin: 0,
              letterSpacing: '0.04em',
            }}>
              Samen runnen we een <strong style={{ color: '#37E284' }}>Product Factory</strong> — software-projecten voor onze klanten, van idee tot oplevering.
            </p>
          </div>
        </div>
        <Notes>
          <em>[Berten]</em> "Ik ben Berten."<br/>
          <em>[Rubin]</em> "En ik ben Rubin."<br/><br/>
          "Samen runnen we een Product Factory — we managen software-projecten voor onze klanten, van idee tot oplevering."<br/><br/>
          "Jullie kennen ons, en jullie kennen die Product Factory — jullie bouwen er elke dag mee aan. Vandaag nemen we jullie mee in hoe we AI in die werking aan het inbouwen zijn."<br/><br/>
          <em>Overgang:</em><br/>
          "Want jullie kennen ze vast — die LinkedIn posts waarbij iemand beweert een hele app te hebben gebouwd in een uurtje. Uiteraard willen wij onze werking ook automatiseren. Dus hebben we het gewoon... geprobeerd."
        </Notes>
      </Slide>

      {/* ── 2b. LinkedIn post ───────────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: '#F3F2EF' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Subtle LinkedIn nav bar hint at top */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 52, background: '#FFFFFF', borderBottom: '1px solid rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 8 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            <span style={{ color: '#0A66C2', fontWeight: 700, fontSize: '1.1rem', fontFamily: 'system-ui, sans-serif', letterSpacing: '-0.02em' }}>LinkedIn</span>
          </div>

          {/* Post card */}
          <div style={{
            width: '100%', maxWidth: 560, marginTop: 52,
            background: '#FFFFFF',
            borderRadius: 8,
            boxShadow: '0 0 0 1px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06)',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            overflow: 'hidden',
          }}>
            {/* Post header */}
            <div style={{ padding: '12px 16px 0', display: 'flex', gap: 10 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg, #0073b1, #004471)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: '1rem', fontWeight: 700,
              }}>NV</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ color: '#000000E6', fontSize: '0.9rem', fontWeight: 600 }}>Niels Vermeersch</span>
                  <span style={{ color: '#0A66C2', fontSize: '0.78rem', fontWeight: 600 }}>· 1e</span>
                </div>
                <div style={{ color: '#00000099', fontSize: '0.76rem', lineHeight: 1.3 }}>CEO @ BuildFast · SaaS builder · Tech enthusiast</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                  <span style={{ color: '#00000066', fontSize: '0.72rem' }}>2 uur geleden</span>
                  <span style={{ color: '#00000066' }}>·</span>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="#00000066"><path d="M8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0zm5-3.25v3.5l2.6 1.55.52-.87-2.12-1.26V4.75h-1z"/></svg>
                </div>
              </div>
              <button style={{ alignSelf: 'flex-start', marginTop: 2, background: 'none', border: 'none', color: '#0A66C2', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer', padding: '2px 6px', flexShrink: 0 }}>
                + Volgen
              </button>
            </div>

            {/* Post body */}
            <div style={{ padding: '10px 16px 12px' }}>
              <p style={{ color: '#000000E6', fontSize: '0.9rem', lineHeight: 1.55, margin: 0 }}>
                Zojuist een volledig werkend platform gebouwd in <strong>47 minuten</strong>. 🤯<br /><br />
                Geen developer. Geen technische kennis. Gewoon prompts.<br /><br />
                ✅ Database + login<br />
                ✅ Dashboard met analytics<br />
                ✅ REST API<br />
                ✅ Mobielvriendelijke UI<br /><br />
                Traditionele developers: oppassen. 👀<br />
                De toekomst is <em>nu</em>.<br /><br />
                <span style={{ color: '#0A66C2' }}>#AI #VibeCode #NoCode #BuildFast #Innovatie</span>
              </p>
            </div>

            {/* Reactions row */}
            <div style={{ padding: '4px 16px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: '0.9rem' }}>👍</span><span style={{ fontSize: '0.9rem' }}>❤️</span><span style={{ fontSize: '0.9rem' }}>🔥</span>
                <span style={{ color: '#00000066', fontSize: '0.78rem', marginLeft: 2 }}>1.247</span>
              </div>
              <span style={{ color: '#00000066', fontSize: '0.76rem' }}>312 reacties · 94 keer gedeeld</span>
            </div>

            {/* Action bar */}
            <div style={{ padding: '2px 8px', display: 'flex', justifyContent: 'space-around' }}>
              {[{ icon: '👍', label: 'Vind ik leuk' }, { icon: '💬', label: 'Reageren' }, { icon: '↗', label: 'Delen' }, { icon: '✉', label: 'Sturen' }].map(({ icon, label }) => (
                <button key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'none', border: 'none', color: '#00000066', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', padding: '8px 10px', borderRadius: 4, fontFamily: 'system-ui, sans-serif' }}>
                  <span>{icon}</span> {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <Notes>
          <em>[Rubin] [Wijs naar het scherm]</em><br/><br/>
          "Jullie kennen ze wel — die LinkedIn posts. Iemand bouwt een volledig platform in 47 minuten. Zonder developer. Gewoon prompts."<br/><br/>
          "En de comments stromen binnen: 'Waanzinnig!' 'Indrukwekkend!' '🔥'"<br/><br/>
          "En ongetwijfeld krijgen jullie die vraag ook van klanten: 'kan dat bij ons niet ook zo snel?' Dus wat doen wij? We proberen het."
        </Notes>
      </Slide>

      {/* ── 3a. Ons vibe coding experiment ──────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: WHITE }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '52px 96px', boxSizing: 'border-box' }}>
          <p style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: 'Inter, sans-serif' }}>
            Ons eerste experiment
          </p>
          <h2 style={{ color: NAVY, fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.1, margin: '0 0 12px', fontFamily: 'Inter, sans-serif' }}>
            Dus hebben we het gewoon geprobeerd.
          </h2>
          <p style={{ color: SLATE, fontSize: '0.95rem', lineHeight: 1.65, margin: '0 0 8px', fontFamily: 'Inter, sans-serif' }}>
            In het begin was het indrukwekkend.
          </p>
          <Appear>
            <p style={{ color: SLATE, fontSize: '0.95rem', lineHeight: 1.65, margin: '0 0 32px', fontFamily: 'Inter, sans-serif' }}>
              Maar al snel merkten we wat vibe coding in de praktijk betekent:
            </p>
          </Appear>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              'Features die we nooit gevraagd hadden — maar wel gebouwd werden.',
              'Functionaliteit op meerdere plaatsen in de app, en ook op meerdere plaatsen in de code.',
              'Data samengesteld door de code zelf — in plaats van uit de database opgehaald.',
              'Een kluwen van applicaties waarvan enkel AI wist hoe ze te starten — architectuur die niemand meer begreep.',
            ].map((b, i) => (
              <Appear key={i}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <span style={{ color: TEAL, fontSize: '1.1rem', lineHeight: 1.55, fontFamily: 'Inter, sans-serif', flexShrink: 0 }}>—</span>
                  <p style={{ color: SLATE, fontSize: '0.98rem', lineHeight: 1.6, margin: 0, fontFamily: 'Inter, sans-serif' }}>{b}</p>
                </div>
              </Appear>
            ))}
          </div>
        </div>
        <Notes>
          <em>[Berten]</em><br/><br/>
          "We zijn het gewoon gaan doen. We hebben een prompt geschreven, AI laten werken, en in het begin was het... eigenlijk best indrukwekkend."<br/><br/>
          <em>[Klik 1]</em> "Maar al snel merkten we wat vibe coding in de praktijk betekent."<br/><br/>
          <em>[Klik 2]</em> "Features die we nooit gevraagd hadden — maar AI vond ze een goed idee."<br/><br/>
          <em>[Klik 3]</em> "Dezelfde functionaliteit op drie plekken in de app — ook drie keer in de code geschreven."<br/><br/>
          <em>[Klik 4]</em> "Data die door de code zelf werd samengesteld — alsof het klopte — maar nergens uit de database kwam."<br/><br/>
          <em>[Klik 5]</em> "Een kluwen van applicaties waarvan niemand meer wist hoe alles samenhing. Enkel AI wist nog hoe ze te starten."<br/><br/>
          "De code deed iets, maar niemand begreep meer precies wat — of waarom."
        </Notes>
      </Slide>

      {/* ── 3b. De les ───────────────────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: NAVY, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '52px 96px', boxSizing: 'border-box', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -80, top: -80, width: 420, height: 420, borderRadius: '50%', border: `1px solid ${TEAL}18`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 40, top: 40, width: 220, height: 220, borderRadius: '50%', border: `1px solid ${TEAL}10`, pointerEvents: 'none' }} />
          <p style={{ color: TEAL, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: 'Inter, sans-serif' }}>De les</p>
          <div style={{ height: 3, width: 40, background: `linear-gradient(to right, ${TEAL}, ${TEAL}44)`, borderRadius: 2, marginBottom: 28 }} />
          <p style={{ color: WHITE, fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.1, margin: '0 0 24px', fontFamily: 'Inter, sans-serif' }}>
            AI heeft guardrails nodig.
          </p>
          <p style={{ color: `${WHITE}88`, fontSize: '1.1rem', lineHeight: 1.7, margin: '0 0 36px', fontFamily: 'Inter, sans-serif', maxWidth: '72%' }}>
            Zonder duidelijke kaders beslist AI zelf wat het bouwt — en hoe. Je moet expliciet zeggen wat kan en wat niet. De teugels in eigen handen houden is geen rem op snelheid. Het is de enige manier om die snelheid vol te houden.
          </p>
        </div>
        <Notes>
          <em>[Berten]</em><br/><br/>
          "De les was niet dat AI te snel gaat. De les was dat wij te weinig richting gaven."<br/><br/>
          "Een LLM genereert code of tekst omdat dat volgens zijn model het meest waarschijnlijke vervolg is — niet omdat ons project dat nodig heeft. Laten we het gewoon zijn ding doen, dan vult het elke leegte zelf in: het kiest een architectuur, verzint data die uit de database had moeten komen, en bouwt verder dan de scope."<br/><br/>
          "Het is dus aan ons om GenAI voor ons te laten werken — niet omgekeerd. Dat betekent: duidelijke richtlijnen meegeven waaraan het resultaat moet voldoen. Welke architectuur volgen we? Waar komt de data vandaan? Wat valt binnen de scope, en wat niet?"<br/><br/>
          "Guardrails zijn geen beperking — ze zijn de voorwaarde om AI nuttig te laten zijn."<br/><br/>
          <em>Overgang:</em> "Welke guardrails hebben we dan toegevoegd?"
        </Notes>
      </Slide>


      {/* ── 3c. Guardrail 1: een harnas ────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '52px 80px', boxSizing: 'border-box' }}>
          <p style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: 'Inter, sans-serif' }}>
            Guardrail 1
          </p>
          <h2 style={{ color: NAVY, fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.1, margin: '0 0 14px', fontFamily: 'Inter, sans-serif' }}>
            Een <G>harnas</G>.
          </h2>
          <p style={{ color: SLATE, fontSize: '1rem', lineHeight: 1.6, margin: '0 0 28px', fontFamily: 'Inter, sans-serif', maxWidth: '92%' }}>
            Een verzameling instructies die je aan een LLM meegeeft, geoptimaliseerd voor één vakgebied. In ons geval: software-ontwikkeling.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.25fr', gap: 20, alignItems: 'stretch' }}>
            {[
              { n: '01', title: 'We deden alles manueel', body: 'Analyse, code, tests en review: alles van de hand van de developer.' },
              { n: '02', title: 'We vroegen het aan een LLM', body: 'Een vraag in een chatvenster, een antwoord terug. Zonder onze codebase, zonder onze regels. Wij copy-pasten.' },
              { n: '03', title: 'We gebruiken een coding harnas', body: 'Claude Code leest de codebase, voert commando’s uit, draait de tests en volgt de afspraken van het project.', highlight: true },
            ].map((s) => (
              <Appear key={s.n}>
                <div style={{
                  height: '100%', boxSizing: 'border-box', padding: '28px 28px 32px', borderRadius: 12,
                  background: s.highlight ? NAVY : WHITE,
                  border: s.highlight ? `1px solid ${TEAL}55` : `1px solid ${SLATE}22`,
                  boxShadow: s.highlight ? `0 12px 32px ${NAVY}33` : 'none',
                  display: 'flex', flexDirection: 'column', gap: 12,
                }}>
                  <span style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1, fontFamily: 'Inter, sans-serif', color: s.highlight ? TEAL : `${SLATE}55` }}>{s.n}</span>
                  <p style={{ color: s.highlight ? WHITE : NAVY, fontSize: '1.15rem', fontWeight: 800, lineHeight: 1.25, margin: 0, fontFamily: 'Inter, sans-serif' }}>{s.title}</p>
                  <p style={{ color: s.highlight ? `${WHITE}BB` : SLATE, fontSize: '0.88rem', lineHeight: 1.6, margin: 0, fontFamily: 'Inter, sans-serif' }}>{s.body}</p>
                  {s.highlight && (
                    <p style={{ color: TEAL, fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, margin: 'auto 0 0', paddingTop: 8, fontFamily: 'Inter, sans-serif' }}>
                      Claude → Claude Code: een enorm verschil
                    </p>
                  )}
                </div>
              </Appear>
            ))}
          </div>
          <Appear>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>
              <span style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginRight: 6, fontFamily: 'Inter, sans-serif' }}>
                Bekend op de markt
              </span>
              {['Claude Code', 'OpenAI Codex', 'Cursor', 'GitHub Copilot', 'Gemini CLI'].map((h) => (
                <span key={h} style={{ color: NAVY, fontSize: '0.82rem', fontWeight: 600, padding: '6px 14px', borderRadius: 999, background: WHITE, border: `1px solid ${SLATE}22`, fontFamily: 'Inter, sans-serif' }}>{h}</span>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
              <span style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, marginRight: 6, fontFamily: 'Inter, sans-serif' }}>
                Ook in andere vakgebieden
              </span>
              {['Juridisch harnas', 'Sales harnas'].map((h) => (
                <span key={h} style={{ color: SLATE, fontSize: '0.82rem', fontWeight: 600, padding: '6px 14px', borderRadius: 999, border: `1px dashed ${SLATE}44`, fontFamily: 'Inter, sans-serif' }}>{h}</span>
              ))}
            </div>
          </Appear>
          <Appear>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginTop: 28, paddingLeft: 16, borderLeft: `3px solid ${TEAL}` }}>
              <p style={{ color: NAVY, fontSize: '1.05rem', lineHeight: 1.55, margin: 0, fontFamily: 'Inter, sans-serif' }}>
                <strong>Genoeg voor een eenvoudig project.</strong>{' '}
                <span style={{ color: SLATE }}>Maar hoe groter en complexer het project, hoe minder het harnas alleen volstaat.</span>
              </p>
            </div>
          </Appear>
        </div>
        <Notes>
          <em>[Berten]</em><br/><br/>
          "De eerste guardrail die we toegevoegd hebben: een harnas. Een harnas is een verzameling instructies die je aan een LLM meegeeft, geoptimaliseerd voor één vakgebied. In ons geval software-ontwikkeling — dus spreken we van een coding harnas."<br/><br/>
          "Om te tonen waarom dat zo'n verschil maakt, even terug in de tijd."<br/><br/>
          <em>[Klik 1]</em> "Eerst deden we alles manueel. Analyse, code, tests, review: de developer deed het allemaal zelf."<br/><br/>
          <em>[Klik 2]</em> "Daarna begonnen we vragen te stellen aan een LLM. Handig, maar het model ziet je project niet. Het kent je codebase niet, je architectuur niet, je afspraken niet. Wij kopieerden het antwoord en moesten zelf zien dat het paste."<br/><br/>
          <em>[Klik 3]</em> "Vandaag werken we altijd met een coding harnas, zoals Claude Code. Dat leest de codebase, voert commando's uit, draait de tests en volgt de regels die we in het project vastleggen."<br/><br/>
          "Gewone Claude versus Claude Code: hetzelfde model, maar een enorm verschil in resultaat. Alles wat we vandaag tonen, vertrekt van dat harnas."<br/><br/>
          <em>[Klik 4]</em> "Er zijn er intussen een aantal bekend op de markt: Claude Code, OpenAI Codex, Cursor, GitHub Copilot, Gemini CLI. Welke je kiest is minder belangrijk dan dát je er een gebruikt."<br/><br/>
          "En het idee is niet beperkt tot software. Hetzelfde principe zie je opduiken in andere vakgebieden: een juridisch harnas, een sales harnas. Telkens dezelfde LLM, met instructies die passen bij het vak."<br/><br/>
          <em>[Klik 5]</em> "Voor een heel eenvoudig project is zo'n harnas genoeg guardrail. Maar zodra het project groeit — meer domeinen, meer integraties, meer mensen, een architectuur die je wil bewaken — wordt het lastig. Dan begint het harnas zelf keuzes te maken die wij hadden moeten maken."<br/><br/>
          <em>Overgang:</em> "Daarom komen er bovenop het harnas onze eigen toevoegingen."
        </Notes>
      </Slide>

      {/* ── 4. Het antwoord lag er al — full dark statement ─────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: NAVY, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>

          {/* Subtle decorative circles — depth without distraction */}
          <div style={{ position: 'absolute', right: -160, top: -160, width: 520, height: 520, borderRadius: '50%', border: `1px solid ${TEAL}12`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: -100, top: -100, width: 360, height: 360, borderRadius: '50%', border: `1px solid ${TEAL}18`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: -120, bottom: -120, width: 400, height: 400, borderRadius: '50%', border: `1px solid ${BLUE}12`, pointerEvents: 'none' }} />

          {/* Content — centered, max readable width */}
          <div style={{ textAlign: 'center', maxWidth: 740, padding: '0 48px', position: 'relative', zIndex: 1 }}>

            <p style={{ color: TEAL, fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 32px', fontFamily: 'Inter, sans-serif' }}>
              De doorbraak
            </p>

            <h2 style={{ color: WHITE, fontSize: '3rem', fontWeight: 900, lineHeight: 1.1, margin: '0 0 32px', fontFamily: 'Inter, sans-serif' }}>
              Het antwoord<br />lag er al.
            </h2>

            <p style={{ color: `${WHITE}88`, fontSize: '1.05rem', lineHeight: 1.8, margin: '0 0 48px', fontFamily: 'Inter, sans-serif' }}>
              Vijfendertig jaar IT-projecten hebben ons geleerd wat softwarelevering doet slagen.
              Niet als theorie — in de praktijk, keer op keer. <span style={{ color: `${WHITE}55`, fontSize: '0.85em' }}>(Cronos Groep, opgericht 1991)</span>
            </p>

            {/* Pillars — inline, no boxes */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0, marginBottom: 48, flexWrap: 'wrap' }}>
              {['Requirements', 'Architectuur', 'Testing', 'Delivery'].map((item, i, arr) => (
                <React.Fragment key={item}>
                  <span style={{ color: WHITE, fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>
                    {item}
                  </span>
                  {i < arr.length - 1 && (
                    <span style={{ color: TEAL, margin: '0 14px', fontSize: '0.9rem' }}>·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Accent divider */}
            <div style={{ width: 56, height: 3, background: `linear-gradient(to right, ${TEAL}, ${BLUE})`, borderRadius: 2, margin: '0 auto 32px' }} />

            <p style={{ color: `${WHITE}66`, fontSize: '0.95rem', lineHeight: 1.7, margin: 0, fontFamily: 'Inter, sans-serif', fontStyle: 'italic' }}>
              Die structuur verdwijnt niet door AI. Ze maakt AI pas echt waardevol.
            </p>
          </div>
        </div>
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "Het harnas is de basis. Daarbovenop komen onze eigen toevoegingen — en die hoefden we niet uit het niets te bedenken."<br/><br/>
          "De structuur die wij als IT-sector de afgelopen vijfendertig jaar hebben opgebouwd — requirements begrijpen, architectuur nadenken, testen, gestructureerd opleveren — die verdwijnt niet. Die wordt het stuur waarmee we AI aansturen."<br/><br/>
          "Snelheid van AI, gecombineerd met structuur die we al kennen. Dat is geen compromis — dat is het beste van beide werelden."
        </Notes>
      </Slide>

      {/* ── Section break: Requirements ─────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: NAVY, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 96px' }}>
          <div style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', fontSize: '22rem', fontWeight: 900, color: `${BLUE}12`, fontFamily: 'Inter, sans-serif', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>01</div>
          <p style={{ color: BLUE, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: 'Inter, sans-serif' }}>Deel 1 van 3</p>
          <div style={{ height: 3, width: 48, background: `linear-gradient(to right, ${BLUE}, ${TEAL})`, borderRadius: 2, marginBottom: 28 }} />
          <h2 style={{ color: WHITE, fontSize: '4.5rem', fontWeight: 900, lineHeight: 1.05, margin: '0 0 28px', fontFamily: 'Inter, sans-serif' }}>Requirements</h2>
          <p style={{ color: `${WHITE}66`, fontSize: '1.05rem', lineHeight: 1.7, margin: 0, fontFamily: 'Inter, sans-serif', maxWidth: 560 }}>
            Alles begint met de juiste vraag stellen — en die vraag zo precies mogelijk vastleggen.
          </p>
        </div>
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "We beginnen bij het begin: requirements. Hoe omschrijf je wat er gebouwd moet worden — en hoe verandert AI dat proces?"
        </Notes>
      </Slide>

      {/* ── Requirements evolutie — 3 slides ────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <RequirementsEvolutie phase={0} />
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "Laten we even terugkijken naar hoe het vroeger werkte. Klantgesprek → requirements → acceptance criteria → en dan: was het goed genoeg? Één persoon die dat allemaal moet beoordelen."<br/><br/>
          "Kwaliteit, volledigheid én functionele fit — allemaal op hetzelfde reviewmoment. Dat is traag, arbeidsintensief, en elk type vraag vraagt eigenlijk een andere expertise."
        </Notes>
      </Slide>

      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <RequirementsEvolutie phase={1} />
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "In Fase 1 splitsen we die review op. AI doet de snelle volledigheidscheck: zijn er tegenstrijdigheden? Ontbreken er scenario's? Is de User Story helder?"<br/><br/>
          "Daarna volgen twee menselijke checks, elk met hun eigen expertise. De analist bewaakt de functionele intent: klopt dit met wat de klant bedoelt? De Tech Lead kijkt of het past in het huidige technische design."<br/><br/>
          "'Is dit compleet?' — dat heeft AI al gedaan. Niemand doet nog checklist werk, en de analist krijgt meteen feedback."
        </Notes>
      </Slide>

      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <RequirementsEvolutie phase={2} />
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "In Fase 2 zijn we verder gegaan. We werken nu met BDD: scenario's in Gherkin. Vóór er nagedacht wordt over architectuur of implementatie beschrijft het hele team samen hoe het systeem zich moet gedragen — in elk denkbaar scenario."<br/><br/>
          "En die scenario's verdwijnen niet. Ze leven in de codebase. En — zoals je straks zult zien — ze betalen dubbel."
        </Notes>
      </Slide>

      {/* ── 8. AIGeneer ─────────────────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: NAVY, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>

          {/* Decorative circles */}
          <div style={{ position: 'absolute', right: -140, top: -140, width: 480, height: 480, borderRadius: '50%', border: `1px solid ${TEAL}10`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: -80, top: -80, width: 300, height: 300, borderRadius: '50%', border: `1px solid ${TEAL}16`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: -100, bottom: -100, width: 360, height: 360, borderRadius: '50%', border: `1px solid ${BLUE}12`, pointerEvents: 'none' }} />

          <div style={{ textAlign: 'center', maxWidth: 760, padding: '0 56px', position: 'relative', zIndex: 1 }}>

            <p style={{ color: TEAL, fontSize: '0.65rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 28px', fontFamily: 'Inter, sans-serif' }}>
              Een nieuwe manier van werken
            </p>

            <h2 style={{ margin: '0 0 32px', fontFamily: 'Inter, sans-serif', lineHeight: 1 }}>
              <span style={{
                background: `linear-gradient(135deg, ${TEAL} 0%, ${BLUE} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontSize: '4rem',
                fontWeight: 900,
              }}>AIGeneer</span>
            </h2>

            <p style={{ color: `${WHITE}80`, fontSize: '1.1rem', lineHeight: 1.8, margin: '0 0 48px', fontFamily: 'Inter, sans-serif' }}>
              Je merkt misschien al dat we hier niet meer over aparte rollen spreken.<br />
              In een AI-ondersteunde werking spreken wij liever over <strong style={{ color: WHITE }}>AIGeneers</strong>.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 0, marginBottom: 48 }}>
              <div style={{ textAlign: 'center', padding: '0 36px', borderRight: `1px solid ${WHITE}15` }}>
                <p style={{ color: MUTED, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 6px', fontFamily: 'Inter, sans-serif' }}>Voor AI</p>
                <p style={{ color: `${WHITE}55`, fontSize: '0.88rem', fontFamily: 'Inter, sans-serif', margin: 0 }}>Analist · Architect · Developer · QA</p>
              </div>
              <div style={{ textAlign: 'center', padding: '0 36px' }}>
                <p style={{ color: TEAL, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 6px', fontFamily: 'Inter, sans-serif' }}>Nu</p>
                <p style={{ color: WHITE, fontSize: '0.88rem', fontFamily: 'Inter, sans-serif', margin: 0 }}>Iemand die de volledige keten bewaakt — met AI</p>
              </div>
            </div>

            <div style={{ width: 56, height: 3, background: `linear-gradient(to right, ${TEAL}, ${BLUE})`, borderRadius: 2, margin: '0 auto 28px' }} />

            <p style={{ color: `${WHITE}50`, fontSize: '0.95rem', lineHeight: 1.7, margin: 0, fontFamily: 'Inter, sans-serif', fontStyle: 'italic' }}>
              Iemand die vroeger enkel analyse deed is nu misschien veel technischer betrokken — en vice versa.
            </p>
          </div>
        </div>
        <Notes>
          <em>[Berten] Rustig brengen — even laten landen.</em><br/><br/>
          "Je hebt misschien gemerkt dat we de afgelopen slides niet meer spraken over 'de analist doet dit' en 'de developer doet dat'."<br/><br/>
          "Dat is bewust. In onze manier van werken spreken we liever over AIGeneers — iemand die de volledige keten bewaakt, met AI als copiloot."<br/><br/>
          "Iemand die vroeger puur analyse deed, heeft nu ook technisch inzicht in wat er gebouwd moet worden. En een developer die vroeger nooit met een klant sprak, kan nu veel dichter op de functionele vraag zitten."<br/><br/>
          "De grenzen tussen rollen vervagen. Dat is geen bedreiging — dat is een verrijking."
        </Notes>
      </Slide>

      {/* ── Section break: Ontwikkeling ─────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: NAVY, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 96px' }}>
          <div style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', fontSize: '22rem', fontWeight: 900, color: `${TEAL}12`, fontFamily: 'Inter, sans-serif', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>02</div>
          <p style={{ color: TEAL, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: 'Inter, sans-serif' }}>Deel 2 van 3</p>
          <div style={{ height: 3, width: 48, background: `linear-gradient(to right, ${TEAL}, ${BLUE})`, borderRadius: 2, marginBottom: 28 }} />
          <h2 style={{ color: WHITE, fontSize: '4.5rem', fontWeight: 900, lineHeight: 1.05, margin: '0 0 28px', fontFamily: 'Inter, sans-serif' }}>Ontwikkeling</h2>
          <p style={{ color: `${WHITE}66`, fontSize: '1.05rem', lineHeight: 1.7, margin: 0, fontFamily: 'Inter, sans-serif', maxWidth: 560 }}>
            Van requirements naar werkende code — hoe ziet dat er uit als AI de uitvoering overneemt?
          </p>
        </div>
        <Notes>
          <em>[Berten]</em><br/><br/>
          "Dan nu het stuk dat voor veel developers het meest voelbaar is: hoe verandert het schrijven van code zelf?"
        </Notes>
      </Slide>

      {/* ── Code evolutie — 3 slides ─────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <CodeEvolutie phase={0} />
        <Notes>
          <em>[Berten]</em><br/><br/>
          "Voor AI deed de developer alles zelf: analyse, schrijven, testen, PR review. Eén kwaliteitscheck aan het einde — door het Dev Team. Alles op hetzelfde moment: kwaliteit, context, architectuur, intent."
        </Notes>
      </Slide>

      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <CodeEvolutie phase={1} />
        <Notes>
          <em>[Berten]</em><br/><br/>
          "In Fase 1 gaat AI helpen bij het schrijven en testen. AI-assisted — de developer beslist nog steeds, maar gaat sneller."<br/><br/>
          "AI doet een eerste review — kwaliteit, consistentie, volledigheid. Daarna focust de developer enkel op wat AI niet begrijpt: context en intent. Kleinere vragen worden weggevangen vóór de human review."
        </Notes>
      </Slide>

      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <CodeEvolutie phase={2} />
        <Notes>
          <em>[Berten]</em><br/><br/>
          "In Fase 2 neemt de AI Agent de uitvoering volledig over. Implementatie en testen worden gegenereerd op basis van de BDD-scenario's."<br/><br/>
          "De developer verschuift naar architect en reviewer. Architectuur leeft in de code zelf — AI Agent leest die context en gebruikt ze voor de implementatie. De deep-dive review blijft menselijk — en vraagt nog steeds technisch inzicht, alleen op een ander niveau: architectuur en design in plaats van regel per regel."
        </Notes>
      </Slide>

      {/* ── Section break: Testing ───────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, backgroundColor: NAVY, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '64px 96px' }}>
          <div style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)', fontSize: '22rem', fontWeight: 900, color: `${BLUE}12`, fontFamily: 'Inter, sans-serif', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>03</div>
          <p style={{ color: BLUE, fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 16px', fontFamily: 'Inter, sans-serif' }}>Deel 3 van 3</p>
          <div style={{ height: 3, width: 48, background: `linear-gradient(to right, ${BLUE}, ${TEAL})`, borderRadius: 2, marginBottom: 28 }} />
          <h2 style={{ color: WHITE, fontSize: '4.5rem', fontWeight: 900, lineHeight: 1.05, margin: '0 0 28px', fontFamily: 'Inter, sans-serif' }}>Testing</h2>
          <p style={{ color: `${WHITE}66`, fontSize: '1.05rem', lineHeight: 1.7, margin: 0, fontFamily: 'Inter, sans-serif', maxWidth: 560 }}>
            Kwaliteit borgen zonder de snelheid te verliezen — en de link met requirements sluiten.
          </p>
        </div>
        <Notes>
          <em>[Rubin neemt over]</em><br/><br/>
          "En dan het laatste stuk — testing. En hier sluit de cirkel, want de BDD-scenario's die we in deel 1 schreven komen hier terug."
        </Notes>
      </Slide>

      {/* ── Testing evolutie — 3 slides ──────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <TestingEvolutie phase={0} />
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "Voor AI schreef een QA-Engineer scenario's specifiek voor testen — vaak nadat de code al af was. Dan de geautomatiseerde tests draaien, en manuele verificatie."<br/><br/>
          "En de vraag 'is dit wat de klant bedoelde?' landde steeds bij de QA-Engineer, op het einde van het proces. Als het antwoord 'nee' was, was de kostprijs hoog."
        </Notes>
      </Slide>

      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <TestingEvolutie phase={1} />
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "In Fase 1 wordt de QA-Engineer geholpen door AI. Scenario's schrijven gaat sneller, testdekking verbetert."<br/><br/>
          "Maar de vraag 'klopt dit met de intent?' blijft bij de QA-Engineer. Met betere automatische dekking is er wel meer tijd voor de echte edge cases."
        </Notes>
      </Slide>

      <Slide style={{ padding: 0, backgroundColor: BG }}>
        <TestingEvolutie phase={2} />
        <Notes>
          <em>[Rubin]</em><br/><br/>
          "In Fase 2 komt alles samen. De BDD-scenario's die we in stap 1 schreven zijn nu ook de bron voor onze E2E tests. AI Agent genereert de tests, AIGeneer keurt goed."<br/><br/>
          "En die vraag 'is dit wat de klant bedoelde?' werd al beantwoord in de requirements fase — hier controleer je enkel nog of de code doet wat beschreven staat. Eén investering in BDD-scenario's betaalt dubbel."
        </Notes>
      </Slide>


      {/* ── Het spectrum ─────────────────────────────────────────────── */}
      <Slide style={SW}>
        <FlexBox flexDirection="column" alignItems="center" justifyContent="center" height="100%">
          <Rule color={TEAL} width={60} />
          <Heading style={{
            color: NAVY,
            fontSize: '2.8rem',
            fontWeight: 800,
            textAlign: 'center',
            lineHeight: 1.25,
            marginBottom: 52,
          }}>
            Er is een hele wereld tussen<br />
            <G from={TEAL} to={BLUE}>"niets met AI"</G>
            {' '}en{' '}
            <G from={TEAL} to={BLUE}>"alles met AI"</G>.
          </Heading>
          <Box style={{ width: '100%', maxWidth: 680 }}>
            <Box style={{
              height: 10,
              borderRadius: 5,
              background: `linear-gradient(to right, ${BLUE}44, ${TEAL})`,
              marginBottom: 14,
              position: 'relative',
            }}>
              <Box style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: WHITE,
                border: `2px solid ${TEAL}`,
                borderRadius: '50%',
                width: 18,
                height: 18,
                boxShadow: `0 0 0 4px ${TEAL}30`,
              }} />
            </Box>
            <FlexBox justifyContent="space-between">
              <Text style={{ color: MUTED, fontSize: '0.85rem' }}>Niets met AI</Text>
              <Text style={{ color: TEAL, fontSize: '0.9rem', fontWeight: 700 }}>← Wij wonen hier →</Text>
              <Text style={{ color: MUTED, fontSize: '0.85rem' }}>Alles met AI</Text>
            </FlexBox>
          </Box>
          <Text style={{
            color: SLATE,
            fontSize: '1.05rem',
            textAlign: 'center',
            maxWidth: 580,
            marginTop: 40,
            lineHeight: 1.7,
          }}>
            Het is geen binaire keuze — niet voor onze klanten, en niet voor ons.<br />
            Die wereld ertussen — daar bouwen wij onze werking.
          </Text>
        </FlexBox>
        <Notes>
          <em>[Berten] Rustig brengen — laten landen.</em><br/><br/>
          "Er bestaat een heel spectrum. De meeste klanten die wij tegenkomen zitten ergens aan de linkerkant — niet omdat ze niet willen, maar omdat ze niet weten waar te beginnen."<br/><br/>
          "Als wij hen daarin willen begeleiden, moeten we zelf voorop lopen. Jullie hebben net gezien waar we vandaag staan. De vraag is: waar staat jouw project — en wat is de volgende stap?"
        </Notes>
      </Slide>

      {/* ── 11. Afsluiting + CTA ─────────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: NAVY, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', right: -140, top: -140, width: 500, height: 500, borderRadius: '50%', border: `1px solid ${TEAL}10`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: -70, top: -70, width: 300, height: 300, borderRadius: '50%', border: `1px solid ${TEAL}18`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: -100, bottom: -100, width: 380, height: 380, borderRadius: '50%', border: `1px solid ${BLUE}14`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '35%', left: '50%', transform: 'translate(-50%, -50%)', width: 600, height: 300, borderRadius: '50%', background: `radial-gradient(ellipse, ${TEAL}07 0%, transparent 70%)`, pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 860, padding: '0 64px', width: '100%' }}>
            {/* Big headline */}
            <p style={{ color: TEAL, fontSize: '0.65rem', letterSpacing: '0.24em', textTransform: 'uppercase', fontWeight: 700, margin: '0 0 20px', fontFamily: 'Inter, sans-serif' }}>
              Volgende stap
            </p>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, lineHeight: 1.0, margin: '0 0 20px' }}>
              <span style={{ background: `linear-gradient(135deg, ${TEAL} 0%, ${BLUE} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: '4.2rem', display: 'block' }}>
                Kies één project.
              </span>
              <span style={{ color: WHITE, fontSize: '4.2rem', display: 'block' }}>
                Begin deze week.
              </span>
            </h2>
            <p style={{ color: `${WHITE}50`, fontSize: '1rem', lineHeight: 1.7, margin: '0 0 36px', fontFamily: 'Inter, sans-serif' }}>
              Ervaring opdoen is het enige wat écht telt. Niet lezen. Niet plannen. Doen — en delen wat we leren.
            </p>

            {/* Divider */}
            <div style={{ width: '100%', height: 1, background: `${WHITE}12`, marginBottom: 32 }} />

            {/* CTA two-liner */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 28 }}>
              <div style={{ textAlign: 'center', padding: '0 48px' }}>
                <p style={{ color: `${TEAL}cc`, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 6px', fontFamily: 'Inter, sans-serif' }}>In je eigen project</p>
                <p style={{ color: WHITE, fontSize: '1.25rem', fontWeight: 800, margin: 0, fontFamily: 'Inter, sans-serif' }}>Begin zelf.</p>
              </div>
              <div style={{ width: 1, height: 48, background: `${WHITE}15`, flexShrink: 0 }} />
              <div style={{ textAlign: 'center', padding: '0 48px' }}>
                <p style={{ color: `${BLUE}cc`, fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 6px', fontFamily: 'Inter, sans-serif' }}>Als team</p>
                <p style={{ color: WHITE, fontSize: '1.25rem', fontWeight: 800, margin: 0, fontFamily: 'Inter, sans-serif' }}>Leer van elkaar.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact footer — pinned to bottom, clearly separate */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, borderTop: `1px solid ${WHITE}0e`, background: `${WHITE}05`, padding: '14px 64px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48, backdropFilter: 'blur(4px)' }}>
          {[
            { name: 'Berten De Schutter', org: 'Collide', email: 'berten.deschutter@collide.be', color: TEAL },
            { name: 'Rubin Beckers', org: 'The Value Hub', email: 'rubin.beckers@thevaluehub.be', color: BLUE },
          ].map(({ name, org, email, color }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 4, height: 28, borderRadius: 2, background: color, opacity: 0.5, flexShrink: 0 }} />
              <div>
                <p style={{ color: `${WHITE}70`, fontSize: '0.8rem', fontWeight: 600, margin: 0, fontFamily: 'Inter, sans-serif' }}>{name} · <span style={{ color: `${WHITE}40`, fontWeight: 400 }}>{org}</span></p>
                <p style={{ color: `${WHITE}30`, fontSize: '0.72rem', margin: 0, fontFamily: 'Inter, sans-serif' }}>{email}</p>
              </div>
            </div>
          ))}
        </div>
        <Notes>
          <em>[Berten]</em><br/><br/>
          "Jullie hebben vandaag genoeg gezien om te beginnen. Het enige wat ontbreekt is die eerste stap."<br/><br/>
          "Kies één project. Begin deze week. In je eigen project kan je morgen al starten: laat AI een eerste review doen, of een eerste draft van een analyse schrijven. En deel wat je leert — wat werkt, en vooral ook wat niet. Zo bouwen we samen de ervaring op die we straks bij onze klanten inzetten."<br/><br/>
          <em>[Samen]</em> "Vragen of ideeën? Spreek ons gerust aan, of stuur een berichtje."
        </Notes>
      </Slide>

      {/* ── 11. Q&A ──────────────────────────────────────────────────── */}
      <Slide style={{ padding: 0, backgroundColor: NAVY }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: NAVY, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', left: -160, top: -160, width: 520, height: 520, borderRadius: '50%', border: `1px solid ${BLUE}10`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: -80, top: -80, width: 300, height: 300, borderRadius: '50%', border: `1px solid ${BLUE}18`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: -120, bottom: -120, width: 400, height: 400, borderRadius: '50%', border: `1px solid ${TEAL}12`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', width: 700, height: 350, borderRadius: '50%', background: `radial-gradient(ellipse, ${BLUE}07 0%, transparent 70%)`, pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 64px' }}>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, lineHeight: 1.0, margin: '0 0 24px' }}>
              <span style={{ background: `linear-gradient(135deg, ${TEAL} 0%, ${BLUE} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: '7rem', display: 'block', letterSpacing: '-0.02em' }}>
                Vragen?
              </span>
            </h2>
            <p style={{ color: `${WHITE}45`, fontSize: '1rem', fontFamily: 'Inter, sans-serif', margin: 0, letterSpacing: '0.03em' }}>
              Laat maar komen.
            </p>
          </div>
        </div>

        {/* Same contact footer */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, borderTop: `1px solid ${WHITE}0e`, background: `${WHITE}05`, padding: '14px 64px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48, backdropFilter: 'blur(4px)' }}>
          {[
            { name: 'Berten De Schutter', org: 'Collide', email: 'berten.deschutter@collide.be', color: TEAL },
            { name: 'Rubin Beckers', org: 'The Value Hub', email: 'rubin.beckers@thevaluehub.be', color: BLUE },
          ].map(({ name, org, email, color }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 4, height: 28, borderRadius: 2, background: color, opacity: 0.5, flexShrink: 0 }} />
              <div>
                <p style={{ color: `${WHITE}70`, fontSize: '0.8rem', fontWeight: 600, margin: 0, fontFamily: 'Inter, sans-serif' }}>{name} · <span style={{ color: `${WHITE}40`, fontWeight: 400 }}>{org}</span></p>
                <p style={{ color: `${WHITE}30`, fontSize: '0.72rem', margin: 0, fontFamily: 'Inter, sans-serif' }}>{email}</p>
              </div>
            </div>
          ))}
        </div>
        <Notes>
          <em>[Samen] Open voor vragen.</em>
        </Notes>
      </Slide>

    </Deck>
  )
}
