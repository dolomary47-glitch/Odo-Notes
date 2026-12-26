export interface AccentColor {
  name: string;
  hex: string;
  tint: string;
}

export const ACCENT_COLORS: AccentColor[] = [
  { name: 'Red', hex: '#EF4444', tint: 'rgba(239, 68, 68, 0.14)' },
  { name: 'Orange', hex: '#F97316', tint: 'rgba(249, 115, 22, 0.14)' },
  { name: 'Amber', hex: '#F59E0B', tint: 'rgba(245, 158, 11, 0.14)' },
  { name: 'Green', hex: '#22C55E', tint: 'rgba(34, 197, 94, 0.14)' },
  { name: 'Cyan', hex: '#06B6D4', tint: 'rgba(6, 182, 212, 0.14)' },
  { name: 'Blue', hex: '#3B82F6', tint: 'rgba(59, 130, 246, 0.14)' },
  { name: 'Violet', hex: '#8B5CF6', tint: 'rgba(139, 92, 246, 0.14)' },
  { name: 'Pink', hex: '#EC4899', tint: 'rgba(236, 72, 153, 0.14)' },
];

export interface OdoTemplate {
  id: string;
  name: string;
  description: string;
  accent: string;
  sampleHeading: string;
  sampleLines: string[];
}

export const TEMPLATES: OdoTemplate[] = [
  {
    id: 'quick-note',
    name: 'Quick Note',
    description: 'Capture thoughts quickly before they slip away',
    accent: '#3B82F6',
    sampleHeading: 'Quick thought',
    sampleLines: ['Something worth revisiting later.', 'Connects to Reading Notes.'],
  },
  {
    id: 'meeting-notes',
    name: 'Meeting Notes',
    description: 'Record discussions, decisions, and action items',
    accent: '#8B5CF6',
    sampleHeading: 'Team check-in',
    sampleLines: ['Key decisions made today', 'Follow-ups and owners'],
  },
  {
    id: 'daily-journal',
    name: 'Daily Journal',
    description: 'Personal reflections, day by day',
    accent: '#F59E0B',
    sampleHeading: 'Monday morning',
    sampleLines: ['What matters most today?', 'One small win from yesterday.'],
  },
  {
    id: 'project-brief',
    name: 'Project Brief',
    description: 'Organize project information in one place',
    accent: '#06B6D4',
    sampleHeading: 'Spring plan',
    sampleLines: ['Goals, open questions, and links.', 'Everything kept together.'],
  },
  {
    id: 'reading-notes',
    name: 'Reading Notes',
    description: 'Keep summaries and useful ideas from reading',
    accent: '#EF4444',
    sampleHeading: 'Notes from a book',
    sampleLines: ['Favorite quote from chapter 3', 'My thoughts in plain words'],
  },
  {
    id: 'idea-capture',
    name: 'Idea Capture',
    description: 'Develop new ideas from spark to shape',
    accent: '#22C55E',
    sampleHeading: 'New idea',
    sampleLines: ['What sparked this?', 'One small step to try next.'],
  },
];

export interface Principle {
  number: string;
  title: string;
  body: string;
}

export const PRINCIPLES: Principle[] = [
  {
    number: '01',
    title: 'Start with a note',
    body: "Write down an idea, capture a thought, or create a note for something you're working on. No accounts or setup steps — just a welcome note and a place to type.",
  },
  {
    number: '02',
    title: 'Find your structure',
    body: 'Use folders for broad areas of your life and tags to connect notes across different topics. Structure grows naturally as you write.',
  },
  {
    number: '03',
    title: 'Keep useful things close',
    body: 'Star the notes you come back to often, and use fast search to find everything else in a second.',
  },
  {
    number: '04',
    title: 'See the connections',
    body: 'Explore the Knowledge Graph to see how your ideas relate to each other as your notebook grows.',
  },
  {
    number: '05',
    title: 'Make it yours',
    body: 'Start with a template, pick your favorite color accents, and switch between light and dark mode anytime.',
  },
];

export const KNOWN_LIMITATIONS = [
  'Folders are currently a simple flat list (nested folders are planned for a future update).',
  'Your notes stay only on your computer — there is no cloud sync between devices yet.',
  'Odo Notes is a desktop app for Mac, Windows, and Linux; there is no phone app right now.',
  'Search matches exact words and phrases rather than approximate spelling.',
  'Voice-to-text accuracy depends on the speech service you connect.',
];

export const LISTENING_FOR = [
  'How comfortable and natural writing feels day to day',
  'Whether the Knowledge Graph helps you spot useful ideas',
  'Anything that feels confusing, crowded, or hard to find',
  'Small features you wish were already there',
];

