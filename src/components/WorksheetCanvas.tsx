import type { HostTier, PaperConfig, ThemeId, ThemeOption } from '../types/print';
import type { WorksheetFormState } from '../types/worksheet';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white classroom doodle linework',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#18181B]', 'bg-[#E4E4E7]'],
  },
  {
    id: 'warm-notebook',
    name: 'Warm Notebook',
    description: 'Cream journal paper with terracotta kraft accents',
    isPro: true,
    swatchClasses: ['bg-[#FDF9F0]', 'bg-[#B86B43]', 'bg-[#F3E4D2]'],
  },
  {
    id: 'sage-study',
    name: 'Sage Study',
    description: 'Calm botanical sage paper with pine green linework',
    isPro: true,
    swatchClasses: ['bg-[#F6FAF7]', 'bg-[#355C4C]', 'bg-[#DCECE3]'],
  },
  {
    id: 'classic-varsity',
    name: 'Classic Varsity',
    description: 'Collegiate navy serif headers with heritage gold accents',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#B5893D]'],
  },
];

interface ThemeVectorPalette {
  pageFill: string;
  cardFill: string;
  cardStroke: string;
  cardStrokeWidth: number;
  tabFill: string;
  tabStroke: string;
  tabText: string;
  titleFill: string;
  subtitleFill: string;
  bodyText: string;
  mutedText: string;
  lineStroke: string;
  checkboxFill: string;
  checkboxStroke: string;
  tableHeaderFill: string;
  tableHeaderText: string;
  tableGridStroke: string;
  doodleStroke: string;
  doodleAccentFill: string;
  tapeFill: string;
  classBarFill: string;
  classBarStroke: string;
  headingFont: string;
  bodyFont: string;
  titleFont: string;
}

const THEME_PALETTES: Record<ThemeId, ThemeVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardStroke: '#18181B',
    cardStrokeWidth: 1.15,
    tabFill: '#FFFFFF',
    tabStroke: '#18181B',
    tabText: '#18181B',
    titleFill: '#111111',
    subtitleFill: '#27272A',
    bodyText: '#18181B',
    mutedText: '#52525B',
    lineStroke: '#71717A',
    checkboxFill: '#FFFFFF',
    checkboxStroke: '#18181B',
    tableHeaderFill: '#F4F4F5',
    tableHeaderText: '#18181B',
    tableGridStroke: '#71717A',
    doodleStroke: '#18181B',
    doodleAccentFill: '#FFFFFF',
    tapeFill: '#F4F4F5',
    classBarFill: '#FAFAFA',
    classBarStroke: '#D4D4D8',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    titleFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-notebook': {
    pageFill: '#FDF9F0',
    cardFill: '#FFFDF8',
    cardStroke: '#B86B43',
    cardStrokeWidth: 1.2,
    tabFill: '#F3E4D2',
    tabStroke: '#B86B43',
    tabText: '#3A2318',
    titleFill: '#3A2318',
    subtitleFill: '#8C5234',
    bodyText: '#3A2318',
    mutedText: '#7D5E4C',
    lineStroke: '#CEB09B',
    checkboxFill: '#FFFDF8',
    checkboxStroke: '#9E5632',
    tableHeaderFill: '#F3E4D2',
    tableHeaderText: '#3A2318',
    tableGridStroke: '#C8A58C',
    doodleStroke: '#9E5632',
    doodleAccentFill: '#F8ECDC',
    tapeFill: '#EAD3B8',
    classBarFill: '#F7ECDD',
    classBarStroke: '#DFC5A9',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    titleFont: '"Helvetica", Arial, sans-serif',
  },
  'sage-study': {
    pageFill: '#F6FAF7',
    cardFill: '#FFFFFF',
    cardStroke: '#355C4C',
    cardStrokeWidth: 1.15,
    tabFill: '#DCECE3',
    tabStroke: '#355C4C',
    tabText: '#1D352B',
    titleFill: '#1D352B',
    subtitleFill: '#45715E',
    bodyText: '#1F3029',
    mutedText: '#557366',
    lineStroke: '#A7C2B5',
    checkboxFill: '#FFFFFF',
    checkboxStroke: '#355C4C',
    tableHeaderFill: '#E3F0E9',
    tableHeaderText: '#1D352B',
    tableGridStroke: '#8FB0A0',
    doodleStroke: '#355C4C',
    doodleAccentFill: '#E6F2EB',
    tapeFill: '#CFE4D9',
    classBarFill: '#EAF3EE',
    classBarStroke: '#C1D9CC',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    titleFont: '"Helvetica", Arial, sans-serif',
  },
  'classic-varsity': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    cardStroke: '#1B365D',
    cardStrokeWidth: 1.25,
    tabFill: '#1B365D',
    tabStroke: '#1B365D',
    tabText: '#FFFFFF',
    titleFill: '#1B365D',
    subtitleFill: '#9B7228',
    bodyText: '#1B2A41',
    mutedText: '#536783',
    lineStroke: '#B0C0D4',
    checkboxFill: '#FFFFFF',
    checkboxStroke: '#1B365D',
    tableHeaderFill: '#EDF2F8',
    tableHeaderText: '#1B365D',
    tableGridStroke: '#8EA3BE',
    doodleStroke: '#B5893D',
    doodleAccentFill: '#FDF8EC',
    tapeFill: '#EDF2F8',
    classBarFill: '#F4F7FB',
    classBarStroke: '#CBD7E6',
    headingFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    titleFont: '"Times", Georgia, serif',
  },
};

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function estimateTextWidth(text: string, fontSize: number, bold = false): number {
  let units = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if ('iIljtf1|.,:;\'"! '.includes(ch)) {
      units += 0.34;
    } else if ('mwMW@%#'.includes(ch)) {
      units += 0.86;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.67;
    } else {
      units += 0.56;
    }
  }
  return units * fontSize * (bold ? 1.07 : 1.0);
}

function wrapIntoLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return [];
  }
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else {
      if (current) {
        lines.push(current);
        if (lines.length >= maxLines) {
          return lines;
        }
      }
      current = word.slice(0, maxCharsPerLine);
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function buildStarPath(cx: number, cy: number, outerR: number, innerR: number, rotDeg = -18): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = ((rotDeg + i * 36) * Math.PI) / 180;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${pts.join(' ')} Z`;
}

export interface WorksheetCanvasProps {
  data: WorksheetFormState;
  paper: PaperConfig;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function WorksheetCanvas({
  data,
  paper,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: WorksheetCanvasProps) {
  const palette = THEME_PALETTES[data.themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === data.themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Header typography
  const displayTitle = clampText(data.title || 'ALL ABOUT ME', 34);
  const displaySubtitle = clampText(data.subtitle || 'HIGH SCHOOL', 42);
  const titleFontSize = displayTitle.length > 22 ? 23 : displayTitle.length > 16 ? 27 : 31;
  const titleBaselineY = innerY + 24;
  const subtitleBaselineY = innerY + 41;

  // Optional Class / Period strip
  const classBarY = innerY + 48;
  const classBarH = 19;
  const cardsTopY = data.showClassBar ? classBarY + classBarH + 26 : innerY + 56;
  const contentBottomY = innerY + innerH - 13;
  const footerY = innerY + innerH - 2;

  // Dynamic vertical distribution for both US Letter (792pt) and A4 (841.89pt)
  const availH = contentBottomY - cardsTopY;
  const gapCount = 5;
  const rowGap = Math.max(14.5, Math.min(20, availH * 0.026));
  const totalCardH = availH - rowGap * gapCount;

  // Reference-matched proportional weights across the 6 horizontal bands
  const weights = [0.174, 0.194, 0.172, 0.128, 0.218, 0.114];
  const [row1H, row2H, row3H, row4H, row5H, row6H] = weights.map((w) => totalCardH * w);

  const row1Y = cardsTopY;
  const row2Y = row1Y + row1H + rowGap;
  const row3Y = row2Y + row2H + rowGap;
  const row4Y = row3Y + row3H + rowGap;
  const row5Y = row4Y + row4H + rowGap;
  const row6Y = row5Y + row5H + rowGap;

  // Horizontal splits
  const colGap = 14;
  const row1LeftW = innerW * 0.625;
  const polaroidAreaX = innerX + row1LeftW + 18;
  const polaroidAreaW = innerW - row1LeftW - 18;
  const polaroidW = Math.min(134, polaroidAreaW - 8);
  const polaroidH = Math.min(data.showClassBar ? row1H + 4 : row1H + 12, polaroidW * 0.96);
  const polaroidX = polaroidAreaX + (polaroidAreaW - polaroidW) / 2;
  const polaroidY = data.showClassBar
    ? row1Y + (row1H - polaroidH) / 2
    : row1Y - 6 + (row1H + 8 - polaroidH) / 2;
  const polaroidCx = polaroidX + polaroidW / 2;
  const polaroidCy = polaroidY + polaroidH / 2;

  const row2LeftW = (innerW - colGap) * 0.505;
  const row2RightW = innerW - colGap - row2LeftW;
  const row2RightX = innerX + row2LeftW + colGap;

  const halfColW = (innerW - colGap) / 2;
  const row3RightX = innerX + halfColW + colGap;

  const cardRx = 8;
  const tabH = 20;
  const tabFontSize = 10.5;
  const bodyFontSize = 9.8;

  // Reusable overlapping rounded section title tab
  const renderSectionTab = (
    x: number,
    cardTopY: number,
    rawLabel: string,
    maxWidth: number,
    tiltDeg = 0
  ) => {
    const label = clampText(rawLabel, 48);
    const estW = estimateTextWidth(label, tabFontSize, true);
    const tabW = Math.min(maxWidth, Math.max(66, estW + 22));
    const tabY = cardTopY - tabH / 2;
    const textBaselineY = tabY + tabH / 2 + tabFontSize * 0.34;
    const tabCx = x + tabW / 2;
    const tabCy = tabY + tabH / 2;

    return (
      <g transform={tiltDeg !== 0 ? `rotate(${tiltDeg} ${tabCx.toFixed(1)} ${tabCy.toFixed(1)})` : undefined}>
        <rect
          x={x}
          y={tabY}
          width={tabW}
          height={tabH}
          rx={5.5}
          fill={palette.tabFill}
          stroke={palette.tabStroke}
          strokeWidth={1.15}
        />
        <text
          x={x + 11}
          y={textBaselineY}
          fill={palette.tabText}
          fontFamily={palette.headingFont}
          fontSize={tabFontSize}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          {label}
        </text>
      </g>
    );
  };

  // About Me 3 lines
  const aboutFields = [
    clampText(data.aboutField1 || 'Name', 18),
    clampText(data.aboutField2 || 'Goes by', 18),
    clampText(data.aboutField3 || 'Grade', 18),
  ];

  // Reach me by 4 options
  const reachOptions = [
    clampText(data.reachOption1 || 'Email', 20),
    clampText(data.reachOption2 || 'Text or app', 20),
    clampText(data.reachOption3 || 'In person', 20),
    clampText(data.reachOption4 || 'Through a parent', 20),
  ];

  // Where I land 3 opposite pairs
  const landRows: [string, string][] = [
    [
      clampText(data.landLeft1 || 'Morning person', 16),
      clampText(data.landRight1 || 'Night owl', 16),
    ],
    [
      clampText(data.landLeft2 || 'Work alone', 16),
      clampText(data.landRight2 || 'Work in a group', 16),
    ],
    [
      clampText(data.landLeft3 || 'Quiet in class', 16),
      clampText(data.landRight3 || 'Love to talk', 16),
    ],
  ];

  // Weekly schedule 4 rows
  const weekRows = [
    clampText(data.weekRow1 || 'Job', 19),
    clampText(data.weekRow2 || 'Sport or club', 19),
    clampText(data.weekRow3 || 'Family duties', 19),
    clampText(data.weekRow4 || 'Long commute', 19),
  ];

  // Photo caption wrapped lines
  const photoLines = wrapIntoLines(
    data.photoPrompt || 'Photo or emoji-style avatar',
    13,
    3
  );

  // Weekly table coordinates
  const tablePadX = 10;
  const tableTopY = row5Y + 17;
  const tableBottomY = row5Y + row5H - 8;
  const tableX = innerX + tablePadX;
  const tableW = innerW - tablePadX * 2;
  const tableH = tableBottomY - tableTopY;
  const labelColW = Math.min(112, tableW * 0.215);
  const dayColW = (tableW - labelColW) / 7;
  const headerRowH = Math.min(20, tableH * 0.21);
  const bodyRowH = (tableH - headerRowH) / 4;

  // Class bar values
  const courseText = clampText(data.courseLabel, 34);
  const teacherText = clampText(data.teacherName, 30);

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${displayTitle} - ${displaySubtitle} High School Worksheet`}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle Classic Varsity top corner rule accent */}
        {data.themeId === 'classic-varsity' ? (
          <g>
            <line
              x1={innerX}
              y1={innerY - 4}
              x2={innerX + innerW}
              y2={innerY - 4}
              stroke="#B5893D"
              strokeWidth={1.25}
            />
            <line
              x1={innerX}
              y1={innerY - 1.5}
              x2={innerX + innerW}
              y2={innerY - 1.5}
              stroke="#1B365D"
              strokeWidth={0.6}
            />
          </g>
        ) : null}

        {/* ==================== HEADER ==================== */}
        <text
          x={centerX}
          y={titleBaselineY}
          fill={palette.titleFill}
          fontFamily={palette.titleFont}
          fontSize={titleFontSize}
          fontWeight={700}
          letterSpacing={data.themeId === 'classic-varsity' ? 1.5 : 0.6}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displayTitle}
        </text>

        <text
          x={centerX}
          y={subtitleBaselineY}
          fill={palette.subtitleFill}
          fontFamily={palette.bodyFont}
          fontSize={11.5}
          fontWeight={700}
          letterSpacing={3.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {displaySubtitle}
        </text>

        {/* Optional Class / Period / Teacher Strip */}
        {data.showClassBar ? (
          <g>
            <rect
              x={innerX}
              y={classBarY}
              width={innerW}
              height={classBarH}
              rx={5}
              fill={palette.classBarFill}
              stroke={palette.classBarStroke}
              strokeWidth={0.85}
            />
            {/* Course / Period */}
            <text
              x={innerX + 10}
              y={classBarY + 12.8}
              fill={palette.mutedText}
              fontFamily={palette.bodyFont}
              fontSize={8.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              Course / Period:
            </text>
            {courseText ? (
              <text
                x={innerX + 86}
                y={classBarY + 12.8}
                fill={palette.bodyText}
                fontFamily={palette.bodyFont}
                fontSize={8.8}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                {courseText}
              </text>
            ) : (
              <line
                x1={innerX + 84}
                y1={classBarY + 13.8}
                x2={centerX - 10}
                y2={classBarY + 13.8}
                stroke={palette.lineStroke}
                strokeWidth={0.75}
              />
            )}

            {/* Vertical hairline divider */}
            <line
              x1={centerX + 4}
              y1={classBarY + 4}
              x2={centerX + 4}
              y2={classBarY + classBarH - 4}
              stroke={palette.classBarStroke}
              strokeWidth={0.75}
            />

            {/* Teacher */}
            <text
              x={centerX + 16}
              y={classBarY + 12.8}
              fill={palette.mutedText}
              fontFamily={palette.bodyFont}
              fontSize={8.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              Teacher:
            </text>
            {teacherText ? (
              <text
                x={centerX + 58}
                y={classBarY + 12.8}
                fill={palette.bodyText}
                fontFamily={palette.bodyFont}
                fontSize={8.8}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                {teacherText}
              </text>
            ) : (
              <line
                x1={centerX + 57}
                y1={classBarY + 13.8}
                x2={innerX + innerW - 10}
                y2={classBarY + 13.8}
                stroke={palette.lineStroke}
                strokeWidth={0.75}
              />
            )}
          </g>
        ) : null}

        {/* ==================== ROW 1: ABOUT ME + PHOTO FRAME ==================== */}
        <g>
          {/* Left Card: About Me */}
          <rect
            x={innerX}
            y={row1Y}
            width={row1LeftW}
            height={row1H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            innerX + 12,
            row1Y,
            data.aboutHeading || 'About Me',
            row1LeftW - 50,
            -1.4
          )}

          {/* Top-right Star Doodle on About Me */}
          {data.showDoodles ? (
            <path
              d={buildStarPath(innerX + row1LeftW - 11, row1Y + 2, 10.5, 4.6, -16)}
              fill={palette.doodleAccentFill}
              stroke={palette.doodleStroke}
              strokeWidth={1.1}
              strokeLinejoin="round"
            />
          ) : null}

          {/* 3 Write-in Fields (Name, Goes by, Grade) */}
          {aboutFields.map((fieldLabel, idx) => {
            const topPad = 29;
            const bottomPad = 14;
            const usable = row1H - topPad - bottomPad;
            const lineY = row1Y + topPad + (usable / 2) * idx;
            const labelWithColon = `${fieldLabel}:`;
            const labelW = Math.min(
              row1LeftW * 0.42,
              estimateTextWidth(labelWithColon, bodyFontSize, false)
            );
            return (
              <g key={idx}>
                <text
                  x={innerX + 14}
                  y={lineY - 2}
                  fill={palette.bodyText}
                  fontFamily={palette.bodyFont}
                  fontSize={bodyFontSize}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {labelWithColon}
                </text>
                <line
                  x1={innerX + 14 + labelW + 6}
                  y1={lineY}
                  x2={innerX + row1LeftW - 14}
                  y2={lineY}
                  stroke={palette.lineStroke}
                  strokeWidth={0.85}
                />
              </g>
            );
          })}

          {/* Right Polaroid Photo / Avatar Frame with Washi Tape */}
          <g transform={`rotate(-2.2 ${polaroidCx.toFixed(1)} ${polaroidCy.toFixed(1)})`}>
            {/* Outer polaroid card */}
            <rect
              x={polaroidX}
              y={polaroidY}
              width={polaroidW}
              height={polaroidH}
              rx={2}
              fill={palette.cardFill}
              stroke={palette.cardStroke}
              strokeWidth={1.15}
            />
            {/* Inner photo inset */}
            <rect
              x={polaroidX + 7}
              y={polaroidY + 7}
              width={polaroidW - 14}
              height={polaroidH - 17}
              rx={1}
              fill={palette.pageFill}
              stroke={palette.cardStroke}
              strokeWidth={0.85}
            />
            {/* Centered multi-line photo prompt */}
            {photoLines.map((line, lineIdx) => {
              const lineH = 12.5;
              const totalTextH = (photoLines.length - 1) * lineH;
              const innerMidY = polaroidY + 7 + (polaroidH - 17) / 2;
              const y = innerMidY - totalTextH / 2 + lineIdx * lineH + 3.2;
              return (
                <text
                  key={lineIdx}
                  x={polaroidCx}
                  y={y}
                  fill={palette.mutedText}
                  fontFamily={palette.bodyFont}
                  fontSize={9.2}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {line}
                </text>
              );
            })}

            {/* Serrated Washi Tape on Top Center */}
            {data.showDoodles ? (
              <path
                d={`M ${(polaroidCx - 24).toFixed(1)} ${(polaroidY - 6).toFixed(1)} L ${(polaroidCx + 24).toFixed(1)} ${(polaroidY - 6).toFixed(1)} L ${(polaroidCx + 22).toFixed(1)} ${(polaroidY - 3).toFixed(1)} L ${(polaroidCx + 24).toFixed(1)} ${polaroidY.toFixed(1)} L ${(polaroidCx + 22).toFixed(1)} ${(polaroidY + 3).toFixed(1)} L ${(polaroidCx + 24).toFixed(1)} ${(polaroidY + 6).toFixed(1)} L ${(polaroidCx - 24).toFixed(1)} ${(polaroidY + 6).toFixed(1)} L ${(polaroidCx - 22).toFixed(1)} ${(polaroidY + 3).toFixed(1)} L ${(polaroidCx - 24).toFixed(1)} ${polaroidY.toFixed(1)} L ${(polaroidCx - 22).toFixed(1)} ${(polaroidY - 3).toFixed(1)} Z`}
                fill={palette.tapeFill}
                stroke={palette.doodleStroke}
                strokeWidth={0.95}
                strokeLinejoin="round"
              />
            ) : null}
          </g>
        </g>

        {/* ==================== ROW 2: REACH ME BY + WHERE I LAND ==================== */}
        <g>
          {/* Left Card: Reach me by */}
          <rect
            x={innerX}
            y={row2Y}
            width={row2LeftW}
            height={row2H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            innerX + 12,
            row2Y,
            data.reachHeading || 'Reach me by',
            row2LeftW - 88,
            -1.1
          )}

          {/* Paper Airplane + Dashed Flight Trail Doodle */}
          {data.showDoodles ? (
            <g>
              {/* Backing mask along top border where plane sits */}
              <rect
                x={innerX + row2LeftW - 110}
                y={row2Y - 12}
                width={92}
                height={18}
                fill={palette.pageFill}
              />
              {/* Paper airplane */}
              <path
                d={`M ${(innerX + row2LeftW - 108).toFixed(1)} ${(row2Y - 4).toFixed(1)} L ${(innerX + row2LeftW - 82).toFixed(1)} ${(row2Y - 11).toFixed(1)} L ${(innerX + row2LeftW - 92).toFixed(1)} ${(row2Y + 7).toFixed(1)} L ${(innerX + row2LeftW - 98).toFixed(1)} ${(row2Y - 1).toFixed(1)} Z`}
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.1}
                strokeLinejoin="round"
              />
              <line
                x1={innerX + row2LeftW - 98}
                y1={row2Y - 1}
                x2={innerX + row2LeftW - 82}
                y2={row2Y - 11}
                stroke={palette.doodleStroke}
                strokeWidth={0.9}
              />
              {/* Curved dashed loop trail */}
              <path
                d={`M ${(innerX + row2LeftW - 80).toFixed(1)} ${(row2Y - 1).toFixed(1)} C ${(innerX + row2LeftW - 68).toFixed(1)} ${(row2Y - 7).toFixed(1)}, ${(innerX + row2LeftW - 56).toFixed(1)} ${(row2Y + 6).toFixed(1)}, ${(innerX + row2LeftW - 44).toFixed(1)} ${(row2Y + 4).toFixed(1)} C ${(innerX + row2LeftW - 35).toFixed(1)} ${(row2Y + 3).toFixed(1)}, ${(innerX + row2LeftW - 36).toFixed(1)} ${(row2Y - 6).toFixed(1)}, ${(innerX + row2LeftW - 43).toFixed(1)} ${(row2Y - 4).toFixed(1)} C ${(innerX + row2LeftW - 48).toFixed(1)} ${(row2Y - 2).toFixed(1)}, ${(innerX + row2LeftW - 36).toFixed(1)} ${(row2Y + 7).toFixed(1)}, ${(innerX + row2LeftW - 18).toFixed(1)} ${(row2Y + 4).toFixed(1)}`}
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={0.95}
                strokeDasharray="3.2 2.8"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {/* 4 Checkbox + Label + Line Rows */}
          {reachOptions.map((optionLabel, idx) => {
            const topPad = 23;
            const bottomPad = 14;
            const step = (row2H - topPad - bottomPad) / 3;
            const rowCenterY = row2Y + topPad + step * idx;
            const boxSize = 11.5;
            const boxX = innerX + 13;
            const boxY = rowCenterY - boxSize / 2;
            const labelWithColon = `${optionLabel}:`;
            const textX = boxX + boxSize + 8;
            const estW = Math.min(
              row2LeftW * 0.45,
              estimateTextWidth(labelWithColon, bodyFontSize - 0.3, false)
            );
            return (
              <g key={idx}>
                <rect
                  x={boxX}
                  y={boxY}
                  width={boxSize}
                  height={boxSize}
                  rx={2.5}
                  fill={palette.checkboxFill}
                  stroke={palette.checkboxStroke}
                  strokeWidth={1.05}
                />
                <text
                  x={textX}
                  y={rowCenterY + 3.2}
                  fill={palette.bodyText}
                  fontFamily={palette.bodyFont}
                  fontSize={bodyFontSize - 0.3}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {labelWithColon}
                </text>
                <line
                  x1={textX + estW + 5}
                  y1={rowCenterY + 4.5}
                  x2={innerX + row2LeftW - 12}
                  y2={rowCenterY + 4.5}
                  stroke={palette.lineStroke}
                  strokeWidth={0.8}
                />
              </g>
            );
          })}

          {/* Right Card: Where I land */}
          <rect
            x={row2RightX}
            y={row2Y}
            width={row2RightW}
            height={row2H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            row2RightX + (data.showDoodles ? 40 : 14),
            row2Y,
            data.landHeading || 'Where I land',
            row2RightW - (data.showDoodles ? 78 : 28),
            -0.8
          )}

          {/* Sun (top-left) & Crescent Moon (top-right) Doodles */}
          {data.showDoodles ? (
            <g>
              {/* Sun */}
              <circle
                cx={row2RightX + 20}
                cy={row2Y + 1}
                r={12}
                fill={palette.pageFill}
              />
              <circle
                cx={row2RightX + 20}
                cy={row2Y + 1}
                r={5.8}
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.05}
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = row2RightX + 20 + Math.cos(rad) * 8.2;
                const y1 = row2Y + 1 + Math.sin(rad) * 8.2;
                const x2 = row2RightX + 20 + Math.cos(rad) * 11.2;
                const y2 = row2Y + 1 + Math.sin(rad) * 11.2;
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={palette.doodleStroke}
                    strokeWidth={1}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Crescent Moon */}
              <circle
                cx={row2RightX + row2RightW - 18}
                cy={row2Y + 1}
                r={10.5}
                fill={palette.pageFill}
              />
              <path
                d={`M ${(row2RightX + row2RightW - 21).toFixed(1)} ${(row2Y - 6.5).toFixed(1)} A 8.5 8.5 0 1 1 ${(row2RightX + row2RightW - 24).toFixed(1)} ${(row2Y + 8.5).toFixed(1)} A 6.4 6.4 0 1 0 ${(row2RightX + row2RightW - 21).toFixed(1)} ${(row2Y - 6.5).toFixed(1)} Z`}
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.05}
                strokeLinejoin="round"
              />
            </g>
          ) : null}

          {/* 2-Column × 3-Row Opposites Checkbox Grid */}
          {landRows.map(([leftText, rightText], idx) => {
            const topPad = 31;
            const bottomPad = 19;
            const step = (row2H - topPad - bottomPad) / 2;
            const rowCenterY = row2Y + topPad + step * idx;
            const boxSize = 11.5;
            const boxY = rowCenterY - boxSize / 2;
            const col1X = row2RightX + 13;
            const col2X = row2RightX + row2RightW * 0.51;

            return (
              <g key={idx}>
                {/* Left trait */}
                <rect
                  x={col1X}
                  y={boxY}
                  width={boxSize}
                  height={boxSize}
                  rx={2.5}
                  fill={palette.checkboxFill}
                  stroke={palette.checkboxStroke}
                  strokeWidth={1.05}
                />
                <text
                  x={col1X + boxSize + 7}
                  y={rowCenterY + 3.2}
                  fill={palette.bodyText}
                  fontFamily={palette.bodyFont}
                  fontSize={bodyFontSize - 0.5}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {leftText}
                </text>

                {/* Right trait */}
                <rect
                  x={col2X}
                  y={boxY}
                  width={boxSize}
                  height={boxSize}
                  rx={2.5}
                  fill={palette.checkboxFill}
                  stroke={palette.checkboxStroke}
                  strokeWidth={1.05}
                />
                <text
                  x={col2X + boxSize + 7}
                  y={rowCenterY + 3.2}
                  fill={palette.bodyText}
                  fontFamily={palette.bodyFont}
                  fontSize={bodyFontSize - 0.5}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {rightText}
                </text>
              </g>
            );
          })}
        </g>

        {/* ==================== ROW 3: BEST WORK + STUCK/FRUSTRATED ==================== */}
        <g>
          {/* Left Card: I do my best work when... */}
          <rect
            x={innerX}
            y={row3Y}
            width={halfColW}
            height={row3H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            innerX + 12,
            row3Y,
            data.bestWorkPrompt || 'I do my best work when...',
            halfColW - 24,
            -0.6
          )}

          {[0, 1, 2, 3].map((lineIdx) => {
            const topPad = 27;
            const bottomPad = 12;
            const step = (row3H - topPad - bottomPad) / 3;
            const y = row3Y + topPad + step * lineIdx;
            const startX =
              data.showDoodles && lineIdx >= 2 ? innerX + 52 : innerX + 13;
            return (
              <line
                key={lineIdx}
                x1={startX}
                y1={y}
                x2={innerX + halfColW - 13}
                y2={y}
                stroke={palette.lineStroke}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Open Laptop Doodle (bottom-left corner) */}
          {data.showDoodles ? (
            <g transform={`translate(${(innerX - 2).toFixed(1)} ${(row3Y + row3H - 36).toFixed(1)}) rotate(-10 22 20)`}>
              {/* Opaque backing to cleanly interrupt corner border */}
              <rect x={2} y={4} width={41} height={31} rx={4} fill={palette.pageFill} />
              {/* Screen outer */}
              <rect
                x={6}
                y={5}
                width={29}
                height={19}
                rx={2}
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.1}
              />
              {/* Screen inner */}
              <rect
                x={9}
                y={8}
                width={23}
                height={13}
                rx={1}
                fill={palette.cardFill}
                stroke={palette.doodleStroke}
                strokeWidth={0.75}
              />
              {/* Keyboard base */}
              <polygon
                points="6,24 35,24 42,32 1,32"
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.1}
                strokeLinejoin="round"
              />
              {/* Keyboard key rows */}
              <line x1={10} y1={27} x2={33} y2={27} stroke={palette.doodleStroke} strokeWidth={0.7} />
              <line x1={8} y1={29.5} x2={35} y2={29.5} stroke={palette.doodleStroke} strokeWidth={0.7} />
              {/* Little accent ticks */}
              <line x1={39} y1={9} x2={43} y2={7} stroke={palette.doodleStroke} strokeWidth={0.9} strokeLinecap="round" />
              <line x1={40} y1={13} x2={44} y2={13} stroke={palette.doodleStroke} strokeWidth={0.9} strokeLinecap="round" />
              <line x1={39} y1={17} x2={43} y2={19} stroke={palette.doodleStroke} strokeWidth={0.9} strokeLinecap="round" />
            </g>
          ) : null}

          {/* Right Card: I get stuck or frustrated when... */}
          <rect
            x={row3RightX}
            y={row3Y}
            width={halfColW}
            height={row3H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            row3RightX + 12,
            row3Y,
            data.stuckPrompt || 'I get stuck or frustrated when...',
            halfColW - 24,
            0.4
          )}

          {[0, 1, 2, 3].map((lineIdx) => {
            const topPad = 27;
            const bottomPad = 12;
            const step = (row3H - topPad - bottomPad) / 3;
            const y = row3Y + topPad + step * lineIdx;
            const endX =
              data.showDoodles && lineIdx >= 2
                ? row3RightX + halfColW - 44
                : row3RightX + halfColW - 13;
            return (
              <line
                key={lineIdx}
                x1={row3RightX + 13}
                y1={y}
                x2={endX}
                y2={y}
                stroke={palette.lineStroke}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Tangled Scribble Ball Doodle (bottom-right corner) */}
          {data.showDoodles ? (
            <g transform={`translate(${(row3RightX + halfColW - 18).toFixed(1)} ${(row3Y + row3H - 14).toFixed(1)})`}>
              <circle cx={0} cy={0} r={16} fill={palette.pageFill} />
              <path
                d="M -11 -4 C -8 -14, 9 -14, 12 -4 C 15 6, 4 14, -6 11 C -15 8, -14 -7, -3 -11 C 7 -14, 15 -2, 8 8 C 2 15, -12 10, -10 -1 C -8 -10, 6 -10, 10 0 C 13 8, -2 12, -8 4 C -11 -2, 0 -9, 7 -3 C 10 1, 2 8, -4 3 C -7 0, -2 -5, 3 -2"
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={1.05}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : null}
        </g>

        {/* ==================== ROW 4: THE BEST WAY TO HELP ME IS... ==================== */}
        <g>
          <rect
            x={innerX}
            y={row4Y}
            width={innerW}
            height={row4H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            innerX + 12,
            row4Y,
            data.helpMePrompt || 'The best way to help me is...',
            innerW - 70,
            -0.5
          )}

          {[0, 1, 2].map((lineIdx) => {
            const topPad = 26;
            const bottomPad = 12;
            const step = (row4H - topPad - bottomPad) / 2;
            const y = row4Y + topPad + step * lineIdx;
            const endX = data.showDoodles
              ? innerX + innerW - 44
              : innerX + innerW - 14;
            return (
              <line
                key={lineIdx}
                x1={innerX + 14}
                y1={y}
                x2={endX}
                y2={y}
                stroke={palette.lineStroke}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Radiating Lightbulb Doodle (right edge) */}
          {data.showDoodles ? (
            <g transform={`translate(${(innerX + innerW - 21).toFixed(1)} ${(row4Y + 14).toFixed(1)})`}>
              {/* Backing halo */}
              <circle cx={0} cy={4} r={14} fill={palette.pageFill} />
              {/* Radiating rays */}
              <line x1={0} y1={-15} x2={0} y2={-19} stroke={palette.doodleStroke} strokeWidth={1} strokeLinecap="round" />
              <line x1={-10} y1={-12} x2={-13} y2={-15} stroke={palette.doodleStroke} strokeWidth={1} strokeLinecap="round" />
              <line x1={10} y1={-12} x2={13} y2={-15} stroke={palette.doodleStroke} strokeWidth={1} strokeLinecap="round" />
              <line x1={-15} y1={-3} x2={-19} y2={-4} stroke={palette.doodleStroke} strokeWidth={1} strokeLinecap="round" />
              <line x1={15} y1={-3} x2={19} y2={-4} stroke={palette.doodleStroke} strokeWidth={1} strokeLinecap="round" />
              {/* Glass bulb */}
              <path
                d="M -9.5 -2 A 9.5 9.5 0 1 1 9.5 -2 C 9.5 3.5, 5.5 6.5, 5.2 10.5 L -5.2 10.5 C -5.5 6.5, -9.5 3.5, -9.5 -2 Z"
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.1}
                strokeLinejoin="round"
              />
              {/* Filament highlight */}
              <path
                d="M -4.2 -4.5 A 4.8 4.8 0 0 1 0.5 -7.5"
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={0.85}
                strokeLinecap="round"
              />
              {/* Screw base */}
              <line x1={-4.6} y1={13} x2={4.6} y2={13} stroke={palette.doodleStroke} strokeWidth={1.05} strokeLinecap="round" />
              <line x1={-3.6} y1={15.5} x2={3.6} y2={15.5} stroke={palette.doodleStroke} strokeWidth={1.05} strokeLinecap="round" />
              <path
                d="M -2.2 15.5 Q 0 18.5 2.2 15.5"
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={1}
                strokeLinecap="round"
              />
            </g>
          ) : null}
        </g>

        {/* ==================== ROW 5: MY WEEK OUTSIDE SCHOOL ==================== */}
        <g>
          <rect
            x={innerX}
            y={row5Y}
            width={innerW}
            height={row5H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            innerX + 12,
            row5Y,
            data.weekHeading || 'My week outside school',
            innerW - 76,
            -0.5
          )}

          {/* Backpack Doodle (top-right corner) */}
          {data.showDoodles ? (
            <g transform={`translate(${(innerX + innerW - 38).toFixed(1)} ${(row5Y - 14).toFixed(1)})`}>
              {/* Backing mask */}
              <rect x={-1} y={2} width={31} height={28} rx={7} fill={palette.pageFill} />
              {/* Top grab loop */}
              <path
                d="M 10 6 C 10 1, 19 1, 19 6"
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={1.1}
                strokeLinecap="round"
              />
              {/* Side straps peek */}
              <path
                d="M 3 13 C 0 15, 0 22, 3 24"
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={1.05}
                strokeLinecap="round"
              />
              <path
                d="M 26 13 C 29 15, 29 22, 26 24"
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={1.05}
                strokeLinecap="round"
              />
              {/* Main backpack body */}
              <path
                d="M 4 14 C 4 7, 9 5, 14.5 5 C 20 5, 25 7, 25 14 L 26 25 C 26 26.8, 24.5 27.5, 22.5 27.5 L 6.5 27.5 C 4.5 27.5, 3 26.8, 3 25 Z"
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.15}
                strokeLinejoin="round"
              />
              {/* Top seam arc */}
              <path
                d="M 7.5 11.5 Q 14.5 8.5 21.5 11.5"
                fill="none"
                stroke={palette.doodleStroke}
                strokeWidth={0.85}
                strokeLinecap="round"
              />
              {/* Front zipper pocket */}
              <rect
                x={7.5}
                y={16}
                width={14}
                height={8.5}
                rx={2.5}
                fill={palette.cardFill}
                stroke={palette.doodleStroke}
                strokeWidth={0.95}
              />
              <line x1={9.5} y1={19.2} x2={19.5} y2={19.2} stroke={palette.doodleStroke} strokeWidth={0.85} />
            </g>
          ) : null}

          {/* Weekly 7-Day Grid Table (matching reference: open top-left corner, tinted Mon-Sun header) */}
          <g>
            {/* Subtle tinted Mon-Sun header bar */}
            <rect
              x={tableX + labelColW}
              y={tableTopY}
              width={tableW - labelColW}
              height={headerRowH}
              rx={3}
              fill={palette.tableHeaderFill}
              stroke={palette.tableGridStroke}
              strokeWidth={0.85}
            />

            {/* Main 4-row body outer box */}
            <rect
              x={tableX}
              y={tableTopY + headerRowH}
              width={tableW}
              height={tableH - headerRowH}
              rx={3}
              fill={palette.cardFill}
              stroke={palette.tableGridStroke}
              strokeWidth={0.85}
            />

            {/* Day header labels & vertical column lines */}
            {WEEK_DAYS.map((day, dayIdx) => {
              const colX = tableX + labelColW + dayColW * dayIdx;
              const colCenterX = colX + dayColW / 2;
              return (
                <g key={day}>
                  {/* Vertical column divider across full table height */}
                  <line
                    x1={colX}
                    y1={tableTopY}
                    x2={colX}
                    y2={tableBottomY}
                    stroke={palette.tableGridStroke}
                    strokeWidth={0.8}
                  />
                  <text
                    x={colCenterX}
                    y={tableTopY + headerRowH / 2 + 3.2}
                    fill={palette.tableHeaderText}
                    fontFamily={palette.bodyFont}
                    fontSize={8.8}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {day}
                  </text>
                </g>
              );
            })}

            {/* 4 Activity Rows & horizontal lines */}
            {weekRows.map((rowLabel, rowIdx) => {
              const yTop = tableTopY + headerRowH + bodyRowH * rowIdx;
              const yMid = yTop + bodyRowH / 2;
              return (
                <g key={rowIdx}>
                  {rowIdx > 0 ? (
                    <line
                      x1={tableX}
                      y1={yTop}
                      x2={tableX + tableW}
                      y2={yTop}
                      stroke={palette.tableGridStroke}
                      strokeWidth={0.8}
                    />
                  ) : null}
                  <text
                    x={tableX + 8}
                    y={yMid + 3.2}
                    fill={palette.bodyText}
                    fontFamily={palette.bodyFont}
                    fontSize={9}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {rowLabel}
                  </text>
                </g>
              );
            })}
          </g>
        </g>

        {/* ==================== ROW 6: A QUESTION I'M CURIOUS ABOUT RIGHT NOW ==================== */}
        <g>
          <rect
            x={innerX}
            y={row6Y}
            width={innerW}
            height={row6H}
            rx={cardRx}
            fill={palette.cardFill}
            stroke={palette.cardStroke}
            strokeWidth={palette.cardStrokeWidth}
          />
          {renderSectionTab(
            innerX + 12,
            row6Y,
            data.curiousPrompt || "A question I'm curious about right now",
            innerW - 28,
            -0.3
          )}

          {[0, 1].map((lineIdx) => {
            const topPad = 27;
            const bottomPad = 14;
            const step = row6H - topPad - bottomPad;
            const y = row6Y + topPad + step * lineIdx;
            const endX = data.showDoodles
              ? innerX + innerW - 56
              : innerX + innerW - 14;
            return (
              <line
                key={lineIdx}
                x1={innerX + 14}
                y1={y}
                x2={endX}
                y2={y}
                stroke={palette.lineStroke}
                strokeWidth={0.8}
              />
            );
          })}

          {/* Twin Star Doodles (bottom-right corner) */}
          {data.showDoodles ? (
            <g>
              <path
                d={buildStarPath(innerX + innerW - 34, row6Y + row6H - 18, 11.5, 5.2, -16)}
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1.1}
                strokeLinejoin="round"
              />
              <path
                d={buildStarPath(innerX + innerW - 16, row6Y + row6H - 35, 7.2, 3.3, 14)}
                fill={palette.doodleAccentFill}
                stroke={palette.doodleStroke}
                strokeWidth={1}
                strokeLinejoin="round"
              />
            </g>
          ) : null}
        </g>

        {/* ==================== CONDITIONAL FREE-TIER FOOTER WATERMARK ==================== */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#9A9A9A"
            fontFamily={palette.bodyFont}
            fontSize={7.8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
