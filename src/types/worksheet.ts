import type { PaperSize, ThemeId } from './print';

export interface WorksheetFormState extends Record<string, unknown> {
  // 1. Header & Class Info
  title: string;
  subtitle: string;
  showClassBar: boolean;
  courseLabel: string;
  teacherName: string;
  photoPrompt: string;
  showDoodles: boolean;

  // 2. Section Headings & Fields
  aboutHeading: string;
  aboutField1: string;
  aboutField2: string;
  aboutField3: string;

  reachHeading: string;
  reachOption1: string;
  reachOption2: string;
  reachOption3: string;
  reachOption4: string;

  landHeading: string;
  landLeft1: string;
  landRight1: string;
  landLeft2: string;
  landRight2: string;
  landLeft3: string;
  landRight3: string;

  // 3. Reflection Prompts
  bestWorkPrompt: string;
  stuckPrompt: string;
  helpMePrompt: string;
  curiousPrompt: string;

  // 4. Weekly Schedule Outside School
  weekHeading: string;
  weekRow1: string;
  weekRow2: string;
  weekRow3: string;
  weekRow4: string;

  // Sheet Settings
  paperSize: PaperSize;
  themeId: ThemeId;
}

export const TOOL_TITLE = 'All About Me High School Worksheet Maker';
export const TOOL_SUBTITLE =
  'Customize prompts, class info, weekly rows, doodles & themes';
export const TOOL_SLUG = 'all-about-me-high-school-worksheet-maker';

export const DEFAULT_WORKSHEET_STATE: WorksheetFormState = {
  title: 'ALL ABOUT ME',
  subtitle: 'HIGH SCHOOL',
  showClassBar: false,
  courseLabel: '',
  teacherName: '',
  photoPrompt: 'Photo or emoji-style avatar',
  showDoodles: true,

  aboutHeading: 'About Me',
  aboutField1: 'Name',
  aboutField2: 'Goes by',
  aboutField3: 'Grade',

  reachHeading: 'Reach me by',
  reachOption1: 'Email',
  reachOption2: 'Text or app',
  reachOption3: 'In person',
  reachOption4: 'Through a parent',

  landHeading: 'Where I land',
  landLeft1: 'Morning person',
  landRight1: 'Night owl',
  landLeft2: 'Work alone',
  landRight2: 'Work in a group',
  landLeft3: 'Quiet in class',
  landRight3: 'Love to talk',

  bestWorkPrompt: 'I do my best work when...',
  stuckPrompt: 'I get stuck or frustrated when...',
  helpMePrompt: 'The best way to help me is...',
  curiousPrompt: "A question I'm curious about right now",

  weekHeading: 'My week outside school',
  weekRow1: 'Job',
  weekRow2: 'Sport or club',
  weekRow3: 'Family duties',
  weekRow4: 'Long commute',

  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS: ReadonlySet<ThemeId> = new Set<ThemeId>([
  'ink-saver',
  'warm-notebook',
  'sage-study',
  'classic-varsity',
]);

function readString(raw: unknown, fallback: string, maxLength: number): string {
  return typeof raw === 'string' ? raw.slice(0, maxLength) : fallback;
}

function readBoolean(raw: unknown, fallback: boolean): boolean {
  return typeof raw === 'boolean' ? raw : fallback;
}

export function sanitizeWorksheetState(
  raw: Record<string, unknown>,
  defaults: WorksheetFormState
): WorksheetFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    title: readString(raw.title, defaults.title, 36),
    subtitle: readString(raw.subtitle, defaults.subtitle, 44),
    showClassBar: readBoolean(raw.showClassBar, defaults.showClassBar),
    courseLabel: readString(raw.courseLabel, defaults.courseLabel, 40),
    teacherName: readString(raw.teacherName, defaults.teacherName, 36),
    photoPrompt: readString(raw.photoPrompt, defaults.photoPrompt, 42),
    showDoodles: readBoolean(raw.showDoodles, defaults.showDoodles),

    aboutHeading: readString(raw.aboutHeading, defaults.aboutHeading, 24),
    aboutField1: readString(raw.aboutField1, defaults.aboutField1, 20),
    aboutField2: readString(raw.aboutField2, defaults.aboutField2, 20),
    aboutField3: readString(raw.aboutField3, defaults.aboutField3, 20),

    reachHeading: readString(raw.reachHeading, defaults.reachHeading, 24),
    reachOption1: readString(raw.reachOption1, defaults.reachOption1, 22),
    reachOption2: readString(raw.reachOption2, defaults.reachOption2, 22),
    reachOption3: readString(raw.reachOption3, defaults.reachOption3, 22),
    reachOption4: readString(raw.reachOption4, defaults.reachOption4, 22),

    landHeading: readString(raw.landHeading, defaults.landHeading, 24),
    landLeft1: readString(raw.landLeft1, defaults.landLeft1, 18),
    landRight1: readString(raw.landRight1, defaults.landRight1, 18),
    landLeft2: readString(raw.landLeft2, defaults.landLeft2, 18),
    landRight2: readString(raw.landRight2, defaults.landRight2, 18),
    landLeft3: readString(raw.landLeft3, defaults.landLeft3, 18),
    landRight3: readString(raw.landRight3, defaults.landRight3, 18),

    bestWorkPrompt: readString(raw.bestWorkPrompt, defaults.bestWorkPrompt, 36),
    stuckPrompt: readString(raw.stuckPrompt, defaults.stuckPrompt, 36),
    helpMePrompt: readString(raw.helpMePrompt, defaults.helpMePrompt, 46),
    curiousPrompt: readString(raw.curiousPrompt, defaults.curiousPrompt, 50),

    weekHeading: readString(raw.weekHeading, defaults.weekHeading, 34),
    weekRow1: readString(raw.weekRow1, defaults.weekRow1, 20),
    weekRow2: readString(raw.weekRow2, defaults.weekRow2, 20),
    weekRow3: readString(raw.weekRow3, defaults.weekRow3, 20),
    weekRow4: readString(raw.weekRow4, defaults.weekRow4, 20),

    paperSize,
    themeId,
  };
}
