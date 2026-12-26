import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bold,
  CheckSquare,
  ChevronsRight,
  Code2,
  FileText,
  Folder,
  HelpCircle,
  Italic,
  Keyboard,
  List,
  Menu,
  Minus,
  Moon,
  Network,
  PanelLeft,
  Pencil,
  Plus,
  Redo2,
  Search,
  Sparkles,
  Square,
  Star,
  Strikethrough,
  Sun,
  Tag,
  Trash2,
  Underline,
  Undo2,
  X,
  RotateCcw,
} from 'lucide-react';
import { OdoGlyph } from '@/src/components/brand/OdoBrand';
import { TEMPLATES } from '@/src/data/odoData';

interface DemoNote {
  id: string;
  title: string;
  body: string;
  accent: string;
  tags: string[];
  folder: string | null;
  favorite: boolean;
  trashed: boolean;
  updatedAt: string;
}

const INITIAL_NOTES: DemoNote[] = [
  {
    id: 'welcome',
    title: 'Welcome to Odo Notes',
    accent: '#F97316',
    tags: [],
    folder: null,
    favorite: false,
    trashed: false,
    updatedAt: '3d ago',
    body: `A quiet space for thoughts to connect.
Odo keeps your meeting notes, daily reflections, project ideas, and useful references together — so you can return to what matters without getting in your way.

## 01 — Start with a note
Write down an idea, capture a thought, or create a note for something you're working on.

## 02 — Find your structure
Use folders for broad areas of your life and tags to connect notes across different topics.

## 03 — Keep useful things close
Favorite important notes and use search to find everything else.

## 04 — See the connections
Explore Knowledge Graph to discover how your notes relate to one another.

## 05 — Make it yours
Start with a template and adapt it to your own way of thinking.

> Just write.`,
  },
  {
    id: 'history',
    title: 'History Class',
    accent: '#3B82F6',
    tags: ['study'],
    folder: 'Notes',
    favorite: true,
    trashed: false,
    updatedAt: '2m ago',
    body: `Key notes from this week's chapter and open questions to revisit.

## Main takeaways
- Cities grew quickly around early trade routes.
- Written records changed how communities remembered decisions.

> Source: Welcome to Odo Notes`,
  },
  {
    id: 'science',
    title: 'Science Class',
    accent: '#22C55E',
    tags: ['study'],
    folder: 'Notes',
    favorite: false,
    trashed: false,
    updatedAt: '1m ago',
    body: `Lab observations and things to double-check before Friday.

## Checklist
- [x] Record baseline measurements
- [ ] Compare notes with partner`,
  },
];

type LibraryFilter = 'all' | 'favorites' | 'trash';

interface HeroAppDemoProps {
  mode: 'light' | 'dark';
  onToggleMode: (next: 'light' | 'dark') => void;
}

