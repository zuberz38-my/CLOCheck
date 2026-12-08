import React, { useState } from 'react';
import { useCloCheck } from '../context/CloCheckContext';

export const MarkingStudio: React.FC = () => {
  const {
    scripts,
    activeScriptIndex,
    setActiveScriptIndex,
    updateActiveScript,
    confirmActiveScript,
    addAuditLog,
    showToast,
  } = useCloCheck();

  const [docPage, setDocPage] = useState(1);
  const [saveStatus, setSaveStatus] = useState('Auto-saved');

  const script = scripts[activeScriptIndex];
  const rawScore = Math.max(0, script.t1 + script.t2 + script.t3 - script.latePenalty);
  const weightedScore = ((rawScore / 100) * 15).toFixed(1);

  const handleScoreChange = (field: 't1' | 't2' | 't3', max: number, value: number) => {
    const clamped = Math.max(0, Math.min(max, Number.isNaN(value) ? 0 : value));
    updateActiveScript({ [field]: clamped });
    setSaveStatus('Auto-saved');
  };

  const handlePrevScript = () => {
    if (activeScriptIndex > 0) {
      setActiveScriptIndex(activeScriptIndex - 1);
      setDocPage(1);
      setSaveStatus('Auto-saved');
    }
  };

  const handleNextScript = () => {
    if (activeScriptIndex < scripts.length - 1) {
      setActiveScriptIndex(activeScriptIndex + 1);
      setDocPage(1);
      setSaveStatus('Auto-saved');
    }
  };

  const handleExportEcitieCsv = () => {
    const header = 'ScriptCode,Assessment,CLO,RawScore,LatePenalty,FinalRaw,Weighted(15%),ObservationVerified,Status\n';
    const rows = scripts
      .map((s) => {
        const finalRaw = Math.max(0, s.t1 + s.t2 + s.t3 - s.latePenalty);
        const w = ((finalRaw / 100) * 15).toFixed(2);
        return `${s.scriptCode},LAB1,CLO2,${s.t1 + s.t2 + s.t3},${s.latePenalty},${finalRaw},${w},${s.obs1 && s.obs2 ? 'YES' : 'NO'},${s.marked ? 'Confirmed' : 'Draft'}`;
      })
      .join('\n');

    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BMB23303_Lab1_ECITIE_Marks.csv';
    a.click();
    URL.revokeObjectURL(url);
    setSaveStatus('Exported ECITIE CSV');
    addAuditLog({
      title: 'ECITIE CSV Exported',
      detail: 'Lab 1 blind marking scores exported for ECITIE upload',
      tone: 'secondary',
      icon: 'table_view',
    });
    showToast('Exported ECITIE marks CSV (BMB23303_Lab1_ECITIE_Marks.csv).');
  };

  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto space-y-5">
      {/* Studio Context Header */}
      <div className="glass-card rounded-xl p-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed">
              BMB23303 · Laboratory 1
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant">
              CLO2 · P3 Psychomotor
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              {script.status}
            </span>
            {script.marked && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full badge-pass">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                Confirmed
              </span>
            )}
          </div>
          <h1 className="font-display text-[22px] leading-[30px] font-semibold text-on-surface">
            Marking Studio — Blind Script {script.scriptCode}
          </h1>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container-lowest/90 border border-outline-variant/60 text-on-surface text-[12px] font-semibold hover:bg-surface-container transition-all disabled:opacity-40 cursor-pointer"
            disabled={activeScriptIndex === 0}
            onClick={handlePrevScript}
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            Prev Script
          </button>
          <span className="px-3 py-2 text-[12px] font-semibold text-on-surface-variant tabular-nums">
            {script.scriptNumber} of 32
          </span>
          <button
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container-lowest/90 border border-outline-variant/60 text-on-surface text-[12px] font-semibold hover:bg-surface-container transition-all disabled:opacity-40 cursor-pointer"
            disabled={activeScriptIndex === scripts.length - 1}
            onClick={handleNextScript}
            type="button"
          >
            Next Script
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Split-Screen Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT PANE: De-Identified Student Report Viewer (7 cols) */}
        <section className="xl:col-span-7 glass-card rounded-xl overflow-hidden flex flex-col">
          {/* Blind Marking Strip */}
          <div className="px-4 py-2.5 bg-primary-container text-on-primary flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim">
                visibility_off
              </span>
              <span className="text-[12px] font-semibold">
                De-Identified Report Viewer — Coversheet, Name &amp; Student ID Stripped
              </span>
            </div>
            <span className="text-[11px] font-semibold text-inverse-primary">
              {script.shaShort}
            </span>
          </div>

          {/* Viewer Toolbar */}
          <div className="px-4 py-2.5 bg-surface-container-low/80 border-b border-outline-variant/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                aria-label="Previous page"
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant disabled:opacity-40 cursor-pointer"
                disabled={docPage === 1}
                onClick={() => setDocPage((p) => Math.max(1, p - 1))}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              </button>
              <span className="text-[12px] font-semibold text-on-surface tabular-nums">
                Page {docPage} of 3
              </span>
              <button
                aria-label="Next page"
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant disabled:opacity-40 cursor-pointer"
                disabled={docPage === 3}
                onClick={() => setDocPage((p) => Math.min(3, p + 1))}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed/70 text-on-tertiary-fixed text-[11px] font-semibold hover:bg-tertiary-fixed cursor-pointer"
                onClick={() => setDocPage(1)}
                type="button"
              >
                <span className="material-symbols-outlined text-[14px]">ink_highlighter</span>
                3 Evidence Quotes Highlighted
              </button>
            </div>
          </div>

          {/* Document Canvas */}
          <div className="p-4 sm:p-6 bg-surface-container/60 max-h-[760px] overflow-y-auto space-y-6">
            {docPage === 1 && (
              <article className="bg-surface-container-lowest rounded-lg border border-outline-variant/50 shadow-sm p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-outline-variant/40 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold text-on-surface-variant">
                      BMB23303 BIOMEDICAL INSTRUMENTATION · LAB 1
                    </p>
                    <h2 className="font-display text-[18px] font-semibold text-on-surface mt-1">
                      {script.reportTitle}
                    </h2>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-surface-container text-on-surface-variant shrink-0">
                    Redacted Copy
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[16px] font-semibold text-on-surface">
                    1.0 Introduction &amp; Device Identification (Task 1)
                  </h3>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed">
                    Biomedical equipment in clinical environments requires routine preventive
                    maintenance and electrical safety verification. In this laboratory session,
                    three primary diagnostic and therapeutic devices were inspected at{' '}
                    {script.bench}:
                  </p>
                  <div className="p-3 rounded-lg bg-tertiary-fixed/50 border-l-4 border-on-tertiary-container">
                    <p className="text-[14px] text-on-surface">
                      <span className="text-[11px] font-semibold text-on-tertiary-fixed-variant block mb-1">
                        EVIDENCE QUOTE · TASK 1 (IDENTIFY MEDICAL DEVICES)
                      </span>
                      &ldquo;{script.devicesText}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[16px] font-semibold text-on-surface">
                    2.0 Equipment Operation &amp; Performance Test (Task 2)
                  </h3>
                  <p className="text-[14px] text-on-surface-variant leading-relaxed">
                    Following standard operating procedures, simulated physiological signals were
                    routed through the clinical patient monitor and verified against IEC 60601
                    performance limits.
                  </p>
                  <div className="p-3 rounded-lg bg-primary-fixed/60 border-l-4 border-primary-container">
                    <p className="text-[14px] text-on-surface">
                      <span className="text-[11px] font-semibold text-on-primary-fixed-variant block mb-1">
                        EVIDENCE QUOTE · TASK 2 (OPERATE EQUIPMENT &amp; PERFORMANCE TEST)
                      </span>
                      &ldquo;{script.ecgText}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[16px] font-semibold text-on-surface">
                    3.0 Conclusion &amp; References (Task 3)
                  </h3>
                  <div className="p-3 rounded-lg bg-secondary-fixed/50 border-l-4 border-secondary">
                    <p className="text-[14px] text-on-surface">
                      <span className="text-[11px] font-semibold text-on-secondary-fixed-variant block mb-1">
                        EVIDENCE QUOTE · TASK 3 (CONCLUSION &amp; REFERENCES)
                      </span>
                      &ldquo;{script.conclusionText}&rdquo;
                    </p>
                  </div>
                </div>
              </article>
            )}

            {docPage === 2 && (
              <article className="bg-surface-container-lowest rounded-lg border border-outline-variant/50 shadow-sm p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-outline-variant/40 pb-4">
                  <h3 className="text-[16px] font-semibold text-on-surface">
                    Appendix A: Performance Test Data Table
                  </h3>
                  <span className="text-[11px] font-semibold text-on-surface-variant">Page 2</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-outline-variant/60 text-on-surface-variant text-[12px] font-semibold">
                        <th className="py-2.5 pr-4">Parameter</th>
                        <th className="py-2.5 pr-4">Simulator Setpoint</th>
                        <th className="py-2.5 pr-4">Measured Value</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/30 text-[13px] tabular-nums">
                      {script.appendixData.map((row) => (
                        <tr key={row.parameter}>
                          <td className="py-2.5 pr-4 text-on-surface">{row.parameter}</td>
                          <td className="py-2.5 pr-4">{row.setpoint}</td>
                          <td className="py-2.5 pr-4">{row.measured}</td>
                          <td className="py-2.5 text-[11px] font-semibold text-on-primary-fixed-variant">
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            )}

            {docPage === 3 && (
              <article className="bg-surface-container-lowest rounded-lg border border-outline-variant/50 shadow-sm p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between border-b border-outline-variant/40 pb-4">
                  <h3 className="text-[16px] font-semibold text-on-surface">
                    Appendix B: Electrical Safety Checklist
                  </h3>
                  <span className="text-[11px] font-semibold text-on-surface-variant">Page 3</span>
                </div>
                <p className="text-[14px] text-on-surface-variant leading-relaxed">
                  Visual inspection of power cord, strain relief, and fuse rating completed prior to
                  energizing equipment. Ground bond resistance measured at{' '}
                  <strong className="text-on-surface tabular-nums">{script.groundBond}</strong>.
                </p>
              </article>
            )}
          </div>
        </section>

        {/* RIGHT PANE: Marking & Feedback Panel (5 cols) */}
        <section className="xl:col-span-5 space-y-4">
          {/* 1) Criterion-Based Scoring Card */}
          <div className="glass-card rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-semibold text-on-surface">Criterion-Based Scoring</h2>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant tabular-nums">
                Weightage: 15.0%
              </span>
            </div>

            {/* Task 1 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-[12px] font-semibold text-on-surface" htmlFor="t1-num">
                  Task 1: Identify medical devices
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    className="w-16 px-2 py-1 text-right rounded-lg border border-outline-variant bg-surface-container-lowest/90 text-[12px] font-semibold tabular-nums focus:ring-2 focus:ring-tertiary-fixed-dim focus:outline-none"
                    id="t1-num"
                    max={30}
                    min={0}
                    onChange={(e) => handleScoreChange('t1', 30, parseInt(e.target.value, 10))}
                    type="number"
                    value={script.t1}
                  />
                  <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                    / 30
                  </span>
                </div>
              </div>
              <input
                className="w-full h-2 bg-surface-container-high rounded-lg cursor-pointer accent-primary-container"
                max={30}
                min={0}
                onChange={(e) => handleScoreChange('t1', 30, parseInt(e.target.value, 10))}
                type="range"
                value={script.t1}
              />
            </div>

            {/* Task 2 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-[12px] font-semibold text-on-surface" htmlFor="t2-num">
                  Task 2: Operate equipment &amp; conduct performance test
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    className="w-16 px-2 py-1 text-right rounded-lg border border-outline-variant bg-surface-container-lowest/90 text-[12px] font-semibold tabular-nums focus:ring-2 focus:ring-tertiary-fixed-dim focus:outline-none"
                    id="t2-num"
                    max={45}
                    min={0}
                    onChange={(e) => handleScoreChange('t2', 45, parseInt(e.target.value, 10))}
                    type="number"
                    value={script.t2}
                  />
                  <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                    / 45
                  </span>
                </div>
              </div>
              <input
                className="w-full h-2 bg-surface-container-high rounded-lg cursor-pointer accent-primary-container"
                max={45}
                min={0}
                onChange={(e) => handleScoreChange('t2', 45, parseInt(e.target.value, 10))}
                type="range"
                value={script.t2}
              />
            </div>

            {/* Task 3 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-[12px] font-semibold text-on-surface" htmlFor="t3-num">
                  Task 3: Conclusion &amp; references
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    className="w-16 px-2 py-1 text-right rounded-lg border border-outline-variant bg-surface-container-lowest/90 text-[12px] font-semibold tabular-nums focus:ring-2 focus:ring-tertiary-fixed-dim focus:outline-none"
                    id="t3-num"
                    max={25}
                    min={0}
                    onChange={(e) => handleScoreChange('t3', 25, parseInt(e.target.value, 10))}
                    type="number"
                    value={script.t3}
                  />
                  <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                    / 25
                  </span>
                </div>
              </div>
              <input
                className="w-full h-2 bg-surface-container-high rounded-lg cursor-pointer accent-primary-container"
                max={25}
                min={0}
                onChange={(e) => handleScoreChange('t3', 25, parseInt(e.target.value, 10))}
                type="range"
                value={script.t3}
              />
            </div>

            {/* Computed Totals */}
            <div className="pt-4 border-t border-outline-variant/40 grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 rounded-lg bg-surface-container-low">
                <p className="text-[11px] font-semibold text-on-surface-variant">Raw</p>
                <p className="text-[16px] font-semibold text-on-surface tabular-nums mt-0.5">
                  {rawScore}/100
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface-container-low">
                <p className="text-[11px] font-semibold text-on-surface-variant">Late Penalty</p>
                <p className="text-[16px] font-semibold text-on-surface tabular-nums mt-0.5">
                  {script.latePenalty > 0 ? `-${script.latePenalty}` : '0'}
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-primary-fixed/70">
                <p className="text-[11px] font-semibold text-on-primary-fixed-variant">Weighted</p>
                <p className="text-[16px] font-semibold text-on-primary-fixed tabular-nums mt-0.5">
                  {weightedScore} / 15.0
                </p>
              </div>
            </div>
          </div>

          {/* 2) Mandatory Practical Observation */}
          <div className="glass-card rounded-xl p-5 space-y-3 border-l-4 border-secondary">
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">
                engineering
              </span>
              <div>
                <h3 className="text-[16px] font-semibold text-on-surface">
                  Mandatory Practical Observation (CLO2, P3)
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-0.5">
                  A text report cannot prove physical device operation. Lecturer must confirm in-lab
                  psychomotor execution.
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <label className="flex items-start gap-3 p-2.5 rounded-lg bg-surface-container-low/80 cursor-pointer hover:bg-surface-container transition-colors">
                <input
                  checked={script.obs1}
                  className="mt-0.5 rounded border-outline text-primary-container focus:ring-tertiary-fixed-dim"
                  onChange={(e) => updateActiveScript({ obs1: e.target.checked })}
                  type="checkbox"
                />
                <span className="text-[13px] text-on-surface">
                  Observed physical connection of Fluke ProSim 8 &amp; MP30 monitor without safety
                  violations.
                </span>
              </label>
              <label className="flex items-start gap-3 p-2.5 rounded-lg bg-surface-container-low/80 cursor-pointer hover:bg-surface-container transition-colors">
                <input
                  checked={script.obs2}
                  className="mt-0.5 rounded border-outline text-primary-container focus:ring-tertiary-fixed-dim"
                  onChange={(e) => updateActiveScript({ obs2: e.target.checked })}
                  type="checkbox"
                />
                <span className="text-[13px] text-on-surface">
                  Verified student independently operated defibrillator &amp; simulator controls
                  (CLO2, P3).
                </span>
              </label>
            </div>
          </div>

          {/* 3) AI Evidence Check Notes */}
          <div className="glass-card rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-on-primary-fixed-variant text-[20px]">
                  auto_awesome
                </span>
                <h3 className="text-[16px] font-semibold text-on-surface">
                  AI Evidence Check Notes
                </h3>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant whitespace-nowrap">
                Suggestion only — lecturer confirms
              </span>
            </div>

            <div className="space-y-2.5">
              {script.aiNotes.map((note) => (
                <div
                  key={note.task}
                  className="p-3 rounded-lg bg-surface-container-low/80 border border-outline-variant/40"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-semibold text-on-surface">{note.task}</span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        note.badge === 'Found'
                          ? 'bg-primary-fixed text-on-primary-fixed'
                          : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                      }`}
                    >
                      {note.badge}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant italic">{note.quote}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4) Editable Feedback Draft & Actions */}
          <div className="glass-card rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-[16px] font-semibold text-on-surface" htmlFor="feedback-draft">
                Feedback Draft
              </label>
              <span className="text-[11px] font-semibold text-on-surface-variant">{saveStatus}</span>
            </div>

            <textarea
              className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest/90 p-3 text-[14px] text-on-surface focus:ring-2 focus:ring-tertiary-fixed-dim focus:outline-none"
              id="feedback-draft"
              onChange={(e) => {
                updateActiveScript({ feedback: e.target.value });
                setSaveStatus('Auto-saved');
              }}
              rows={3}
              value={script.feedback}
            />

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                className="px-4 py-2.5 rounded-lg bg-surface-container-lowest/90 border border-outline-variant text-on-surface text-[12px] font-semibold hover:bg-surface-container active:scale-95 transition-all cursor-pointer"
                onClick={() => {
                  setSaveStatus('Draft saved just now');
                  showToast(`Feedback draft saved for ${script.scriptCode}.`);
                }}
                type="button"
              >
                Save Draft
              </button>
              <button
                className="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-[12px] font-semibold hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                onClick={() => {
                  confirmActiveScript();
                  setSaveStatus('Confirmed & Marked');
                }}
                type="button"
              >
                Confirm &amp; Mark
              </button>
              <button
                className="px-4 py-2.5 rounded-lg bg-secondary-container text-on-secondary text-[12px] font-semibold hover:opacity-90 active:scale-95 transition-all ml-auto cursor-pointer"
                onClick={handleExportEcitieCsv}
                type="button"
              >
                Release Marks / Export ECITIE CSV
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