export const FEATURE_CATEGORIES = [
  { id: 'writing', label: 'Writing' },
  { id: 'connections', label: 'Connections' },
  { id: 'stats', label: 'Stats' },
  { id: 'organizing', label: 'Organizing' },
  { id: 'history', label: 'History' },
  { id: 'voice', label: 'Voice & media' },
  { id: 'focus', label: 'Focus' },
  { id: 'templates', label: 'Templates' },
] as const;

export interface FaqItem {
  id: string;
  group: FaqGroup;
  question: string;
  answer: string;
}

export type FaqGroup = 'Basics' | 'Writing' | 'Safety & privacy' | 'Beta';

export const FAQ_GROUPS: FaqGroup[] = ['Basics', 'Writing', 'Safety & privacy', 'Beta'];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'account',
    group: 'Basics',
    question: 'Do I need to create an account?',
    answer: 'No. Download Odo Notes, open it, and start writing right away. No sign-ups or passwords needed.',
  },
  {
    id: 'where-saved',
    group: 'Basics',
    question: 'Where are my notes saved?',
    answer:
      'Everything is stored privately on your own computer. There is no cloud sync during the beta, so your writing stays right where you made it.',
  },
  {
    id: 'start-fast',
    group: 'Basics',
    question: 'How do I get started quickly?',
    answer:
      'Pick one of the six ready-made templates, start a blank note, or type directly inside the welcome note.',
  },
  {
    id: 'devices',
    group: 'Basics',
    question: 'Which computers does it work on?',
    answer: 'Odo Notes is a desktop app built for Mac, Windows, and Linux. There is no mobile app yet.',
  },
  {
    id: 'formatting',
    group: 'Writing',
    question: 'Can I format my notes or use plain text?',
    answer:
      'Both. Write comfortably with headings, lists, checklists, tables, and highlights — or switch to plain Markdown text whenever you prefer.',
  },
  {
    id: 'bring-notes',
    group: 'Writing',
    question: 'Can I bring in notes I already have?',
    answer: 'Yes. You can import plain text and Markdown files straight into Odo Notes, and export any note back out as a standard file or print-ready PDF.',
  },
  {
    id: 'autosave',
    group: 'Writing',
    question: 'Do I have to remember to save?',
    answer: 'No. Odo saves automatically a moment after you pause typing, and keeps live word count and reading time updated quietly at the bottom.',
  },
  {
    id: 'linking',
    group: 'Writing',
    question: 'How do I connect two notes together?',
    answer:
      'Type [[ inside any note to see matching titles and link to another thought. Every connected note shows which other notes mention it, and all your links appear in the Knowledge Graph.',
  },
  {
    id: 'ghost-note',
    group: 'Writing',
    question: 'What if I link to a note I haven’t written yet?',
    answer:
      'Odo shows it as a dashed circle in your Knowledge Graph. Whenever you are ready, click it to create that note in one step.',
  },
  {
    id: 'voice-files',
    group: 'Writing',
    question: 'Can I add images or voice memos?',
    answer:
      'Yes. Drop in photos or audio clips (up to 25 MB each). Audio plays right inside the note with a clean waveform, speed controls, and a loop button. You can also dictate straight into a note using the mic button.',
  },
  {
    id: 'deleted',
    group: 'Safety & privacy',
    question: 'What happens if I delete a note by mistake?',
    answer:
      'Deleted notes go to the Trash first, where you can easily restore them. Emptying the trash always asks you to confirm first.',
  },
  {
    id: 'versions',
    group: 'Safety & privacy',
    question: 'Can I go back to an earlier draft?',
    answer:
      'Yes. Odo saves automatic snapshots as you edit (plus manual snapshots anytime you click Save version), keeping up to 50 versions per note. Restoring saves your current draft first, so you can always change your mind.',
  },
  {
    id: 'backups',
    group: 'Safety & privacy',
    question: 'Does version history replace regular backups?',
    answer:
      'It is a great safety net for everyday editing, though exporting important notes to a backup folder or drive is always a smart habit.',
  },
  {
    id: 'free-beta',
    group: 'Beta',
    question: 'Is Odo Notes free?',
    answer:
      'Yes, the beta is completely free to use. We will decide on future pricing only after hearing from early testers — there is no payment today.',
  },
  {
    id: 'feedback',
    group: 'Beta',
    question: 'How can I share feedback or report a problem?',
    answer:
      'Use the simple feedback form on the Beta page. Sharing what happened — and what you expected to happen — helps us fix things quickly.',
  },
  {
    id: 'updates',
    group: 'Beta',
    question: 'Will my notes stay safe when Odo updates?',
    answer:
      'Yes. Your saved notes live separately on your computer and are not wiped when you update the app.',
  },
];