/* Crisp rich preview renderer matching Odo Notes' real typography */
function RichNoteBody({
  body,
  isDark,
  onClickEdit,
}: {
  body: string;
  isDark: boolean;
  onClickEdit: () => void;
}) {
  const lines = body.split('\n');

  return (
    <div
      onClick={onClickEdit}
      title="Click to edit this note"
      className="cursor-text space-y-2.5 text-left"
    >
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;

        if (trimmed.startsWith('## ')) {
          return (
            <h3
              key={i}
              className={`pt-2 text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] leading-[1.25] ${
                isDark ? 'text-[#F5F5F7]' : 'text-[#111111]'
              }`}
            >
              {trimmed.slice(3)}
            </h3>
          );
        }

        if (trimmed.startsWith('> ')) {
          return (
            <blockquote
              key={i}
              className={`mt-2 border-l-2 border-[#426DF5] pl-3.5 py-0.5 text-[15px] italic ${
                isDark ? 'text-[#B4B4BC]' : 'text-[#555559]'
              }`}
            >
              {trimmed.slice(2)}
            </blockquote>
          );
        }

        if (trimmed.startsWith('- [x] ') || trimmed.startsWith('- [ ] ')) {
          const checked = trimmed.startsWith('- [x] ');
          return (
            <div
              key={i}
              className={`flex items-center gap-2 text-[13.5px] leading-[1.55] ${
                isDark ? 'text-[#D6D6DC]' : 'text-[#262626]'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 rounded-[4px] border inline-flex items-center justify-center shrink-0 text-[10px] ${
                  checked
                    ? 'bg-[#426DF5] border-[#426DF5] text-white'
                    : isDark
                    ? 'border-white/25'
                    : 'border-black/25'
                }`}
              >
                {checked ? '✓' : ''}
              </span>
              <span className={checked ? 'line-through opacity-60' : ''}>{trimmed.slice(6)}</span>
            </div>
          );
        }

        if (trimmed.startsWith('- ')) {
          return (
            <div
              key={i}
              className={`flex items-start gap-2.5 text-[13.5px] leading-[1.58] ${
                isDark ? 'text-[#D6D6DC]' : 'text-[#2B2B2D]'
              }`}
            >
              <span
                className={`mt-[8px] w-1.5 h-1.5 rounded-full shrink-0 ${
                  isDark ? 'bg-white/45' : 'bg-black/40'
                }`}
              />
              <span>{trimmed.slice(2)}</span>
            </div>
          );
        }

        return (
          <p
            key={i}
            className={`text-[13.5px] leading-[1.6] ${
              isDark ? 'text-[#D6D6DC]' : 'text-[#2A2A2C]'
            }`}
          >
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

export function InteractiveHeroAppDemo({ mode, onToggleMode }: HeroAppDemoProps) {
  const isDark = mode === 'dark';

  const [notes, setNotes] = useState<DemoNote[]>(INITIAL_NOTES);
  const [activeId, setActiveId] = useState<string>('welcome');
  const [filter, setFilter] = useState<LibraryFilter>('all');
  const [search, setSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editorMode, setEditorMode] = useState<'rich' | 'raw'>('rich');
  const [isEditingRich, setIsEditingRich] = useState(false);
  const [tagDraft, setTagDraft] = useState('');
  const [addingTag, setAddingTag] = useState(false);
  const [showTemplatesPopover, setShowTemplatesPopover] = useState(false);
  const [history, setHistory] = useState<Record<string, string[]>>({});
  const [redoStack, setRedoStack] = useState<Record<string, string[]>>({});
  const [sortAsc, setSortAsc] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 1800);
  };

  const activeNote = notes.find((n) => n.id === activeId) ?? notes[0];

  const liveNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = notes.filter((n) => {
      if (filter === 'trash') {
        if (!n.trashed) return false;
      } else if (n.trashed) {
        return false;
      }
      if (filter === 'favorites' && !n.favorite) return false;
      if (q && !`${n.title} ${n.body} ${n.tags.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return sortAsc ? [...list].sort((a, b) => a.title.localeCompare(b.title)) : list;
  }, [notes, filter, search, sortAsc]);

  const counts = useMemo(
    () => ({
      all: notes.filter((n) => !n.trashed).length,
      favorites: notes.filter((n) => !n.trashed && n.favorite).length,
      trash: notes.filter((n) => n.trashed).length,
    }),
    [notes]
  );

  const updateBody = (nextBody: string) => {
    if (!activeNote) return;
    setHistory((prev) => ({
      ...prev,
      [activeNote.id]: [...(prev[activeNote.id] ?? []).slice(-12), activeNote.body],
    }));
    setRedoStack((prev) => ({ ...prev, [activeNote.id]: [] }));
    setNotes((prev) =>
      prev.map((n) => (n.id === activeNote.id ? { ...n, body: nextBody, updatedAt: 'Just now' } : n))
    );
  };

  const handleUndo = () => {
    if (!activeNote) return;
    const past = history[activeNote.id] ?? [];
    if (!past.length) return;
    const previous = past[past.length - 1];
    setHistory((prev) => ({ ...prev, [activeNote.id]: past.slice(0, -1) }));
    setRedoStack((prev) => ({
      ...prev,
      [activeNote.id]: [...(prev[activeNote.id] ?? []), activeNote.body],
    }));
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? { ...n, body: previous } : n)));
  };

  const handleRedo = () => {
    if (!activeNote) return;
    const future = redoStack[activeNote.id] ?? [];
    if (!future.length) return;
    const next = future[future.length - 1];
    setRedoStack((prev) => ({ ...prev, [activeNote.id]: future.slice(0, -1) }));
    setHistory((prev) => ({
      ...prev,
      [activeNote.id]: [...(prev[activeNote.id] ?? []), activeNote.body],
    }));
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? { ...n, body: next } : n)));
  };

  const appendSnippet = (snippet: string) => {
    if (!activeNote) return;
    const prefix = activeNote.body.endsWith('\n') || !activeNote.body ? '' : '\n';
    updateBody(`${activeNote.body}${prefix}${snippet}`);
    setIsEditingRich(true);
  };

  const createNote = (title = 'Untitled note', body = 'Start writing here...', accent = '#426DF5') => {
    const id = `note-${Date.now()}`;
    const created: DemoNote = {
      id,
      title,
      body,
      accent,
      tags: [],
      folder: null,
      favorite: false,
      trashed: false,
      updatedAt: 'Just now',
    };
    setNotes((prev) => [created, ...prev]);
    setFilter('all');
    setActiveId(id);
    setEditorMode('rich');
    setIsEditingRich(true);
    setShowTemplatesPopover(false);
    flash('New note created');
  };

  const toggleFavorite = () => {
    if (!activeNote) return;
    setNotes((prev) =>
      prev.map((n) => (n.id === activeNote.id ? { ...n, favorite: !n.favorite } : n))
    );
    flash(activeNote.favorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const toggleTrash = () => {
    if (!activeNote) return;
    const nextTrashed = !activeNote.trashed;
    setNotes((prev) =>
      prev.map((n) => (n.id === activeNote.id ? { ...n, trashed: nextTrashed } : n))
    );
    flash(nextTrashed ? 'Moved to trash' : 'Restored note');
  };

  const addTag = () => {
    if (!activeNote) return;
    const cleaned = tagDraft.trim().toLowerCase().replace(/^#/, '');
    if (!cleaned) {
      setAddingTag(false);
      return;
    }
    if (!activeNote.tags.includes(cleaned)) {
      setNotes((prev) =>
        prev.map((n) => (n.id === activeNote.id ? { ...n, tags: [...n.tags, cleaned] } : n))
      );
    }
    setTagDraft('');
    setAddingTag(false);
  };

  const removeTag = (tag: string) => {
    if (!activeNote) return;
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNote.id ? { ...n, tags: n.tags.filter((t) => t !== tag) } : n
      )
    );
  };

  // Live metrics
  const bodyText = activeNote?.body ?? '';
  const words = bodyText.trim() ? bodyText.trim().split(/\s+/).length : 0;
  const chars = bodyText.length;
  const linesCount = bodyText.split('\n').length;
  const readMins = Math.max(1, Math.round(words / 180));

  // Palette scoped cleanly to this app demo window
  const surfaceBg = isDark ? 'bg-[#0C0C0E] text-[#F2F2F4]' : 'bg-[#FFFFFF] text-[#111111]';
  const sidebarBg = isDark ? 'bg-[#121215] border-white/[0.08]' : 'bg-[#F5F5F6] border-black/[0.08]';
  const listBg = isDark ? 'bg-[#0F0F12] border-white/[0.08]' : 'bg-[#FFFFFF] border-black/[0.08]';
  const hairline = isDark ? 'border-white/[0.08]' : 'border-black/[0.08]';
  const mutedTxt = isDark ? 'text-[#8C8C94]' : 'text-[#66666B]';
  const cardHover = isDark ? 'hover:bg-white/[0.06]' : 'hover:bg-black/[0.04]';

  return (
    <div
      className={`rounded-[14px] sm:rounded-[18px] overflow-hidden border shadow-[0_18px_50px_rgba(0,0,0,0.14)] text-left select-text transition-colors duration-300 ${
        isDark ? 'border-white/[0.12]' : 'border-black/[0.12]'
      } ${surfaceBg}`}
    >
      {/* Authentic dark desktop titlebar matching both real Odo Notes captures */}
      <div className="h-9 bg-[#09090B] text-white/90 px-3 flex items-center justify-between text-[12px] border-b border-white/[0.06] select-none">
        <div className="flex items-center gap-2.5 min-w-0">
          <Menu className="w-3.5 h-3.5 text-white/60 shrink-0" />
          <button
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            className="text-white/70 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <PanelLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-medium truncate">
            {activeNote?.title ?? 'Odo Notes'} — Odo Notes
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-3.5 text-white/55 shrink-0">
          <HelpCircle className="w-3.5 h-3.5" />
          <Minus className="w-3.5 h-3.5" />
          <Square className="w-2.5 h-2.5" />
          <X className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Main 3-pane desktop app body */}
      <div className="relative flex h-[430px] sm:h-[465px] overflow-hidden">
        {/* Column 1: Left Library Sidebar (collapsible) */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 204, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`hidden md:flex flex-col justify-between border-r overflow-hidden shrink-0 ${sidebarBg}`}
            >
              <div className="p-3 space-y-3 overflow-y-auto no-scrollbar w-[204px]">
                {/* Brand */}
                <div className="flex items-center gap-2.5 px-1 pt-0.5">
                  <OdoGlyph size={30} />
                  <div className="leading-tight">
                    <div className="text-[14px] font-bold tracking-tight">odo</div>
                    <div className={`text-[11px] ${mutedTxt}`}>
                      {counts.all} {counts.all === 1 ? 'note' : 'notes'}
                    </div>
                  </div>
                </div>

                {/* Live Search */}
                <div
                  className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] ${
                    isDark
                      ? 'bg-[#19191D] border-white/[0.08] text-white'
                      : 'bg-white border-black/[0.1] text-[#111]'
                  }`}
                >
                  <Search className={`w-3.5 h-3.5 shrink-0 ${mutedTxt}`} />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search notes..."
                    aria-label="Search demo notes"
                    className="w-full bg-transparent outline-none placeholder:text-[#888] text-[12px]"
                  />
                </div>

                {/* + New Note */}
                <button
                  type="button"
                  onClick={() => createNote()}
                  className={`w-full flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-[#1E1E22] border-white/[0.1] hover:bg-[#27272C]'
                      : 'bg-[#E9E9EB] border-black/[0.08] hover:bg-[#E0E0E3]'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New note</span>
                </button>

                {/* Library */}
                <div className="space-y-0.5 pt-1">
                  <div className={`px-2 pb-1 text-[11px] font-medium ${mutedTxt}`}>Library</div>
                  {[
                    { id: 'all' as LibraryFilter, label: 'All notes', icon: FileText, count: counts.all },
                    { id: 'favorites' as LibraryFilter, label: 'Favorites', icon: Star, count: counts.favorites },
                    { id: 'trash' as LibraryFilter, label: 'Trash', icon: Trash2, count: counts.trash },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = filter === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFilter(item.id)}
                        className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[12.5px] transition-colors cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-white/[0.1] text-white font-medium'
                              : 'bg-black/[0.07] text-[#111] font-medium'
                            : `${mutedTxt} ${cardHover}`
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{item.label}</span>
                        </span>
                        <span className="text-[11px] tabular-nums">{item.count}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Folders */}
                <div className="space-y-1 pt-2">
                  <div className={`px-2 flex items-center justify-between text-[11px] font-medium ${mutedTxt}`}>
                    <span className="inline-flex items-center gap-1">
                      <Folder className="w-3 h-3" /> Folders
                    </span>
                    <button
                      type="button"
                      onClick={() => flash('Folders grow with your notes')}
                      className="hover:text-foreground cursor-pointer"
                      aria-label="Add folder"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className={`px-2 text-[11px] ${isDark ? 'text-white/35' : 'text-black/35'}`}>
                    Notes
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-1 pt-1">
                  <div className={`px-2 flex items-center justify-between text-[11px] font-medium ${mutedTxt}`}>
                    <span className="inline-flex items-center gap-1">
                      <Tag className="w-3 h-3" /> Tags
                    </span>
                    <button
                      type="button"
                      onClick={() => setAddingTag(true)}
                      className="hover:text-foreground cursor-pointer"
                      aria-label="Add tag"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1 px-2">
                    <button
                      type="button"
                      onClick={() => setSearch((s) => (s === 'study' ? '' : 'study'))}
                      className={`px-2 py-0.5 rounded-full text-[10.5px] cursor-pointer transition-colors ${
                        search === 'study'
                          ? 'bg-[#426DF5] text-white'
                          : isDark
                          ? 'bg-white/[0.08] text-white/75 hover:bg-white/[0.14]'
                          : 'bg-black/[0.06] text-black/70 hover:bg-black/[0.1]'
                      }`}
                    >
                      #study
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom app utilities */}
              <div className={`p-3 border-t space-y-1 text-[12px] w-[204px] ${hairline}`}>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('live-graph-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`w-full flex items-center gap-2 px-2 py-1 rounded-md cursor-pointer ${mutedTxt} ${cardHover}`}
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Knowledge Graph</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowTemplatesPopover((v) => !v)}
                  className={`w-full flex items-center gap-2 px-2 py-1 rounded-md cursor-pointer ${mutedTxt} ${cardHover}`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Templates</span>
                </button>
                <div className={`w-full flex items-center justify-between px-2 py-1 rounded-md ${mutedTxt}`}>
                  <span className="flex items-center gap-2">
                    <Keyboard className="w-3.5 h-3.5" />
                    <span>Shortcuts</span>
                  </span>
                  <span className="text-[10.5px] opacity-60">?</span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleMode(isDark ? 'light' : 'dark')}
                  className={`w-full flex items-center gap-2 px-2 py-1 rounded-md cursor-pointer ${mutedTxt} ${cardHover}`}
                >
                  {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
                </button>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Column 2: Note List (collapsible with sidebar on desktop) */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 212, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`hidden lg:flex flex-col border-r overflow-hidden shrink-0 ${listBg}`}
            >
              <div className={`p-3 border-b flex items-center justify-between w-[212px] ${hairline}`}>
                <div className="leading-tight">
                  <div className="text-[13px] font-semibold">
                    {filter === 'all' ? 'All Notes' : filter === 'favorites' ? 'Favorites' : 'Trash'}
                  </div>
                  <div className={`text-[11px] ${mutedTxt}`}>
                    {liveNotes.length} {liveNotes.length === 1 ? 'note' : 'notes'}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSortAsc((s) => !s)}
                    title={sortAsc ? 'Sort recent' : 'Sort A–Z'}
                    className={`w-6 h-6 rounded inline-flex items-center justify-center cursor-pointer ${mutedTxt} ${cardHover}`}
                  >
                    <BarChart3 className="w-3.5 h-3.5 rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => createNote()}
                    aria-label="Create note"
                    className={`w-6 h-6 rounded inline-flex items-center justify-center cursor-pointer ${mutedTxt} ${cardHover}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-2.5 space-y-2 overflow-y-auto no-scrollbar w-[212px]">
                {activeNote && (
                  <div
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] max-w-full ${
                      isDark ? 'bg-white/[0.07] text-white/80' : 'bg-[#F0F0F2] text-[#222]'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: activeNote.accent }}
                    />
                    <span className="truncate font-medium">{activeNote.title}</span>
                    <span className={`shrink-0 ${mutedTxt}`}>{activeNote.updatedAt}</span>
                  </div>
                )}

                {liveNotes.length === 0 ? (
                  <div className={`px-2 py-8 text-center text-[12px] ${mutedTxt}`}>
                    No matching notes.
                  </div>
                ) : (
                  liveNotes.map((n) => {
                    const active = n.id === activeId;
                    const excerpt = n.body.replace(/[#>\-[\]]/g, '').trim().slice(0, 54);
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setActiveId(n.id);
                          setIsEditingRich(false);
                        }}
                        className={`w-full text-left rounded-xl p-2.5 border transition-colors cursor-pointer ${
                          active
                            ? isDark
                              ? 'bg-[#252529] border-white/[0.12]'
                              : 'bg-[#E8E8EA] border-black/[0.09]'
                            : `border-transparent ${cardHover}`
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[12.5px] font-semibold truncate">{n.title}</span>
                          {n.favorite && (
                            <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B] shrink-0" />
                          )}
                        </div>
                        <div className={`text-[11px] line-clamp-1 mt-0.5 ${mutedTxt}`}>{excerpt}</div>
                        <div className={`text-[10px] text-right mt-1.5 ${mutedTxt}`}>{n.updatedAt}</div>
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Column 3: Main Writing Pane */}
        <div className="relative flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Signature note top accent bar */}
          <div
            className="h-[4px] w-full shrink-0 transition-colors duration-300"
            style={{ backgroundColor: activeNote?.accent ?? '#F97316' }}
          />

          {/* Compact Mobile Note Switcher Strip */}
          <div className={`flex lg:hidden items-center gap-1.5 px-3 py-2 border-b overflow-x-auto no-scrollbar ${hairline}`}>
            {notes.filter((n) => !n.trashed).map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  setActiveId(n.id);
                  setIsEditingRich(false);
                }}
                className={`px-2.5 py-1 rounded-full text-[11.5px] whitespace-nowrap shrink-0 cursor-pointer ${
                  n.id === activeId
                    ? 'bg-[#426DF5] text-white font-medium'
                    : isDark
                    ? 'bg-white/[0.07] text-white/75'
                    : 'bg-black/[0.05] text-black/75'
                }`}
              >
                {n.title}
              </button>
            ))}
            <button
              type="button"
              onClick={() => createNote()}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] whitespace-nowrap shrink-0 cursor-pointer ${
                isDark ? 'bg-white/[0.08] text-white' : 'bg-black/[0.06] text-black'
              }`}
            >
              <Plus className="w-3 h-3" /> New
            </button>
          </div>

          {/* Note Header Bar */}
          <div className={`px-4 sm:px-5 py-2.5 border-b flex items-center justify-between gap-3 ${hairline}`}>
            <input
              type="text"
              value={activeNote?.title ?? ''}
              onChange={(e) => {
                const nextTitle = e.target.value;
                setNotes((prev) =>
                  prev.map((n) =>
                    n.id === activeNote?.id ? { ...n, title: nextTitle, updatedAt: 'Just now' } : n
                  )
                );
              }}
              aria-label="Note title"
              className="flex-1 min-w-0 bg-transparent text-[14.5px] font-semibold tracking-tight outline-none"
            />
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Rich / Raw toggle pill matching real screenshot */}
              <div
                className={`inline-flex items-center p-0.5 rounded-full border ${
                  isDark ? 'bg-white/[0.06] border-white/[0.1]' : 'bg-black/[0.04] border-black/[0.08]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setEditorMode('rich')}
                  aria-label="Rich text view"
                  className={`w-7 h-6 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                    editorMode === 'rich'
                      ? isDark
                        ? 'bg-white/15 text-white'
                        : 'bg-white text-black shadow-xs'
                      : mutedTxt
                  }`}
                >
                  <Pencil className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditorMode('raw');
                    setIsEditingRich(false);
                  }}
                  aria-label="Plain text markdown view"
                  className={`w-7 h-6 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
                    editorMode === 'raw'
                      ? isDark
                        ? 'bg-white/15 text-white'
                        : 'bg-white text-black shadow-xs'
                      : mutedTxt
                  }`}
                >
                  <Code2 className="w-3 h-3" />
                </button>
              </div>
              <button
                type="button"
                onClick={toggleFavorite}
                aria-label="Toggle favorite"
                className={`w-7 h-7 rounded-lg inline-flex items-center justify-center cursor-pointer ${cardHover}`}
              >
                <Star
                  className={`w-3.5 h-3.5 ${
                    activeNote?.favorite ? 'text-[#F59E0B] fill-[#F59E0B]' : mutedTxt
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={toggleTrash}
                aria-label={activeNote?.trashed ? 'Restore note' : 'Move note to trash'}
                className={`w-7 h-7 rounded-lg inline-flex items-center justify-center cursor-pointer ${mutedTxt} ${cardHover}`}
              >
                {activeNote?.trashed ? (
                  <RotateCcw className="w-3.5 h-3.5" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Tag Row */}
          <div className={`px-4 sm:px-5 py-1.5 border-b flex flex-wrap items-center gap-1.5 text-[11.5px] ${hairline}`}>
            {activeNote?.tags.length === 0 && !addingTag && (
              <span className={mutedTxt}>No tags yet</span>
            )}
            {activeNote?.tags.map((tag) => (
              <span
                key={tag}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] ${
                  isDark ? 'bg-white/[0.09] text-white/85' : 'bg-black/[0.06] text-black/80'
                }`}
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="hover:text-red-500 cursor-pointer"
                  aria-label={`Remove tag ${tag}`}
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </span>
            ))}
            {addingTag ? (
              <input
                type="text"
                autoFocus
                value={tagDraft}
                onChange={(e) => setTagDraft(e.target.value)}
                onBlur={addTag}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addTag();
                  if (e.key === 'Escape') setAddingTag(false);
                }}
                placeholder="tag name..."
                className="px-2 py-0.5 w-24 rounded-full border border-[#426DF5]/50 bg-transparent outline-none text-[11px]"
              />
            ) : (
              <button
                type="button"
                onClick={() => setAddingTag(true)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border cursor-pointer transition-colors ${
                  isDark
                    ? 'border-white/[0.12] text-white/75 hover:bg-white/[0.08]'
                    : 'border-black/[0.1] text-black/65 hover:bg-black/[0.04]'
                }`}
              >
                <Tag className="w-2.5 h-2.5" />
                <span>Tags</span>
              </button>
            )}
          </div>

          {/* Editor Scroll Canvas */}
          <div className="relative flex-1 overflow-y-auto px-5 sm:px-7 pt-5 pb-16 no-scrollbar">
            {editorMode === 'raw' || isEditingRich ? (
              <div className="h-full flex flex-col gap-2">
                {editorMode === 'rich' && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setIsEditingRich(false)}
                      className="text-[11px] font-medium text-[#426DF5] hover:underline cursor-pointer"
                    >
                      Done editing
                    </button>
                  </div>
                )}
                <textarea
                  value={bodyText}
                  autoFocus={isEditingRich}
                  onChange={(e) => updateBody(e.target.value)}
                  aria-label="Edit note content"
                  className={`w-full flex-1 min-h-[220px] bg-transparent outline-none resize-none leading-[1.68] ${
                    editorMode === 'raw' ? 'font-mono text-[12.5px]' : 'text-[13.5px]'
                  } ${isDark ? 'text-[#E4E4E8]' : 'text-[#222224]'}`}
                />
              </div>
            ) : (
              <RichNoteBody
                body={bodyText}
                isDark={isDark}
                onClickEdit={() => setIsEditingRich(true)}
              />
            )}

            {/* Quick Template Popover inside the demo window */}
            <AnimatePresence>
              {showTemplatesPopover && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className={`absolute inset-x-4 top-4 z-20 rounded-2xl border p-4 shadow-xl ${
                    isDark
                      ? 'bg-[#18181C] border-white/[0.12]'
                      : 'bg-white border-black/[0.1]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[13px] font-semibold">Pick a template</span>
                    <button
                      type="button"
                      onClick={() => setShowTemplatesPopover(false)}
                      className={`p-1 rounded-md cursor-pointer ${cardHover}`}
                      aria-label="Close templates"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() =>
                          createNote(
                            tpl.sampleHeading,
                            tpl.sampleLines.map((l) => `- ${l}`).join('\n'),
                            tpl.accent
                          )
                        }
                        className={`text-left rounded-xl border border-l-[3px] p-2.5 text-[12px] font-medium transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.07]'
                            : 'bg-white border-black/[0.08] hover:bg-black/[0.02]'
                        }`}
                        style={{ borderLeftColor: tpl.accent }}
                      >
                        {tpl.name}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Floating Bottom Pill Toolbar mirroring real Odo Notes screenshot */}
          <div className="pointer-events-none absolute bottom-10 inset-x-0 flex justify-center px-3 z-10">
            <div
              className={`pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 px-2 py-1.5 rounded-full border shadow-[0_8px_28px_rgba(0,0,0,0.16)] backdrop-blur-md ${
                isDark
                  ? 'bg-[#19191D]/92 border-white/[0.12] text-white/80'
                  : 'bg-white/95 border-black/[0.1] text-[#222]'
              }`}
            >
              <button
                type="button"
                onClick={() => appendSnippet('## New heading')}
                title="Add heading"
                className={`px-1.5 py-1 rounded-md text-[11.5px] font-semibold cursor-pointer ${cardHover}`}
              >
                Aa
              </button>
              <button
                type="button"
                onClick={() => appendSnippet('Key takeaway')}
                title="Add note line"
                className={`p-1 rounded-md cursor-pointer hidden sm:inline-flex ${cardHover}`}
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => appendSnippet('> Quiet thought...')}
                title="Add quote"
                className={`p-1 rounded-md cursor-pointer ${cardHover}`}
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setEditorMode((m) => (m === 'raw' ? 'rich' : 'raw'))}
                title="Switch rich / plain text"
                className={`p-1 rounded-md cursor-pointer hidden sm:inline-flex ${cardHover}`}
              >
                <Underline className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => appendSnippet('- [x] Done item')}
                title="Add completed item"
                className={`p-1 rounded-md cursor-pointer hidden sm:inline-flex ${cardHover}`}
              >
                <Strikethrough className="w-3.5 h-3.5" />
              </button>
              <span className={`mx-1 h-4 w-px ${isDark ? 'bg-white/12' : 'bg-black/10'}`} />
              <button
                type="button"
                onClick={() => appendSnippet('- Bullet point')}
                title="Add bullet"
                className={`p-1 rounded-md cursor-pointer ${cardHover}`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => appendSnippet('- [ ] Task to do')}
                title="Add checklist"
                className={`p-1 rounded-md cursor-pointer ${cardHover}`}
              >
                <CheckSquare className="w-3.5 h-3.5" />
              </button>
              <span className={`mx-1 h-4 w-px ${isDark ? 'bg-white/12' : 'bg-black/10'}`} />
              <button
                type="button"
                onClick={handleUndo}
                title="Undo"
                className={`p-1 rounded-md cursor-pointer ${cardHover}`}
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                title="Redo"
                className={`p-1 rounded-md cursor-pointer ${cardHover}`}
              >
                <Redo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSidebarOpen((o) => !o);
                  flash(sidebarOpen ? 'Focus view enabled' : 'Sidebar restored');
                }}
                title={sidebarOpen ? 'Collapse sidebar' : 'Show sidebar'}
                className="ml-1 w-7 h-7 rounded-lg bg-[#426DF5] hover:bg-[#345EE6] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronsRight
                  className={`w-4 h-4 transition-transform duration-200 ${
                    sidebarOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Toast feedback */}
          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.18 }}
                className="absolute top-24 right-4 z-30 px-3 py-1.5 rounded-full bg-[#0B0F1A] text-white text-[11px] font-medium shadow-md"
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom live status bar mirroring real screenshot */}
          <div
            className={`h-8 px-4 border-t flex items-center justify-between text-[11px] tabular-nums shrink-0 ${hairline} ${mutedTxt}`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <span>{words} words</span>
              <span>·</span>
              <span>{chars} chars</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{linesCount} lines</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{readMins} min read</span>
            </div>
            <span className="text-[10.5px] opacity-75">
              {isEditingRich || editorMode === 'raw' ? 'Editing live' : 'Click text to edit'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
