import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Folder,
  Hash,
  Link2,
  History,
  Play,
  Pause,
  Repeat,
  Mic,
  Check,
  Maximize2,
  Plus,
} from 'lucide-react';
import { ACCENT_COLORS } from '@/src/data/odoData';
import { useTheme } from '@/src/context/ThemeContext';
import { ODO_EASE } from '@/src/components/motion/Reveal';

/* ──────────────────────────────────────────────────────────────────────────
 * Interactive Knowledge Graph Diagram (Plain English)
 * ────────────────────────────────────────────────────────────────────────── */
interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  r: number;
  color: string;
  favorite?: boolean;
  ghost?: boolean;
  words: number;
  folder: string;
}

const GRAPH_NODES: GraphNode[] = [
  { id: 'welcome', label: 'Welcome note', x: 220, y: 140, r: 15, color: '#426DF5', favorite: true, words: 152, folder: 'Getting started' },
  { id: 'ideas', label: 'Book ideas', x: 105, y: 86, r: 11, color: '#22C55E', words: 196, folder: 'Personal' },
  { id: 'trip', label: 'Weekend trip', x: 345, y: 82, r: 12, color: '#8B5CF6', words: 284, folder: 'Plans' },
  { id: 'daily', label: 'Daily journal', x: 118, y: 215, r: 10, color: '#F59E0B', words: 412, folder: 'Journal' },
  { id: 'reading', label: 'Reading list', x: 255, y: 238, r: 11, color: '#EF4444', words: 245, folder: 'Reading' },
  { id: 'ghost', label: 'Summer recipe', x: 372, y: 198, r: 11, color: '#737373', ghost: true, words: 0, folder: 'Not written yet' },
];

const GRAPH_EDGES: Array<[string, string]> = [
  ['welcome', 'ideas'],
  ['welcome', 'trip'],
  ['welcome', 'daily'],
  ['welcome', 'reading'],
  ['ideas', 'daily'],
  ['trip', 'ghost'],
  ['reading', 'ghost'],
];

