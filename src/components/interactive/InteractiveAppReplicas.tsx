import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  EyeOff,
  Files,
  Link2,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  Timer,
  X,
  FileText,
  Star,
  Trash2,
  Network,
  BarChart3,
  Sparkles,
  Keyboard,
  Moon,
  Sun,
  Menu,
  PanelLeft,
  HelpCircle,
  Square,
  SlidersHorizontal,
} from 'lucide-react';
import { TEMPLATES, OdoTemplate } from '@/src/data/odoData';
import { OdoGlyph } from '@/src/components/brand/OdoBrand';
import { useTheme } from '@/src/context/ThemeContext';

/* ──────────────────────────────────────────────────────────────────────────
 * 1. LIVING "TRY IT RIGHT HERE" LAB: Mini Note + Faithful Knowledge Graph
 * ────────────────────────────────────────────────────────────────────────── */
interface LiveNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
  favorite?: boolean;
  ghost?: boolean;
}

const BASE_NODES: LiveNode[] = [
  { id: 'welcome', label: 'Welcome to Odo Notes', x: 196, y: 108, color: '#F97316', favorite: true },
  { id: 'history', label: 'History Class', x: 108, y: 206, color: '#8FA0B8' },
  { id: 'science', label: 'Science Class', x: 348, y: 194, color: '#8FA0B8' },
  { id: 'essay', label: 'Essay Draft', x: 326, y: 84, color: '#8FA0B8', ghost: true },
];

const QUICK_LINKS = ['History Class', 'Science Class', 'Essay Draft'] as const;

