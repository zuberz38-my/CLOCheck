import React, { useState } from 'react';
import { useCloCheck } from '../context/CloCheckContext';

const APPROVAL_STEPS = [
  'Draft',
  'Checked',
  'Pending Verification',
  'Pending Validation',
  'Approved',
  'Released',
];

export const InstrumentCheck: React.FC = () => {
  const {
    instrument,
    updateInstrumentFields,
    rerunInstrumentCheck,
    releaseInstrumentBrief,
    saveInstrumentDraft,
  } = useCloCheck();

  const [zoom, setZoom] = useState(100);
  const [filter, setFilter] = useState<'all' | 'issues'>('all');
  const [releaseFeedback, setReleaseFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const failCount = instrument.rules.filter((r) => r.status === 'fail').length;
  const warningCount = instrument.rules.filter((r) => r.status === 'warning').length;
  const passCount = instrument.rules.filter((r) => r.status === 'pass').length;
  const issuesCount = failCount + warningCount;

  const visibleRules =
    filter === 'all'
      ? instrument.rules
      : instrument.rules.filter((r) => r.status !== 'pass');

  const handleRelease = () => {
    const res = releaseInstrumentBrief();
    setReleaseFeedback(res);
  };

  return (
    <div className="max-w-[1440px] mx-auto p-4 sm:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[12px] font-semibold text-on-surface-variant mb-1">
            <span>BMB23303</span>
            <span>/</span>
            <span>Instrument Check</span>
            <span>/</span>
            <span className="text-on-surface">Laboratory 1 Assessment Brief</span>
          </div>
          <h1 className="font-display text-[22px] leading-[30px] font-semibold text-on-surface">
            Laboratory 1 Assessment Brief — Instrument Check
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold badge-fail">
            <span className="material-symbols-outlined text-[14px]">error</span>
            <span>{failCount} Fail</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold badge-warning">
            <span className="material-symbols-outlined text-[14px]">warning</span>
            <span>{warningCount} Warnings</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold badge-pass">
            <span className="material-symbols-outlined text-[14px]">check_circle</span>
            <span>{passCount} Pass</span>
          </span>
          <button
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-[12px] font-semibold hover:opacity-90 active:scale-95 transition-all duration-200 cursor-pointer"
            onClick={() => {
              rerunInstrumentCheck();
              setReleaseFeedback(null);
            }}
            type="button"
          >
            <span className="material-symbols-outlined text-[16px]">refresh</span>
            <span>Re-run Check</span>
          </button>
        </div>
      </div>

      {/* Split-Screen Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Pane: Frosted-Glass Document Viewer (5 cols on xl) */}
        <section className="xl:col-span-5 glass-card rounded-xl overflow-hidden flex flex-col">
          {/* Document Toolbar */}
          <div className="flex items-center justify-between px-4 py-3 bg-surface-container-low/70 border-b border-outline-variant/40">
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                description
              </span>
              <span className="text-[12px] font-semibold text-on-surface truncate">
                BMB23303_Lab1_Brief_Oct2026.pdf
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                aria-label="Zoom out"
                className="p-1 rounded hover:bg-surface-container text-on-surface-variant disabled:opacity-40 cursor-pointer"
                disabled={zoom <= 80}
                onClick={() => setZoom((z) => Math.max(80, z - 10))}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">zoom_out</span>
              </button>
              <span className="text-[11px] font-semibold text-on-surface-variant tabular-nums px-1">
                {zoom}%
              </span>
              <button
                aria-label="Zoom in"
                className="p-1 rounded hover:bg-surface-container text-on-surface-variant disabled:opacity-40 cursor-pointer"
                disabled={zoom >= 120}
                onClick={() => setZoom((z) => Math.min(120, z + 10))}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">zoom_in</span>
              </button>
            </div>
          </div>

          {/* Document Body */}
          <div className="overflow-auto bg-surface-container-lowest/60">
            <div
              className="p-6 space-y-5 transition-transform origin-top-left duration-200"
              style={{ transform: `scale(${zoom / 100})` }}
            >
              {/* UniKL BMI Document Header */}
              <div className="border-b border-outline-variant/50 pb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                    Universiti Kuala Lumpur British Malaysian Institute
                  </p>
                  <h2 className="font-display text-[18px] font-semibold text-on-surface mt-1">
                    Laboratory 1 Assessment Brief
                  </h2>
                  <p className="text-[13px] text-on-surface-variant mt-0.5">
                    BMB23303 — Biomedical Instrumentation
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold shrink-0">
                  15% Weight
                </span>
              </div>

              {/* Key Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-lg bg-surface-container-low/80 border border-outline-variant/40">
                <div>
                  <div className="text-[11px] font-semibold text-on-surface-variant">Target CLO</div>
                  <div className="text-[14px] font-medium text-on-surface mt-0.5">
                    CLO2 (Practical &amp; Analysis)
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-on-surface-variant">
                    Assessment Window
                  </div>
                  <div className="text-[14px] font-medium text-on-surface mt-0.5 tabular-nums">
                    16–28 Nov 2026
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-on-surface-variant">
                    Coversheet Deadline
                  </div>
                  <div className="text-[14px] font-medium text-on-surface mt-0.5 tabular-nums">
                    20 Nov 2026, 17:00
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-on-surface-variant">
                    Total Marks
                  </div>
                  <div className="text-[14px] font-medium text-on-surface mt-0.5 tabular-nums">
                    100 Marks (15%)
                  </div>
                </div>
              </div>

              {/* Tasks 1-3 Breakdown */}
              <div>
                <h3 className="text-[12px] font-semibold text-on-surface mb-2.5">
                  Assessment Tasks &amp; Mark Distribution
                </h3>
                <div className="border border-outline-variant/50 rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low border-b border-outline-variant/50">
                        <th className="py-2 px-3 text-[11px] font-semibold text-on-surface-variant">
                          Task
                        </th>
                        <th className="py-2 px-3 text-[11px] font-semibold text-on-surface-variant">
                          Description
                        </th>
                        <th className="py-2 px-3 text-[11px] font-semibold text-on-surface-variant text-right">
                          Marks
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/40 text-[13px]">
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-on-surface">Task 1</td>
                        <td className="py-2.5 px-3 text-on-surface-variant">
                          Identify medical devices
                        </td>
                        <td className="py-2.5 px-3 text-right font-medium text-on-surface tabular-nums">
                          30
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-on-surface">Task 2</td>
                        <td className="py-2.5 px-3 text-on-surface-variant">
                          Operate equipment &amp; performance test
                        </td>
                        <td className="py-2.5 px-3 text-right font-medium text-on-surface tabular-nums">
                          45
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-3 font-medium text-on-surface">Task 3</td>
                        <td className="py-2.5 px-3 text-on-surface-variant">
                          Conclusion &amp; references
                        </td>
                        <td className="py-2.5 px-3 text-right font-medium text-on-surface tabular-nums">
                          25
                        </td>
                      </tr>
                    </tbody>
                    <tfoot>
                      <tr className="bg-surface-container-low/70 border-t border-outline-variant/50 text-[12px] font-semibold">
                        <td className="py-2 px-3 text-on-surface" colSpan={2}>
                          Total
                        </td>
                        <td className="py-2 px-3 text-right text-on-surface tabular-nums">100</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Document Sign-off Box */}
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                <div className="p-2.5 rounded-lg border border-outline-variant/50 bg-surface-container-low/50">
                  <div className="text-[11px] font-semibold text-on-surface-variant">Prepared by</div>
                  <div className="text-[13px] text-on-surface mt-1">Dr. Ahmad Razak</div>
                </div>
                <div className="p-2.5 rounded-lg border border-outline-variant/50 bg-surface-container-low/50">
                  <div className="text-[11px] font-semibold text-on-surface-variant">QSC / AQAC</div>
                  <div
                    className={`text-[13px] mt-1 ${
                      instrument.qscVerifier.trim()
                        ? 'text-on-surface font-medium'
                        : 'text-on-surface-variant italic'
                    }`}
                  >
                    {instrument.qscVerifier.trim() || 'Pending'}
                  </div>
                </div>
                <div
                  className={`p-2.5 rounded-lg border ${
                    instrument.pcValidator.trim()
                      ? 'border-outline-variant/50 bg-surface-container-low/50'
                      : 'border-error/40 bg-error-container/30'
                  }`}
                >
                  <div
                    className={`text-[11px] font-semibold ${
                      instrument.pcValidator.trim() ? 'text-on-surface-variant' : 'text-error'
                    }`}
                  >
                    PC / HOS Validation
                  </div>
                  <div
                    className={`text-[13px] mt-1 font-medium ${
                      instrument.pcValidator.trim() ? 'text-on-surface' : 'text-error'
                    }`}
                  >
                    {instrument.pcValidator.trim() || '[ Blank ]'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Pane: Compliance Checklist, AI Review & Approval Workflow (7 cols on xl) */}
        <div className="xl:col-span-7 space-y-6">
          {/* Traffic-Light Compliance Checklist */}
          <section className="glass-card rounded-xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-semibold text-on-surface">
                  Deterministic Compliance Checklist
                </h2>
                <p className="text-[13px] text-on-surface-variant">
                  Automated rule verification against UniKL BMI &amp; EAC/ETAC standards (IC-01 to
                  IC-09)
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                    filter === 'all'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                  onClick={() => setFilter('all')}
                  type="button"
                >
                  All ({instrument.rules.length})
                </button>
                <button
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                    filter === 'issues'
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                  onClick={() => setFilter('issues')}
                  type="button"
                >
                  Issues ({issuesCount})
                </button>
              </div>
            </div>

            <div className="divide-y divide-outline-variant/40">
              {visibleRules.map((rule) => (
                <div key={rule.id} className="py-3 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={`text-[12px] font-semibold tabular-nums w-12 shrink-0 pt-0.5 ${
                        rule.status === 'fail' ? 'text-error' : 'text-on-surface-variant'
                      }`}
                    >
                      {rule.id}
                    </span>
                    <div>
                      <div className="text-[14px] font-medium text-on-surface">{rule.title}</div>
                      <div
                        className={`text-[13px] ${
                          rule.status === 'fail' ? 'text-error' : 'text-on-surface-variant'
                        }`}
                      >
                        {rule.detail}
                      </div>
                    </div>
                  </div>

                  {rule.status === 'pass' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold badge-pass shrink-0">
                      <span className="material-symbols-outlined text-[14px]">check_circle</span>
                      <span>Pass</span>
                    </span>
                  )}
                  {rule.status === 'warning' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold badge-warning shrink-0">
                      <span className="material-symbols-outlined text-[14px]">warning</span>
                      <span>Warning</span>
                    </span>
                  )}
                  {rule.status === 'fail' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold badge-fail shrink-0">
                      <span className="material-symbols-outlined text-[14px]">error</span>
                      <span>Fail</span>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* AI Alignment Review Card (Suggestive Only) */}
          <section className="glass-card rounded-xl p-5 border-l-4 border-secondary-container">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  auto_awesome
                </span>
                <h2 className="text-[16px] font-semibold text-on-surface">AI Alignment Review</h2>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold whitespace-nowrap">
                Suggestive Only
              </span>
            </div>
            <p className="mt-2.5 text-[13px] text-on-surface-variant leading-relaxed">
              Task 2 (
              <span className="font-medium text-on-surface">
                Operate equipment &amp; performance test — 45 marks
              </span>
              ) strongly aligns with <span className="font-medium text-on-surface">CLO2</span>{' '}
              psychomotor and analytical outcomes. Consider clarifying whether the 20 Nov 17:00
              coversheet deadline applies to Task 1 pre-lab or the full report to resolve the IC-08
              date ambiguity.
            </p>
          </section>

          {/* Approval Workflow Stepper & Sign-Off */}
          <section className="glass-card rounded-xl p-6 space-y-6">
            <div>
              <h2 className="text-[16px] font-semibold text-on-surface">Approval Workflow</h2>
              <p className="text-[13px] text-on-surface-variant">
                Track verification, validation, and release status
              </p>
            </div>

            {/* Stepper */}
            <div className="overflow-x-auto pb-2">
              <ol className="flex items-center min-w-[600px] justify-between">
                {APPROVAL_STEPS.map((stepLabel, idx) => {
                  const stepNum = idx + 1;
                  const isCompleted = stepNum < instrument.approvalStep || instrument.released;
                  const isActive = stepNum === instrument.approvalStep && !instrument.released;
                  return (
                    <React.Fragment key={stepLabel}>
                      <li className="flex items-center gap-2 shrink-0">
                        {isCompleted ? (
                          <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-[11px] font-semibold">
                            <span className="material-symbols-outlined text-[14px]">check</span>
                          </span>
                        ) : isActive ? (
                          <span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary flex items-center justify-center text-[11px] font-semibold">
                            {stepNum}
                          </span>
                        ) : (
                          <span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-[11px] font-semibold">
                            {stepNum}
                          </span>
                        )}
                        <span
                          className={`text-[12px] whitespace-nowrap ${
                            isActive
                              ? 'text-secondary font-bold'
                              : isCompleted
                              ? 'text-on-surface font-semibold'
                              : 'text-on-surface-variant font-medium'
                          }`}
                        >
                          {stepLabel}
                        </span>
                      </li>
                      {idx < APPROVAL_STEPS.length - 1 && (
                        <li
                          className={`flex-1 h-0.5 mx-2 ${
                            isCompleted ? 'bg-primary-container' : 'bg-outline-variant'
                          }`}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </ol>
            </div>

            {/* Sign-Off Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-[12px] font-semibold text-on-surface mb-1.5"
                  htmlFor="qsc-verifier"
                >
                  QSC / AQAC Verifier
                </label>
                <input
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest/90 px-3 py-2 text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary"
                  id="qsc-verifier"
                  onChange={(e) => updateInstrumentFields({ qscVerifier: e.target.value })}
                  placeholder="Enter verifier name or staff ID"
                  type="text"
                  value={instrument.qscVerifier}
                />
              </div>
              <div>
                <label
                  className="block text-[12px] font-semibold text-on-surface mb-1.5"
                  htmlFor="pc-validator"
                >
                  PC / HOS Validator
                </label>
                <input
                  className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest/90 px-3 py-2 text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary"
                  id="pc-validator"
                  onChange={(e) => updateInstrumentFields({ pcValidator: e.target.value })}
                  placeholder="Pending PC/HOS sign-off"
                  type="text"
                  value={instrument.pcValidator}
                />
              </div>
            </div>

            {/* Course Leader Override Reason */}
            <div className="p-4 rounded-lg bg-error-container/30 border border-error/30 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  className="text-[12px] font-semibold text-on-surface"
                  htmlFor="override-reason"
                >
                  Course Leader Override Reason <span className="text-error">*</span>
                </label>
                <span className="text-[11px] font-semibold text-error">
                  {failCount > 0
                    ? 'Required to release with open Fail (IC-09)'
                    : 'No open Fail — optional'}
                </span>
              </div>
              <textarea
                className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest/90 px-3 py-2 text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary"
                id="override-reason"
                onChange={(e) => {
                  updateInstrumentFields({ overrideReason: e.target.value });
                  if (releaseFeedback) setReleaseFeedback(null);
                }}
                placeholder="Provide justification if releasing before PC/HOS validation box is completed..."
                rows={2}
                value={instrument.overrideReason}
              />
            </div>

            {/* Action Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest/80 text-on-surface text-[12px] font-semibold hover:bg-surface-container active:scale-95 transition-all duration-200 cursor-pointer"
                onClick={saveInstrumentDraft}
                type="button"
              >
                Save Draft
              </button>
              <button
                className="px-5 py-2 rounded-lg bg-secondary-container text-on-secondary text-[12px] font-semibold hover:opacity-90 active:scale-95 transition-all duration-200 cursor-pointer"
                onClick={handleRelease}
                type="button"
              >
                {instrument.released ? 'Brief Released ✓' : 'Release Assessment Brief'}
              </button>
            </div>

            {releaseFeedback && (
              <p
                className={`text-[13px] text-right font-medium ${
                  releaseFeedback.ok ? 'text-on-surface' : 'text-error'
                }`}
              >
                {releaseFeedback.message}
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