export function ConstellationGraph() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [ghostSelected, setGhostSelected] = useState(false);

  const neighborSet = useMemo(() => {
    const set = new Set<string>();
    if (!activeId) return set;
    set.add(activeId);
    GRAPH_EDGES.forEach(([a, b]) => {
      if (a === activeId) set.add(b);
      if (b === activeId) set.add(a);
    });
    return set;
  }, [activeId]);

  const activeNode = GRAPH_NODES.find((n) => n.id === activeId);

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 overflow-hidden">
      <div className="flex items-center justify-between text-[12.5px] text-muted-foreground mb-3">
        <span className="font-medium text-foreground">Knowledge Graph</span>
        <span className="tabular-nums">5 notes · 7 connections</span>
      </div>

      <svg
        viewBox="0 0 460 288"
        className="w-full max-h-[290px]"
        role="img"
        aria-label="Interactive map showing how related notes connect together, including one unwritten note"
      >
        {GRAPH_EDGES.map(([aId, bId]) => {
          const a = GRAPH_NODES.find((n) => n.id === aId)!;
          const b = GRAPH_NODES.find((n) => n.id === bId)!;
          const isLit = !activeId || (neighborSet.has(aId) && neighborSet.has(bId));
          const isGhostEdge = a.ghost || b.ghost;
          return (
            <line
              key={`${aId}-${bId}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={isLit && activeId ? '#426DF5' : 'var(--border)'}
              strokeWidth={isLit && activeId ? 1.8 : 1.25}
              strokeDasharray={isGhostEdge ? '4 4' : undefined}
              strokeOpacity={isLit ? 1 : 0.25}
              style={{ transition: 'stroke 200ms ease, stroke-opacity 200ms ease' }}
            />
          );
        })}

        {GRAPH_NODES.map((node) => {
          const isLit = !activeId || neighborSet.has(node.id);
          return (
            <g
              key={node.id}
              transform={`translate(${node.x} ${node.y})`}
              className={`cursor-pointer outline-none ${node.ghost ? 'odo-ghost-march' : ''}`}
              data-active={activeId === node.id || (node.ghost && ghostSelected) ? 'true' : 'false'}
              tabIndex={0}
              role="button"
              aria-label={node.ghost ? `${node.label} (not written yet)` : node.label}
              onMouseEnter={() => setActiveId(node.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(node.id)}
              onBlur={() => setActiveId(null)}
              onClick={() => {
                if (node.ghost) setGhostSelected((prev) => !prev);
                else setGhostSelected(false);
              }}
            >
              {node.favorite && (
                <circle
                  r={node.r + 5}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeOpacity={isLit ? 0.85 : 0.2}
                />
              )}
              <circle
                className={node.ghost ? 'ghost-ring' : ''}
                r={node.r}
                fill={node.ghost ? 'var(--card)' : node.color}
                fillOpacity={node.ghost ? 1 : isLit ? 0.92 : 0.24}
                stroke={node.ghost ? '#426DF5' : 'var(--card)'}
                strokeWidth={node.ghost ? 1.6 : 2}
                strokeDasharray={node.ghost ? '4 4' : undefined}
                style={{ transition: 'fill-opacity 200ms ease' }}
              />
              {node.ghost && (
                <path
                  d="M-3.5 0H3.5M0 -3.5V3.5"
                  stroke="#426DF5"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity={isLit ? 0.95 : 0.35}
                />
              )}
              <text
                y={node.r + 16}
                textAnchor="middle"
                fill="var(--foreground)"
                fillOpacity={isLit ? 0.85 : 0.28}
                fontSize="11.5"
                fontFamily="Geist, system-ui, sans-serif"
                style={{ transition: 'fill-opacity 200ms ease' }}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 pt-3 border-t border-border text-[13px] min-h-[28px]">
        {activeNode ? (
          <span className="text-foreground">
            <span className="font-medium">{activeNode.label}</span>
            <span className="text-muted-foreground">
              {' '}
              · {activeNode.ghost ? 'Not written yet — click in Odo to start it' : `${activeNode.words} words`}
            </span>
          </span>
        ) : ghostSelected ? (
          <span className="text-[var(--odo-accent)]">
            Clicking a dashed circle inside Odo creates that new note for you right away.
          </span>
        ) : (
          <span className="text-muted-foreground">
            Hover any note to see its connections. Click the dashed circle to preview.
          </span>
        )}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 4. Formatted View / Plain Text Switch
 * ────────────────────────────────────────────────────────────────────────── */
export function RichMarkdownToggleDiagram() {
  const [view, setView] = useState<'formatted' | 'plain'>('formatted');

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-sidebar">
        <span className="text-[13px] text-muted-foreground font-medium">Choose how you write</span>
        <div
          className="inline-flex items-center rounded-full bg-muted p-0.5 text-[12px]"
          role="tablist"
          aria-label="Switch between formatted view and plain text"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === 'formatted'}
            onClick={() => setView('formatted')}
            className={`px-3 py-1 rounded-full font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              view === 'formatted'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Formatted
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'plain'}
            onClick={() => setView('plain')}
            className={`px-3 py-1 rounded-full font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              view === 'plain'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Plain text
          </button>
        </div>
      </div>

      <motion.div
        key={view}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: ODO_EASE }}
        className="p-6 min-h-[186px] text-[14.5px] leading-[1.7]"
      >
        {view === 'formatted' ? (
          <div className="space-y-3">
            <p className="text-[18px] font-bold tracking-tight text-foreground">
              Weekend plans
            </p>
            <p className="text-foreground/85">
              Pick up coffee beans and look back at{' '}
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-selection text-[var(--odo-accent)] text-[13px] font-medium">
                <Link2 className="w-3 h-3" /> Reading list
              </span>
              .
            </p>
            <div className="space-y-2 text-[14px] text-foreground/85 pt-1">
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-[4px] bg-[#426DF5] text-white inline-flex items-center justify-center">
                  <Check className="w-2.5 h-2.5" />
                </span>
                <span className="line-through text-muted-foreground">Book train tickets</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-[4px] border border-border inline-block" />
                <span>Pack a notebook</span>
              </div>
            </div>
          </div>
        ) : (
          <pre className="font-mono text-[13px] leading-[1.8] text-foreground/85 overflow-x-auto">
{`# Weekend plans

Pick up coffee beans and look back at
[[Reading list]].

- [x] Book train tickets
- [ ] Pack a notebook`}
          </pre>
        )}
      </motion.div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 5. Draft History Timeline Diagram
 * ────────────────────────────────────────────────────────────────────────── */
const SNAPSHOTS = [
  {
    id: 's1',
    kind: 'Saved by you',
    time: 'Today, 2:20 PM',
    preview: 'Sunday walk notes\n\nQuiet afternoon by the park — ideas for the spring garden.',
  },
  {
    id: 's2',
    kind: 'Saved automatically',
    time: 'Today, 2:12 PM',
    preview: 'Sunday walk notes\n\nQuick reminder to pick up herbs and sketch the patio.',
  },
  {
    id: 's3',
    kind: 'Saved automatically',
    time: 'Yesterday, 7:45 PM',
    preview: 'Sunday walk notes\n\nFirst rough thoughts for the weekend.',
  },
];

export function VersionTimelineDiagram() {
  const [selected, setSelected] = useState(SNAPSHOTS[0].id);
  const current = SNAPSHOTS.find((s) => s.id === selected) ?? SNAPSHOTS[0];

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-3 border-b border-border bg-sidebar flex items-center justify-between text-[13px]">
        <span className="inline-flex items-center gap-2 font-medium text-foreground">
          <History className="w-4 h-4 text-muted-foreground" />
          Earlier drafts
        </span>
        <span className="text-[12px] text-muted-foreground">Up to 50 saved per note</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr]">
        <div className="border-b sm:border-b-0 sm:border-r border-border p-2.5 space-y-1">
          {SNAPSHOTS.map((snap) => (
            <button
              key={snap.id}
              type="button"
              onClick={() => setSelected(snap.id)}
              className={`w-full text-left rounded-xl px-3.5 py-2.5 transition-colors duration-150 cursor-pointer ${
                selected === snap.id ? 'bg-selection' : 'hover:bg-muted/60'
              }`}
            >
              <div className="text-[12.5px] font-medium text-foreground">{snap.kind}</div>
              <div className="text-[11.5px] text-muted-foreground">{snap.time}</div>
            </button>
          ))}
        </div>
        <div className="p-5 flex flex-col justify-between gap-5">
          <p className="text-[14px] leading-[1.7] text-foreground/85 whitespace-pre-wrap">
            {current.preview}
          </p>
          <div className="text-[12.5px] text-muted-foreground">
            Restoring an old draft saves your current one first, so you can always go back.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 6. Audio Memo Waveform Player
 * ────────────────────────────────────────────────────────────────────────── */
const WAVEFORM_BARS = Array.from({ length: 44 }, (_, i) => {
  const v = Math.sin(i * 0.55) * 0.35 + Math.cos(i * 1.3) * 0.25 + 0.5;
  return Math.max(0.22, Math.min(1, v));
});

const SPEEDS = ['0.75×', '1×', '1.25×', '1.5×', '2×'];

export function AudioWaveformDiagram() {
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  return (
    <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-medium text-foreground">Morning voice memo</span>
        <span className="text-[12px] text-muted-foreground tabular-nums">1:14</span>
      </div>

      <div className={`flex items-center gap-3.5 ${playing ? 'odo-eq-active' : ''}`}>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause preview' : 'Play preview'}
          className="w-10 h-10 rounded-full bg-[#426DF5] text-white inline-flex items-center justify-center shrink-0 hover:bg-[#355CE0] transition-colors cursor-pointer"
        >
          {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <div className="flex-1 flex items-center gap-[3px] h-10" aria-hidden="true">
          {WAVEFORM_BARS.map((height, idx) => (
            <span
              key={idx}
              className="odo-eq-bar flex-1 rounded-full"
              style={{
                height: `${Math.round(height * 34)}px`,
                backgroundColor: idx < 18 ? '#426DF5' : 'var(--border)',
                animationDelay: `${(idx % 9) * 0.08}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border text-[12.5px] text-muted-foreground">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
            className="text-foreground font-medium hover:text-[var(--odo-accent)] transition-colors cursor-pointer tabular-nums"
          >
            {SPEEDS[speedIdx]}
          </button>
          <button
            type="button"
            onClick={() => setLoop((l) => !l)}
            aria-pressed={loop}
            className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              loop ? 'text-[var(--odo-accent)] font-medium' : 'hover:text-foreground'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>Loop</span>
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5">
          <Mic className="w-3.5 h-3.5" />
          <span>Speak to type</span>
        </span>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 7. Focus Mode Preview
 * ────────────────────────────────────────────────────────────────────────── */
export function FocusModeDiagram() {
  return (
    <div className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8 flex flex-col items-center justify-between gap-7 min-h-[210px]">
      <div className="w-full max-w-[300px] space-y-2.5 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Focus mode</span>
        </div>
        <div className="text-[18px] font-semibold tracking-tight text-foreground">
          Just you and the page.
        </div>
        <p className="text-[14px] leading-[1.65] text-muted-foreground">
          Everything else fades away so you can finish your thought without distractions.
        </p>
      </div>

      <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-card border border-border text-[12px] text-muted-foreground tabular-nums">
        <span>318 words</span>
        <span aria-hidden="true">·</span>
        <span>12 min</span>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 8. Organizing Preview (Folders & Tags)
 * ────────────────────────────────────────────────────────────────────────── */
export function OrganizationDiagram() {
  const folders = [
    { name: 'All notes', count: 24 },
    { name: 'Work', count: 9 },
    { name: 'Personal', count: 7 },
    { name: 'Reading', count: 5 },
    { name: 'Journal', count: 3 },
  ];

  const tags = [
    { name: 'ideas', color: '#3B82F6', count: 8 },
    { name: 'projects', color: '#8B5CF6', count: 4 },
    { name: 'travel', color: '#22C55E', count: 6 },
    { name: 'books', color: '#EF4444', count: 5 },
  ];

  return (
    <div className="rounded-2xl border border-border bg-card p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="space-y-2.5">
        <div className="text-[12.5px] text-muted-foreground font-medium">Folders</div>
        <div className="space-y-1">
          {folders.map((folder, i) => (
            <div
              key={folder.name}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-[13.5px] ${
                i === 1 ? 'bg-selection text-foreground font-medium' : 'text-muted-foreground'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Folder className="w-3.5 h-3.5" />
                {folder.name}
              </span>
              <span className="text-[12px] tabular-nums">{folder.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="text-[12.5px] text-muted-foreground font-medium">Tags</div>
        <div className="space-y-1">
          {tags.map((tag) => (
            <div
              key={tag.name}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-[13.5px] text-foreground/85"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tag.color }} />
                <span>{tag.name}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] text-muted-foreground tabular-nums">
                <Hash className="w-3 h-3" />
                {tag.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 9. Color Accent Picker Preview
 * ────────────────────────────────────────────────────────────────────────── */
export function PersonalizationStrip() {
  const [selected, setSelected] = useState(ACCENT_COLORS[5]);

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div
        className="h-[3px] w-full transition-colors duration-300"
        style={{ backgroundColor: selected.hex }}
      />
      <div className="p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-[15px] font-semibold text-foreground">
              {selected.name} accent
            </div>
            <div className="text-[13px] text-muted-foreground">
              Pick a color to mark important notes at a glance.
            </div>
          </div>

          <div className="flex items-center gap-2" role="radiogroup" aria-label="Choose note accent color">
            {ACCENT_COLORS.map((color) => {
              const isActive = color.hex === selected.hex;
              return (
                <button
                  key={color.hex}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  aria-label={color.name}
                  onClick={() => setSelected(color)}
                  className={`w-7 h-7 rounded-full transition-transform duration-150 cursor-pointer flex items-center justify-center ${
                    isActive ? 'scale-110 ring-2 ring-offset-2 ring-offset-card' : 'hover:scale-105'
                  }`}
                  style={{
                    backgroundColor: color.hex,
                    ...(isActive ? { boxShadow: `0 0 0 2px ${color.hex}` } : {}),
                  }}
                >
                  {isActive && <Check className="w-3.5 h-3.5 text-white" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-border p-4 flex items-center justify-between bg-background/60">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 transition-colors duration-300"
              style={{ backgroundColor: selected.hex }}
            />
            <div className="min-w-0">
              <div className="text-[14px] font-medium text-foreground truncate">
                Morning pages
              </div>
              <div className="text-[12.5px] text-muted-foreground truncate">
                Shows softly at the top of your note and in your list.
              </div>
            </div>
          </div>
          <Plus className="w-4 h-4 text-muted-foreground shrink-0" />
        </div>
      </div>
    </div>
  );
}