export function LiveLinkGraphLab() {
  const [noteText, setNoteText] = useState(
    'A quiet space for thoughts to connect.\n\nStarted taking notes in [[History Class]].\nTry adding another link below.'
  );
  const [createdGhosts, setCreatedGhosts] = useState<string[]>([]);
  const [hideUnlinked, setHideUnlinked] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>('science');
  const [toast, setToast] = useState<string | null>(null);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(BASE_NODES.map((n) => [n.id, { x: n.x, y: n.y }]))
  );
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const movedRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
  };

  const activeLinks = useMemo(() => {
    const matches = new Set<string>();
    const re = /\[\[([^\]]+)\]\]/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(noteText)) !== null) {
      matches.add(m[1].trim().toLowerCase());
    }
    return matches;
  }, [noteText]);

  const nodes = useMemo(() => {
    return BASE_NODES.map((node) => {
      const isGhost = Boolean(node.ghost && !createdGhosts.includes(node.id));
      const pos = positions[node.id] ?? { x: node.x, y: node.y };
      const linkedToWelcome = activeLinks.has(node.label.toLowerCase());
      const connectionCount =
        node.id === 'welcome'
          ? BASE_NODES.filter((n) => n.id !== 'welcome' && activeLinks.has(n.label.toLowerCase())).length
          : linkedToWelcome
          ? 1
          : 0;
      return {
        ...node,
        ...pos,
        isGhost,
        linkedToWelcome,
        connectionCount,
        radius: 13 + connectionCount * 4,
      };
    });
  }, [activeLinks, createdGhosts, positions]);

  const edges = useMemo(() => {
    const welcome = nodes.find((n) => n.id === 'welcome')!;
    return nodes
      .filter((n) => n.id !== 'welcome' && n.linkedToWelcome)
      .map((target) => ({ from: welcome, to: target, isGhost: target.isGhost }));
  }, [nodes]);

  const visibleNodes = useMemo(
    () => (hideUnlinked ? nodes.filter((n) => n.connectionCount > 0 || n.id === 'welcome') : nodes),
    [hideUnlinked, nodes]
  );

  const toggleLink = (label: string) => {
    const token = `[[${label}]]`;
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`\\[\\[${escaped}\\]\\]`, 'i').test(noteText)) {
      setNoteText((prev) =>
        prev.replace(new RegExp(`\\s?\\[\\[${escaped}\\]\\]`, 'gi'), '').trimEnd()
      );
      showToast(`Unlinked ${label}`);
    } else {
      setNoteText((prev) => `${prev.trimEnd()} ${token}`);
      showToast(`Linked ${label}`);
    }
  };

  const handleNodeClick = (node: (typeof nodes)[number]) => {
    if (movedRef.current) return;
    if (node.isGhost) {
      setCreatedGhosts((prev) => [...prev, node.id]);
      setSelectedId(node.id);
      showToast(`Created "${node.label}"`);
    } else {
      setSelectedId((prev) => (prev === node.id ? null : node.id));
    }
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId || !svgRef.current) return;
    movedRef.current = true;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 460;
    const y = ((e.clientY - rect.top) / rect.height) * 280;
    setPositions((prev) => ({
      ...prev,
      [draggingId]: {
        x: Math.max(48, Math.min(412, x)),
        y: Math.max(38, Math.min(238, y)),
      },
    }));
  };

  const resetGraph = () => {
    setPositions(Object.fromEntries(BASE_NODES.map((n) => [n.id, { x: n.x, y: n.y }])));
    setZoom(1);
    setHideUnlinked(false);
    setSelectedId('science');
  };

  const createdCount = nodes.filter((n) => !n.isGhost).length;
  const linkCount = edges.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left: Calm Interactive Mini Note */}
      <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1] shadow-[0_14px_40px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
        <div className="h-[3px] w-full bg-[#F97316]" />
        <div className="p-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-muted-foreground">Live note</span>
              <span className="text-[#426DF5] font-medium">Type [[Title]]</span>
            </div>

            <div className="text-[20px] font-bold tracking-tight text-foreground">
              Welcome to Odo Notes
            </div>

            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              rows={5}
              aria-label="Interactive mini note editor"
              className="w-full rounded-xl bg-muted/45 dark:bg-white/[0.04] border border-border px-3.5 py-3 text-[14px] leading-[1.68] text-foreground focus:outline-none focus:ring-2 focus:ring-[#426DF5]/50 resize-none"
            />
          </div>

          <div className="space-y-2.5">
            <div className="text-[12px] text-muted-foreground">Tap to connect or unlink:</div>
            <div className="flex flex-wrap gap-2">
              {QUICK_LINKS.map((label) => {
                const isLinked = activeLinks.has(label.toLowerCase());
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toggleLink(label)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors cursor-pointer ${
                      isLinked
                        ? 'bg-[#426DF5] border-[#426DF5] text-white'
                        : 'bg-background border-border text-foreground/80 hover:border-[#426DF5]/50'
                    }`}
                  >
                    <Link2 className="w-3 h-3" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Interactive Knowledge Graph */}
      <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1] shadow-[0_14px_40px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
        <div className="px-5 py-4 border-b border-border flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Network className="w-4 h-4 text-foreground" />
              <span className="text-[16px] font-semibold tracking-tight text-foreground">
                Knowledge Graph
              </span>
              <span className="text-[12.5px] text-muted-foreground tabular-nums">
                {createdCount} notes · {linkCount} {linkCount === 1 ? 'link' : 'links'}
              </span>
            </div>
            <p className="text-[12px] text-muted-foreground leading-snug max-w-lg">
              Drag any note, zoom with the controls, or click a dashed circle to create it.
            </p>
          </div>
          <button
            type="button"
            onClick={resetGraph}
            aria-label="Reset graph view"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex-1 min-h-[290px] bg-white dark:bg-[#111114] overflow-hidden select-none">
          <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="w-8 h-8 rounded-lg bg-card border border-border shadow-xs inline-flex items-center justify-center text-foreground/80 hover:bg-muted transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="w-8 h-8 rounded-lg bg-card border border-border shadow-xs inline-flex items-center justify-center text-foreground/80 hover:bg-muted transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={resetGraph}
              aria-label="Fit graph"
              className="w-8 h-8 rounded-lg bg-card border border-border shadow-xs inline-flex items-center justify-center text-foreground/80 hover:bg-muted transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 460 280"
            className="w-full h-full min-h-[290px] touch-none"
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDraggingId(null)}
            onPointerLeave={() => setDraggingId(null)}
            onDoubleClick={resetGraph}
            role="img"
            aria-label="Interactive Knowledge Graph connected to the mini note editor"
          >
            <g
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: '230px 140px',
                transition: draggingId ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {edges.map((edge) => {
                const fromVis = visibleNodes.some((n) => n.id === edge.from.id);
                const toVis = visibleNodes.some((n) => n.id === edge.to.id);
                if (!fromVis || !toVis) return null;
                return (
                  <line
                    key={`${edge.from.id}-${edge.to.id}`}
                    x1={edge.from.x}
                    y1={edge.from.y}
                    x2={edge.to.x}
                    y2={edge.to.y}
                    stroke={edge.isGhost ? '#426DF5' : 'var(--muted-foreground)'}
                    strokeOpacity={edge.isGhost ? 0.55 : 0.42}
                    strokeWidth={1.75}
                    strokeDasharray={edge.isGhost ? '5 4' : undefined}
                  />
                );
              })}

              {visibleNodes.map((node) => {
                const isSelected = selectedId === node.id;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x} ${node.y})`}
                    className={`cursor-grab active:cursor-grabbing ${node.isGhost ? 'odo-ghost-march' : ''}`}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      movedRef.current = false;
                      setDraggingId(node.id);
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNodeClick(node);
                    }}
                  >
                    {node.favorite && (
                      <circle
                        r={node.radius + 4}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth={2}
                        strokeOpacity={0.72}
                      />
                    )}
                    <circle
                      className={node.isGhost ? 'ghost-ring' : ''}
                      r={node.radius}
                      fill={node.isGhost ? 'var(--card)' : node.color}
                      stroke={
                        node.isGhost
                          ? '#426DF5'
                          : isSelected
                          ? 'var(--foreground)'
                          : 'var(--card)'
                      }
                      strokeWidth={node.isGhost ? 1.8 : isSelected ? 2.8 : 1.5}
                      strokeDasharray={node.isGhost ? '4 4' : undefined}
                    />
                    {node.isGhost && (
                      <path
                        d="M-4 0H4M0 -4V4"
                        stroke="#426DF5"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                      />
                    )}
                    <text
                      y={node.radius + 17}
                      textAnchor="middle"
                      fill="var(--foreground)"
                      fontSize="11.5"
                      fontWeight={node.id === 'welcome' || isSelected ? 600 : 500}
                      fontFamily="Inter Tight, system-ui, sans-serif"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-[#0B0F1A] dark:bg-white text-white dark:text-[#0B0F1A] text-[12px] font-medium shadow-md whitespace-nowrap"
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="px-4 py-3 border-t border-border flex flex-wrap items-center justify-between gap-3 text-[12px] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setHideUnlinked((h) => !h)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                hideUnlinked
                  ? 'border-[#426DF5]/50 bg-selection text-foreground'
                  : 'border-border hover:bg-muted/60 text-foreground/80'
              }`}
            >
              {hideUnlinked ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{hideUnlinked ? 'Show unlinked' : 'Hide unlinked'}</span>
            </button>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8FA0B8]" />
              <span>Unlinked</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-[#F59E0B]" />
              <span>Favorite</span>
            </span>
          </div>
          <span className="hidden sm:inline">Node size = connection count</span>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 2. Interactive Note Templates Dialog (zero screenshots)
 * ────────────────────────────────────────────────────────────────────────── */
const TEMPLATE_TINTS: Record<string, string> = {
  '#3B82F6': 'rgba(59,130,246,0.12)',
  '#8B5CF6': 'rgba(139,92,246,0.12)',
  '#F59E0B': 'rgba(245,158,11,0.14)',
  '#06B6D4': 'rgba(6,182,212,0.12)',
  '#EF4444': 'rgba(239,68,68,0.12)',
  '#22C55E': 'rgba(34,197,94,0.12)',
};

export function InteractiveTemplatesReplica() {
  const [selected, setSelected] = useState<OdoTemplate | null>(null);

  return (
    <div className="rounded-3xl bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1] shadow-[0_14px_40px_rgba(0,0,0,0.06)] p-6 sm:p-8 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-[20px] font-bold tracking-tight text-foreground">Note Templates</h3>
          <p className="text-[14px] text-muted-foreground">
            Start with a pre-built template — click one to look inside.
          </p>
        </div>
        {selected && (
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close template preview"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {selected ? (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="rounded-2xl border border-border overflow-hidden bg-background/70"
          >
            <div className="h-[3px] w-full" style={{ backgroundColor: selected.accent }} />
            <div className="p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className="w-8 h-8 rounded-full inline-flex items-center justify-center"
                    style={{
                      backgroundColor: TEMPLATE_TINTS[selected.accent],
                      color: selected.accent,
                    }}
                  >
                    <Files className="w-4 h-4" />
                  </span>
                  <span className="text-[13px] font-medium text-muted-foreground">
                    {selected.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-[13px] font-medium text-[#426DF5] hover:underline underline-offset-4 cursor-pointer"
                >
                  Back to all templates
                </button>
              </div>
              <h4 className="text-[24px] font-bold tracking-tight text-foreground">
                {selected.sampleHeading}
              </h4>
              <div className="space-y-2 text-[15px] leading-[1.7] text-foreground/80">
                {selected.sampleLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelected(tpl)}
                className="group relative text-left rounded-2xl bg-card border border-border border-l-[3px] p-5 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                style={{ borderLeftColor: tpl.accent }}
              >
                <div
                  className="w-10 h-10 rounded-full inline-flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105"
                  style={{
                    backgroundColor: TEMPLATE_TINTS[tpl.accent],
                    color: tpl.accent,
                  }}
                >
                  <Files className="w-[18px] h-[18px]" />
                </div>
                <div className="text-[16px] font-semibold tracking-tight text-foreground mb-1">
                  {tpl.name}
                </div>
                <p className="text-[13.5px] leading-[1.55] text-muted-foreground">
                  {tpl.description}
                </p>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 3. Redesigned Interactive Focus Mode Desktop Window
 *    Crisp two-part window matching Odo Notes' serene real layout:
 *    icon rail + All Notes panel that smoothly collapses into a calm,
 *    centered paper canvas with live word count, timer, and inline editing.
 * ────────────────────────────────────────────────────────────────────────── */
interface FocusNote {
  id: string;
  title: string;
  time: string;
  accent: string;
  preview: string;
  body: string;
}

const FOCUS_NOTES: FocusNote[] = [
  {
    id: 'science',
    title: 'Science Class',
    time: '1m ago',
    accent: '#22C55E',
    preview: 'Observations from today’s lab session and open questions.',
    body: `Observations from today's lab session and open questions.

## Before Friday
Revisit the notes from last week and double-check the final table.

> Keep observations short and clear.`,
  },
  {
    id: 'history',
    title: 'History Class',
    time: '2m ago',
    accent: '#3B82F6',
    preview: 'From the start… key dates and people worth remembering.',
    body: `From the start — key dates and ideas worth remembering.

## Key summary
Written records helped early communities preserve laws, stories, and discoveries across generations.

> Source: Welcome to Odo Notes`,
  },
  {
    id: 'welcome',
    title: 'Welcome to Odo Notes',
    time: '58m ago',
    accent: '#F97316',
    preview: 'A quiet space for thoughts to connect.',
    body: `A quiet space for thoughts to connect.
Odo keeps your meeting notes, daily reflections, project ideas, and useful references together — so you can return to what matters without getting in your way.

## 01 — Start with a note
Write down an idea, capture a thought, or create a note for something you're working on.

## 02 — Find your structure
Use folders for broad areas of your life and tags to connect notes across different topics.

## 03 — Keep useful things close
Favorite important notes and use search to find everything else.

> Just write.`,
  },
];

function FocusRichBody({ body, onClick }: { body: string; onClick: () => void }) {
  const lines = body.split('\n');
  return (
    <div
      onClick={onClick}
      title="Click anywhere to edit"
      className="cursor-text space-y-3 text-left"
    >
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        if (trimmed.startsWith('## ')) {
          return (
            <h4
              key={idx}
              className="pt-2 text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] leading-[1.25] text-foreground"
            >
              {trimmed.slice(3)}
            </h4>
          );
        }

        if (trimmed.startsWith('> ')) {
          return (
            <blockquote
              key={idx}
              className="mt-3 border-l-2 border-[#426DF5] pl-4 py-0.5 text-[18px] font-serif italic text-foreground/65"
            >
              {trimmed.slice(2)}
            </blockquote>
          );
        }

        return (
          <p key={idx} className="text-[15px] sm:text-[15.5px] leading-[1.72] text-foreground/82">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

export function InteractiveFocusModeReplica() {
  const { theme, toggleTheme } = useTheme();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeId, setActiveId] = useState('welcome');
  const [drafts, setDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(FOCUS_NOTES.map((n) => [n.id, n.body]))
  );
  const [isEditing, setIsEditing] = useState(false);
  const [seconds, setSeconds] = useState(16);

  // Live reading/writing timer ticks smoothly
  useEffect(() => {
    const id = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const activeNote = FOCUS_NOTES.find((n) => n.id === activeId) ?? FOCUS_NOTES[2];
  const currentBody = drafts[activeId] ?? '';
  const wordCount = currentBody.trim() ? currentBody.trim().split(/\s+/).length : 0;
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  const readMins = Math.max(1, Math.round(wordCount / 180));

  return (
    <div className="rounded-[22px] sm:rounded-[26px] bg-white dark:bg-[#121215] border border-black/[0.09] dark:border-white/[0.11] shadow-[0_20px_56px_rgba(0,0,0,0.08)] overflow-hidden">
      {/* Subtle dark desktop window bar tying Hero & Focus Mode into one cohesive product */}
      <div className="h-9 bg-[#09090B] text-white/90 px-3.5 flex items-center justify-between text-[12px] border-b border-white/[0.06] select-none">
        <div className="flex items-center gap-2.5 min-w-0">
          <Menu className="w-3.5 h-3.5 text-white/55 shrink-0" />
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? 'Show sidebar' : 'Collapse sidebar'}
            className="text-white/70 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <PanelLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-medium truncate">{activeNote.title} — Odo Notes</span>
        </div>
        <div className="hidden sm:flex items-center gap-3.5 text-white/55 shrink-0">
          <HelpCircle className="w-3.5 h-3.5" />
          <Minus className="w-3.5 h-3.5" />
          <Square className="w-2.5 h-2.5" />
          <X className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Main split workspace */}
      <div className="flex flex-col md:flex-row min-h-[470px]">
        {/* Mobile compact note switcher (visible when not in pure Focus view) */}
        <AnimatePresence initial={false}>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex md:hidden items-center gap-2 px-4 py-2.5 border-b border-border bg-sidebar overflow-x-auto no-scrollbar"
            >
              {FOCUS_NOTES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setActiveId(n.id);
                    setIsEditing(false);
                  }}
                  className={`px-3 py-1 rounded-full text-[12px] whitespace-nowrap shrink-0 cursor-pointer ${
                    n.id === activeId
                      ? 'bg-[#426DF5] text-white font-medium'
                      : 'bg-card border border-border text-muted-foreground'
                  }`}
                >
                  {n.title}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop collapsed icon rail + All Notes column (matches real Focus Mode layout) */}
        <AnimatePresence initial={false}>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 312, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:flex border-r border-border overflow-hidden bg-sidebar shrink-0"
            >
              {/* Slim icon rail */}
              <div className="w-[56px] border-r border-border flex flex-col items-center justify-between py-3.5 shrink-0">
                <div className="flex flex-col items-center gap-3">
                  <OdoGlyph size={30} />
                  <span className="w-8 h-8 rounded-lg border border-border bg-card inline-flex items-center justify-center text-muted-foreground">
                    <Plus className="w-4 h-4" />
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-muted inline-flex items-center justify-center text-foreground">
                    <FileText className="w-4 h-4" />
                  </span>
                  <Star className="w-4 h-4 text-muted-foreground" />
                  <Trash2 className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex flex-col items-center gap-3.5 text-muted-foreground">
                  <Network className="w-4 h-4" />
                  <BarChart3 className="w-4 h-4" />
                  <Sparkles className="w-4 h-4" />
                  <Keyboard className="w-4 h-4" />
                  <button
                    type="button"
                    onClick={() => toggleTheme()}
                    aria-label="Toggle light or dark mode"
                    className="cursor-pointer hover:text-foreground transition-colors"
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* All Notes list */}
              <div className="w-[256px] p-3.5 space-y-3 shrink-0">
                <div className="flex items-center justify-between px-1">
                  <div>
                    <div className="text-[13.5px] font-semibold text-foreground leading-tight">
                      All Notes
                    </div>
                    <div className="text-[11px] text-muted-foreground">3 notes</div>
                  </div>
                  <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
                </div>

                {/* Recent quick pills */}
                <div className="flex gap-1.5 overflow-hidden">
                  {FOCUS_NOTES.slice(0, 2).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setActiveId(n.id);
                        setIsEditing(false);
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border text-[10.5px] text-muted-foreground whitespace-nowrap truncate cursor-pointer hover:text-foreground"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: n.accent }}
                      />
                      <span className="truncate">{n.title}</span>
                    </button>
                  ))}
                </div>

                {/* Note cards */}
                <div className="space-y-2 pt-0.5">
                  {FOCUS_NOTES.map((n) => {
                    const isActive = n.id === activeId;
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setActiveId(n.id);
                          setIsEditing(false);
                        }}
                        className={`w-full text-left rounded-xl p-3 border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-muted/90 border-border border-l-2 border-l-foreground shadow-2xs'
                            : 'border-transparent hover:bg-muted/50'
                        }`}
                      >
                        <div className="text-[13px] font-semibold text-foreground truncate">
                          {n.title}
                        </div>
                        <div className="text-[11.5px] text-muted-foreground line-clamp-1 mt-0.5">
                          {n.preview}
                        </div>
                        <div className="text-[10.5px] text-text-muted text-right mt-1.5">
                          {n.time}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main quiet writing canvas */}
        <div className="relative flex-1 bg-card flex flex-col justify-between px-6 sm:px-10 md:px-14 py-7 sm:py-9">
          <div className="space-y-7">
            {/* Floating centered Focus pill mirroring the real app */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full bg-card border border-border shadow-[0_6px_22px_rgba(0,0,0,0.06)] text-[12.5px]">
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed((c) => !c)}
                  className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-[#426DF5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {sidebarCollapsed ? (
                    <>
                      <X className="w-3.5 h-3.5" />
                      <span>Exit</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5 text-[#426DF5]" />
                      <span>Hide sidebar</span>
                    </>
                  )}
                </button>
                <span className="h-3.5 w-px bg-border" />
                <span className="text-muted-foreground tabular-nums whitespace-nowrap">
                  {wordCount} words
                </span>
                <span className="inline-flex items-center gap-1 text-muted-foreground tabular-nums whitespace-nowrap">
                  <Timer className="w-3.5 h-3.5" />
                  {mins}:{secs}
                </span>
              </div>
            </div>

            {/* Centered editorial reading/writing sheet */}
            <div className="mx-auto w-full max-w-[600px] space-y-5">
              <div
                className="h-[3px] w-full rounded-full transition-colors duration-300"
                style={{ backgroundColor: activeNote.accent }}
              />

              <div className="flex items-start justify-between gap-4 pt-1">
                <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
                  {activeNote.title}
                </h3>
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="mt-2 px-3 py-1 rounded-full bg-selection text-[12px] font-medium text-[#426DF5] hover:opacity-90 cursor-pointer shrink-0"
                  >
                    Done
                  </button>
                )}
              </div>

              {isEditing ? (
                <textarea
                  value={currentBody}
                  autoFocus
                  onChange={(e) => setDrafts((prev) => ({ ...prev, [activeId]: e.target.value }))}
                  rows={9}
                  aria-label="Edit note in Focus Mode"
                  className="w-full bg-transparent text-[15px] sm:text-[15.5px] leading-[1.72] text-foreground/85 focus:outline-none resize-none"
                />
              ) : (
                <FocusRichBody body={currentBody} onClick={() => setIsEditing(true)} />
              )}
            </div>
          </div>

          {/* Quiet status line anchored neatly at bottom */}
          <div className="mx-auto w-full max-w-[600px] pt-8 mt-6 border-t border-border/70 flex items-center justify-between text-[12px] text-muted-foreground">
            <span>{isEditing ? 'Saving as you type' : 'Click the page to start writing'}</span>
            <span className="tabular-nums">{readMins} min read</span>
          </div>
        </div>
      </div>
    </div>
  );
}
