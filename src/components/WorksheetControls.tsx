import { useState } from 'react';
import type { WorksheetFormState } from '../types/worksheet';
import { THEME_OPTIONS } from './WorksheetCanvas';

type PromptTab = 'prompts' | 'about-reach' | 'spectrum';

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

const COMPACT_INPUT_CLASS =
  'w-full min-h-[38px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

interface WorksheetControlsProps {
  formState: WorksheetFormState;
  onUpdateField: <K extends keyof WorksheetFormState>(
    field: K,
    value: WorksheetFormState[K]
  ) => void;
  onReset: () => void;
}

export function WorksheetControls({
  formState,
  onUpdateField,
  onReset,
}: WorksheetControlsProps) {
  const [promptTab, setPromptTab] = useState<PromptTab>('prompts');

  return (
    <>
      {/* 1. Header & Class Info */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Header &amp; Class Info
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="ws-title" className="text-xs font-medium text-slate-700">
              Worksheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.title.length}/36
            </span>
          </div>
          <input
            id="ws-title"
            type="text"
            value={formState.title}
            maxLength={36}
            onChange={(e) => onUpdateField('title', e.target.value)}
            placeholder="ALL ABOUT ME"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="ws-subtitle" className="text-xs font-medium text-slate-700">
              Grade Level / Subheading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.subtitle.length}/44
            </span>
          </div>
          <input
            id="ws-subtitle"
            type="text"
            value={formState.subtitle}
            maxLength={44}
            onChange={(e) => onUpdateField('subtitle', e.target.value)}
            placeholder="HIGH SCHOOL"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="ws-photo-prompt" className="text-xs font-medium text-slate-700">
              Photo Frame Caption
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.photoPrompt.length}/42
            </span>
          </div>
          <input
            id="ws-photo-prompt"
            type="text"
            value={formState.photoPrompt}
            maxLength={42}
            onChange={(e) => onUpdateField('photoPrompt', e.target.value)}
            placeholder="Photo or emoji-style avatar"
            className={INPUT_CLASS}
          />
        </div>

        {/* Toggle switches */}
        <div className="space-y-2 pt-0.5">
          <label className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-800 block leading-snug">
                Class &amp; Teacher Header Strip
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Add optional Course / Period &amp; Teacher row
              </span>
            </div>
            <input
              type="checkbox"
              checked={formState.showClassBar}
              onChange={(e) => onUpdateField('showClassBar', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-slate-900 accent-slate-900 shrink-0 cursor-pointer"
            />
          </label>

          {formState.showClassBar ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-1 pt-0.5">
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <label htmlFor="ws-course" className="text-[11px] font-medium text-slate-600">
                    Course / Period
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono font-tabular">
                    {formState.courseLabel.length}/40
                  </span>
                </div>
                <input
                  id="ws-course"
                  type="text"
                  value={formState.courseLabel}
                  maxLength={40}
                  onChange={(e) => onUpdateField('courseLabel', e.target.value)}
                  placeholder="Blank or e.g. English 10"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1">
                  <label htmlFor="ws-teacher" className="text-[11px] font-medium text-slate-600">
                    Teacher Name
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono font-tabular">
                    {formState.teacherName.length}/36
                  </span>
                </div>
                <input
                  id="ws-teacher"
                  type="text"
                  value={formState.teacherName}
                  maxLength={36}
                  onChange={(e) => onUpdateField('teacherName', e.target.value)}
                  placeholder="Blank or e.g. Ms. Rivera"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>
            </div>
          ) : null}

          <label className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-800 block leading-snug">
                Vector Doodle Accents
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Show stars, tape, plane, laptop, bulb &amp; backpack
              </span>
            </div>
            <input
              type="checkbox"
              checked={formState.showDoodles}
              onChange={(e) => onUpdateField('showDoodles', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-slate-900 accent-slate-900 shrink-0 cursor-pointer"
            />
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Worksheet Prompts & Check-Ins */}
      <section aria-labelledby="section-prompts" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-prompts" className="text-xs font-semibold text-slate-900">
            2. Prompts &amp; Check-Ins
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Handwriting lines
          </span>
        </div>

        {/* Segmented Sub-Tabs */}
        <div
          role="tablist"
          aria-label="Prompt editor categories"
          className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
        >
          {(
            [
              { id: 'prompts', label: 'Prompts' },
              { id: 'about-reach', label: 'About & Reach' },
              { id: 'spectrum', label: 'Where I Land' },
            ] as const
          ).map((tab) => {
            const active = promptTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPromptTab(tab.id)}
                className={`min-h-[30px] px-2 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  active
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {promptTab === 'prompts' ? (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ws-best-work" className="text-xs font-medium text-slate-700">
                  Best Work Box
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.bestWorkPrompt.length}/36
                </span>
              </div>
              <input
                id="ws-best-work"
                type="text"
                value={formState.bestWorkPrompt}
                maxLength={36}
                onChange={(e) => onUpdateField('bestWorkPrompt', e.target.value)}
                placeholder="I do my best work when..."
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ws-stuck" className="text-xs font-medium text-slate-700">
                  Challenges Box
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.stuckPrompt.length}/36
                </span>
              </div>
              <input
                id="ws-stuck"
                type="text"
                value={formState.stuckPrompt}
                maxLength={36}
                onChange={(e) => onUpdateField('stuckPrompt', e.target.value)}
                placeholder="I get stuck or frustrated when..."
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ws-help" className="text-xs font-medium text-slate-700">
                  Support Box
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.helpMePrompt.length}/46
                </span>
              </div>
              <input
                id="ws-help"
                type="text"
                value={formState.helpMePrompt}
                maxLength={46}
                onChange={(e) => onUpdateField('helpMePrompt', e.target.value)}
                placeholder="The best way to help me is..."
                className={INPUT_CLASS}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ws-curious" className="text-xs font-medium text-slate-700">
                  Curiosity Box
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.curiousPrompt.length}/50
                </span>
              </div>
              <input
                id="ws-curious"
                type="text"
                value={formState.curiousPrompt}
                maxLength={50}
                onChange={(e) => onUpdateField('curiousPrompt', e.target.value)}
                placeholder="A question I'm curious about right now"
                className={INPUT_CLASS}
              />
            </div>
          </div>
        ) : promptTab === 'about-reach' ? (
          <div className="space-y-3.5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ws-about-heading" className="text-xs font-medium text-slate-700">
                  About Card Heading &amp; 3 Fields
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.aboutHeading.length}/24
                </span>
              </div>
              <input
                id="ws-about-heading"
                type="text"
                value={formState.aboutHeading}
                maxLength={24}
                onChange={(e) => onUpdateField('aboutHeading', e.target.value)}
                placeholder="About Me"
                className={COMPACT_INPUT_CLASS}
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  aria-label="About field 1"
                  value={formState.aboutField1}
                  maxLength={20}
                  onChange={(e) => onUpdateField('aboutField1', e.target.value)}
                  placeholder="Name"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="About field 2"
                  value={formState.aboutField2}
                  maxLength={20}
                  onChange={(e) => onUpdateField('aboutField2', e.target.value)}
                  placeholder="Goes by"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="About field 3"
                  value={formState.aboutField3}
                  maxLength={20}
                  onChange={(e) => onUpdateField('aboutField3', e.target.value)}
                  placeholder="Grade"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ws-reach-heading" className="text-xs font-medium text-slate-700">
                  Contact Card Heading &amp; 4 Options
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.reachHeading.length}/24
                </span>
              </div>
              <input
                id="ws-reach-heading"
                type="text"
                value={formState.reachHeading}
                maxLength={24}
                onChange={(e) => onUpdateField('reachHeading', e.target.value)}
                placeholder="Reach me by"
                className={COMPACT_INPUT_CLASS}
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  aria-label="Contact option 1"
                  value={formState.reachOption1}
                  maxLength={22}
                  onChange={(e) => onUpdateField('reachOption1', e.target.value)}
                  placeholder="Email"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Contact option 2"
                  value={formState.reachOption2}
                  maxLength={22}
                  onChange={(e) => onUpdateField('reachOption2', e.target.value)}
                  placeholder="Text or app"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Contact option 3"
                  value={formState.reachOption3}
                  maxLength={22}
                  onChange={(e) => onUpdateField('reachOption3', e.target.value)}
                  placeholder="In person"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Contact option 4"
                  value={formState.reachOption4}
                  maxLength={22}
                  onChange={(e) => onUpdateField('reachOption4', e.target.value)}
                  placeholder="Through a parent"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="ws-land-heading" className="text-xs font-medium text-slate-700">
                  Spectrum Card Heading
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.landHeading.length}/24
                </span>
              </div>
              <input
                id="ws-land-heading"
                type="text"
                value={formState.landHeading}
                maxLength={24}
                onChange={(e) => onUpdateField('landHeading', e.target.value)}
                placeholder="Where I land"
                className={COMPACT_INPUT_CLASS}
              />
            </div>

            <div className="space-y-2 pt-0.5">
              <p className="text-[11px] font-medium text-slate-500">
                3 Opposite Trait Pairs
              </p>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  aria-label="Pair 1 left option"
                  value={formState.landLeft1}
                  maxLength={18}
                  onChange={(e) => onUpdateField('landLeft1', e.target.value)}
                  placeholder="Morning person"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Pair 1 right option"
                  value={formState.landRight1}
                  maxLength={18}
                  onChange={(e) => onUpdateField('landRight1', e.target.value)}
                  placeholder="Night owl"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Pair 2 left option"
                  value={formState.landLeft2}
                  maxLength={18}
                  onChange={(e) => onUpdateField('landLeft2', e.target.value)}
                  placeholder="Work alone"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Pair 2 right option"
                  value={formState.landRight2}
                  maxLength={18}
                  onChange={(e) => onUpdateField('landRight2', e.target.value)}
                  placeholder="Work in a group"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Pair 3 left option"
                  value={formState.landLeft3}
                  maxLength={18}
                  onChange={(e) => onUpdateField('landLeft3', e.target.value)}
                  placeholder="Quiet in class"
                  className={COMPACT_INPUT_CLASS}
                />
                <input
                  type="text"
                  aria-label="Pair 3 right option"
                  value={formState.landRight3}
                  maxLength={18}
                  onChange={(e) => onUpdateField('landRight3', e.target.value)}
                  placeholder="Love to talk"
                  className={COMPACT_INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        )}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Weekly Schedule Outside School */}
      <section aria-labelledby="section-schedule" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-schedule" className="text-xs font-semibold text-slate-900">
            3. Weekly Schedule Rows
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Mon–Sun grid
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="ws-week-heading" className="text-xs font-medium text-slate-700">
              Schedule Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.weekHeading.length}/34
            </span>
          </div>
          <input
            id="ws-week-heading"
            type="text"
            value={formState.weekHeading}
            maxLength={34}
            onChange={(e) => onUpdateField('weekHeading', e.target.value)}
            placeholder="My week outside school"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            aria-label="Schedule row 1"
            value={formState.weekRow1}
            maxLength={20}
            onChange={(e) => onUpdateField('weekRow1', e.target.value)}
            placeholder="Job"
            className={COMPACT_INPUT_CLASS}
          />
          <input
            type="text"
            aria-label="Schedule row 2"
            value={formState.weekRow2}
            maxLength={20}
            onChange={(e) => onUpdateField('weekRow2', e.target.value)}
            placeholder="Sport or club"
            className={COMPACT_INPUT_CLASS}
          />
          <input
            type="text"
            aria-label="Schedule row 3"
            value={formState.weekRow3}
            maxLength={20}
            onChange={(e) => onUpdateField('weekRow3', e.target.value)}
            placeholder="Family duties"
            className={COMPACT_INPUT_CLASS}
          />
          <input
            type="text"
            aria-label="Schedule row 4"
            value={formState.weekRow4}
            maxLength={20}
            onChange={(e) => onUpdateField('weekRow4', e.target.value)}
            placeholder="Long commute"
            className={COMPACT_INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = formState.themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onUpdateField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
