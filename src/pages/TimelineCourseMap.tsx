import React, { useState } from 'react';
import { CALENDAR_WEEKS, CLO_CARDS } from '../data/courseData';
import { useCloCheck } from '../context/CloCheckContext';

export const TimelineCourseMap: React.FC = () => {
  const { setActivePage } = useCloCheck();
  const [selectedClo, setSelectedClo] = useState<'CLO1' | 'CLO2' | 'CLO3' | null>(null);

  const toggleClo = (clo: 'CLO1' | 'CLO2' | 'CLO3') => {
    setSelectedClo((prev) => (prev === clo ? null : clo));
  };

  return (
    <div className="max-w-[1440px] mx-auto p-4 sm:p-6 space-y-6">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold">
              BMB23303
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold">
              Oct 2026 Semester
            </span>
          </div>
          <h1 className="font-display text-[28px] leading-[36px] tracking-[-0.015em] font-bold text-on-surface">
            Assessment Timeline &amp; Course Map
          </h1>
          <p className="text-[14px] text-on-surface-variant mt-0.5">
            Click any CLO card to highlight its aligned assessments, APC conduct dates, and ECITIE
            release milestones.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="glass-card px-4 py-2.5 rounded-xl flex items-center gap-2.5">
            <span className="material-symbols-outlined material-symbols-filled text-secondary text-[20px]">
              verified
            </span>
            <div>
              <p className="text-[11px] font-semibold text-on-surface-variant">Total Weight</p>
              <p className="text-[16px] font-semibold text-on-surface tabular-nums">
                100% <span className="text-secondary text-[12px]">(Valid)</span>
              </p>
            </div>
          </div>

          {selectedClo && (
            <button
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-[12px] font-semibold hover:bg-surface-container transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedClo(null)}
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]">filter_alt_off</span>
              <span>Show All CLOs</span>
            </button>
          )}
        </div>
      </section>

      {/* Top Section: Clickable CLO -> PLO -> Assessment -> Week Mapping Cards */}
      <section aria-label="CLO to Assessment Mapping" className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {CLO_CARDS.map((card) => {
          const isSelected = selectedClo === card.clo;
          const isDimmed = selectedClo !== null && !isSelected;
          return (
            <button
              key={card.clo}
              className={`glass-card rounded-xl p-5 text-left transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container cursor-pointer ${
                isSelected ? 'ring-2 ring-secondary-container' : ''
              } ${isDimmed ? 'opacity-50' : ''}`}
              onClick={() => toggleClo(card.clo)}
              type="button"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-primary-container text-on-primary text-[12px] font-semibold">
                    {card.clo}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold">
                    {card.taxonomy}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold">
                    {card.plo}
                  </span>
                </div>
                <span className="font-display text-[22px] font-semibold text-on-surface tabular-nums">
                  {card.weight}%
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                      tag.startsWith('SDG')
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                        : 'bg-surface-container-low text-on-surface-variant'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-on-surface text-[13px] font-medium">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    {card.icon}
                  </span>
                  <span>{card.assessmentsSummary}</span>
                </div>
                <span className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
                  {card.weeksSummary}
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Legend Bar */}
      <section className="glass-card rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
            <span className="text-[12px] font-semibold text-on-surface">APC Conduct</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
            <span className="text-[12px] font-semibold text-on-surface">ECITIE Release</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed-dim" />
            <span className="text-[12px] font-semibold text-on-surface">Mid-Semester Break</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined material-symbols-filled text-[16px] text-secondary">
              location_on
            </span>
            <span className="text-[12px] font-semibold text-on-surface">Current Week (W8)</span>
          </div>
        </div>
        <span className="text-[13px] text-on-surface-variant">
          17-Week Academic Calendar (12 Oct 2026 – 14 Feb 2027)
        </span>
      </section>

      {/* Main Section: 17-Week + Mid-Semester Break Academic Calendar Grid */}
      <section
        aria-label="17-Week Academic Calendar"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        {CALENDAR_WEEKS.map((week) => {
          const matchesClo = selectedClo === null || week.clos.includes(selectedClo);
          const dimClass = !matchesClo ? 'opacity-40' : '';

          if (week.isBreak) {
            return (
              <article
                key={week.id}
                className={`rounded-xl p-4 flex flex-col justify-between gap-3 bg-tertiary-fixed/70 border border-tertiary-fixed-dim shadow-sm transition-opacity duration-200 ${dimClass}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[16px] font-semibold text-on-tertiary-fixed">
                      <span className="material-symbols-outlined text-[18px]">event_busy</span>
                      {week.label}
                    </span>
                    <span className="text-[11px] font-semibold text-on-tertiary-fixed-variant tabular-nums">
                      {week.dates}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-tertiary-fixed-variant font-medium">
                    {week.topic}
                  </p>
                </div>
              </article>
            );
          }

          return (
            <article
              key={week.id}
              className={`${
                week.isCurrent
                  ? 'glass-elevated ring-2 ring-secondary-container relative'
                  : 'glass-card'
              } rounded-xl p-4 flex flex-col justify-between gap-3 transition-opacity duration-200 ${
                week.id === 'W16-17' ? 'sm:col-span-2 lg:col-span-1' : ''
              } ${dimClass}`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  {week.isCurrent ? (
                    <span className="inline-flex items-center gap-1 text-[16px] font-semibold text-secondary tabular-nums">
                      <span className="material-symbols-outlined material-symbols-filled text-[18px]">
                        location_on
                      </span>
                      {week.label}
                    </span>
                  ) : (
                    <span className="text-[16px] font-semibold text-on-surface tabular-nums">
                      {week.label}
                    </span>
                  )}
                  <span className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
                    {week.dates}
                  </span>
                </div>
                <p
                  className={`text-[13px] ${
                    week.isCurrent ? 'text-on-surface font-medium' : 'text-on-surface-variant'
                  }`}
                >
                  {week.topic}
                </p>
              </div>

              {week.badges && week.badges.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-outline-variant/40">
                  {week.badges.map((badge) => (
                    <button
                      key={badge.label}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer transition-opacity hover:opacity-90 ${
                        badge.type === 'apc'
                          ? 'bg-primary-container text-on-primary'
                          : 'bg-secondary-fixed text-on-secondary-fixed'
                      }`}
                      onClick={() => setActivePage(badge.targetPage)}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[13px]">{badge.icon}</span>
                      <span>{badge.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
};
