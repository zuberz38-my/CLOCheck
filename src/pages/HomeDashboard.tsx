import React, { useState } from 'react';
import { useCloCheck } from '../context/CloCheckContext';
import { AssessmentStatus } from '../data/courseData';

function renderAssessmentStatusBadge(status: AssessmentStatus) {
  switch (status) {
    case 'Pending Validation':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-[11px] font-semibold whitespace-nowrap">
          <span className="material-symbols-outlined text-[14px]">gpp_maybe</span>
          <span>Pending Validation</span>
        </span>
      );
    case 'Released':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-pass text-[11px] font-semibold whitespace-nowrap">
          <span className="material-symbols-outlined text-[14px]">check_circle</span>
          <span>Released</span>
        </span>
      );
    case 'External':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold whitespace-nowrap">
          <span className="material-symbols-outlined text-[14px]">verified_user</span>
          <span>External</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-semibold whitespace-nowrap">
          <span className="material-symbols-outlined text-[14px]">hourglass_empty</span>
          <span>Awaiting Brief</span>
        </span>
      );
  }
}

export const HomeDashboard: React.FC = () => {
  const {
    setActivePage,
    assessments,
    instrument,
    pendingSubmissionsCount,
    auditLog,
    addAuditLog,
    showToast,
  } = useCloCheck();

  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const openFailCount = instrument.rules.filter((r) => r.status === 'fail').length;

  const handleExportAuditPack = () => {
    const pack = {
      course: 'BMB23303 — Introduction to Medical Devices and System',
      semester: 'Oct 2026 Semester',
      exportedAt: new Date().toISOString(),
      assessments,
      openInstrumentFails: openFailCount,
      pendingSubmissions: pendingSubmissionsCount,
      auditTrail: auditLog,
    };
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BMB23303_Audit_Pack_Oct2026.json';
    a.click();
    URL.revokeObjectURL(url);
    addAuditLog({
      title: 'Audit Pack Exported',
      detail: 'Downloaded BMB23303_Audit_Pack_Oct2026.json',
      tone: 'primary',
      icon: 'download',
    });
    showToast('Audit Pack exported (BMB23303_Audit_Pack_Oct2026.json).');
  };

  return (
    <div className="max-w-[1440px] mx-auto p-4 md:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold tracking-wide text-secondary">
            BMB23303 • Introduction to Medical Devices and System
          </p>
          <h1 className="font-display text-[28px] md:text-[36px] leading-[36px] md:leading-[44px] tracking-[-0.02em] font-bold text-on-surface mt-1">
            Course Leader Dashboard
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-card text-[14px] font-medium text-on-surface hover:bg-surface-container transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
            onClick={handleExportAuditPack}
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Export Audit Pack</span>
          </button>
          <button
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-[14px] font-medium hover:opacity-95 transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
            onClick={() => setActivePage('instrument')}
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">add_task</span>
            <span>New Instrument Check</span>
          </button>
        </div>
      </div>

      {/* Top Banner: Current Week & APC Milestone Alert */}
      <section className="glass-card rounded-xl p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">calendar_today</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold tabular-nums">
                  Current Week: Week 8 (7–13 Dec 2026)
                </span>
                <span className="text-[12px] font-semibold text-on-surface-variant">
                  Oct 2026 Semester
                </span>
              </div>
              <h2 className="font-display text-[18px] leading-[26px] font-semibold text-on-surface mt-2">
                Topic 3.3 Infusion pump, syringe pump, anaesthetic machine
              </h2>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-4 rounded-xl bg-secondary-fixed/70 border border-secondary/20 flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5">
                notification_important
              </span>
              <div>
                <p className="text-[12px] font-semibold text-on-secondary-fixed">
                  APC Milestone Alert
                </p>
                <p className="text-[14px] leading-[20px] text-on-secondary-fixed-variant mt-0.5">
                  Quiz &amp; Lab 1 Mark Release in ECITIE due this week (7–13 Dec 2026).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Frosted Glass KPI / Action Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: To-Check Briefs */}
        <article className="glass-card rounded-xl p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[12px] font-semibold text-on-surface-variant">To-Check Briefs</p>
              <p className="font-display text-[28px] leading-[36px] font-bold text-on-surface mt-1 tabular-nums">
                {openFailCount}
              </p>
            </div>
            {openFailCount > 0 ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-[11px] font-semibold whitespace-nowrap">
                <span className="material-symbols-outlined text-[14px]">error</span>
                <span>{openFailCount} Open Fail</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-pass text-[11px] font-semibold whitespace-nowrap">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                <span>Verified</span>
              </span>
            )}
          </div>
          <p className="text-[13px] leading-[18px] text-on-surface-variant">
            {openFailCount > 0
              ? 'Lab 1 IC-09 PC/HOS validation blank'
              : 'Lab 1 brief validation resolved'}
          </p>
          <button
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-secondary hover:underline cursor-pointer text-left"
            onClick={() => setActivePage('instrument')}
            type="button"
          >
            <span>Resolve in Instrument Check</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </article>

        {/* Card 2: To-Mark Submissions */}
        <article className="glass-card rounded-xl p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[12px] font-semibold text-on-surface-variant">
                To-Mark Submissions
              </p>
              <p className="font-display text-[28px] leading-[36px] font-bold text-on-surface mt-1 tabular-nums">
                {pendingSubmissionsCount}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-semibold whitespace-nowrap">
              <span className="material-symbols-outlined text-[14px]">pending_actions</span>
              <span>Pending</span>
            </span>
          </div>
          <p className="text-[13px] leading-[18px] text-on-surface-variant">
            {pendingSubmissionsCount} Lab 1 reports pending
          </p>
          <button
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-secondary hover:underline cursor-pointer text-left"
            onClick={() => setActivePage('marking')}
            type="button"
          >
            <span>Open Marking Studio</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </article>

        {/* Card 3: Overdue Releases */}
        <article className="glass-card rounded-xl p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[12px] font-semibold text-on-surface-variant">Overdue Releases</p>
              <p className="font-display text-[28px] leading-[36px] font-bold text-on-surface mt-1 tabular-nums">
                0
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold whitespace-nowrap">
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              <span>On-Time</span>
            </span>
          </div>
          <p className="text-[13px] leading-[18px] text-on-surface-variant">
            0 overdue, 2 due W8
          </p>
          <button
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-secondary hover:underline cursor-pointer text-left"
            onClick={() => setActivePage('timeline')}
            type="button"
          >
            <span>View ECITIE Schedule</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </article>

        {/* Card 4: Upcoming APC Milestones */}
        <article className="glass-card rounded-xl p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[12px] font-semibold text-on-surface-variant">
                Upcoming APC Milestones
              </p>
              <p className="font-display text-[28px] leading-[36px] font-bold text-on-surface mt-1 tabular-nums">
                W9
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-semibold whitespace-nowrap">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>7-Day Reminder</span>
            </span>
          </div>
          <p className="text-[13px] leading-[18px] text-on-surface-variant">
            Lab 2 conduct W9: 14–20 Dec 2026
          </p>
          <button
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-secondary hover:underline cursor-pointer text-left"
            onClick={() => setActivePage('timeline')}
            type="button"
          >
            <span>View Timeline &amp; Course Map</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </article>
      </section>

      {/* Bottom Grid: Assessment Status Overview Table + Compact Recent Audit Log Panel */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Assessment Status Overview Table (8 cols) */}
        <div className="xl:col-span-8 glass-card rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-[22px] leading-[30px] font-semibold text-on-surface">
                Assessment Status Overview
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                BMB23303 weightage, CLO mapping, and brief validation status
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-[12px] font-semibold tabular-nums self-start sm:self-auto">
              Total Weightage: 100%
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50 text-on-surface-variant text-[12px] font-semibold">
                  <th className="py-3 pr-4">Assessment</th>
                  <th className="py-3 px-4">Weightage</th>
                  <th className="py-3 px-4">CLO</th>
                  <th className="py-3 px-4">Target Week</th>
                  <th className="py-3 pl-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 text-[14px]">
                {assessments.map((row) => (
                  <tr
                    key={row.code}
                    className="hover:bg-surface-container-low/70 transition-colors cursor-pointer"
                    onClick={() =>
                      setActivePage(row.code === 'LAB1' ? 'instrument' : 'timeline')
                    }
                  >
                    <td className="py-3.5 pr-4 font-semibold text-on-surface">{row.code}</td>
                    <td className="py-3.5 px-4 tabular-nums">{row.weightage}%</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface text-[11px] font-semibold">
                        {row.clo}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 tabular-nums">{row.targetWeek}</td>
                    <td className="py-3.5 pl-4">{renderAssessmentStatusBadge(row.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compact Recent Audit Log Panel (4 cols) */}
        <div className="xl:col-span-4 glass-card rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-[22px] leading-[30px] font-semibold text-on-surface">
                Recent Audit Log
              </h2>
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                history
              </span>
            </div>

            <div className="space-y-4">
              {auditLog.slice(0, 3).map((item, idx) => {
                const iconBg =
                  item.tone === 'error'
                    ? 'bg-error-container text-on-error-container'
                    : item.tone === 'secondary'
                    ? 'bg-secondary-fixed text-on-secondary-fixed'
                    : 'bg-primary-fixed text-on-primary-fixed';
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 ${
                      idx < 2 ? 'pb-3.5 border-b border-outline-variant/30' : ''
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-on-surface">{item.title}</p>
                      <p className="text-[13px] text-on-surface-variant mt-0.5">{item.detail}</p>
                      <p className="text-[11px] font-semibold text-outline mt-1 tabular-nums">
                        {item.timestamp}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            className="mt-4 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-[12px] font-semibold text-on-surface transition-colors cursor-pointer"
            onClick={() => setAuditModalOpen(true)}
            type="button"
          >
            <span>View Full Audit Trail</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Full Audit Trail Modal */}
      {auditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-container/40 backdrop-blur-xs">
          <div className="glass-elevated rounded-xl max-w-xl w-full p-6 border border-outline-variant/60 space-y-4 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-outline-variant/40">
              <div>
                <h3 className="font-display text-[18px] font-bold text-on-surface">
                  BMB23303 Full Audit Trail
                </h3>
                <p className="text-[12px] text-on-surface-variant">
                  Immutable event log for Oct 2026 Semester
                </p>
              </div>
              <button
                aria-label="Close audit trail"
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
                onClick={() => setAuditModalOpen(false)}
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="overflow-y-auto space-y-3 pr-1">
              {auditLog.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-start gap-3"
                >
                  <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-semibold text-on-surface">{item.title}</p>
                      <span className="text-[11px] text-outline tabular-nums whitespace-nowrap">
                        {item.timestamp}
                      </span>
                    </div>
                    <p className="text-[13px] text-on-surface-variant mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
