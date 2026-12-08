import React, { useState } from 'react';
import { useCloCheck } from '../context/CloCheckContext';

export const CloAnalytics: React.FC = () => {
  const { students, showToast, addAuditLog } = useCloCheck();
  const [cohort, setCohort] = useState<'all' | 'A' | 'B'>('all');
  const [threshold, setThreshold] = useState<number>(50);

  const filtered = cohort === 'all' ? students : students.filter((s) => s.group === cohort);

  const clo1Avg = (filtered.reduce((acc, s) => acc + s.clo1, 0) / filtered.length).toFixed(1);
  const clo2Avg = (filtered.reduce((acc, s) => acc + s.clo2, 0) / filtered.length).toFixed(1);

  const atRiskCount = filtered.filter((s) => s.clo1 < threshold || s.clo2 < threshold).length;
  const passCount = filtered.length - atRiskCount;
  const passRate = Math.round((passCount / filtered.length) * 100);

  const getCellClass = (val: number | null) => {
    if (val === null) return 'bg-surface-container-low text-on-surface-variant';
    if (val < threshold) return 'bg-error-container text-on-error-container font-semibold';
    if (val >= 70) return 'bg-primary-fixed text-on-primary-fixed font-semibold';
    return 'bg-surface-container text-on-surface';
  };

  const handleExportCsv = () => {
    const header = 'StudentID,Name,Group,CLO1(50%),CLO2(30%),CLO3(20%),Status\n';
    const rows = filtered
      .map((s) => {
        const isBelow = s.clo1 < threshold || s.clo2 < threshold;
        return `${s.id},"${s.name}",Group ${s.group},${s.clo1}%,${s.clo2}%,--,${
          isBelow ? `Below ${threshold}%` : s.status
        }`;
      })
      .join('\n');

    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BMB23303_CLO_Attainment_${cohort === 'all' ? 'All_Groups' : `Group_${cohort}`}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    addAuditLog({
      title: 'CLO Analytics Exported',
      detail: `Exported CSV (${cohort === 'all' ? 'All Groups' : `Group ${cohort}`})`,
      tone: 'primary',
      icon: 'table_view',
    });
    showToast('CLO Analytics exported as CSV.');
  };

  const handleExportPdf = () => {
    window.print();
    showToast('CLO Analytics report prepared for PDF export.');
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Page Header & Top Filter Bar */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-on-surface-variant text-[12px] font-semibold mb-1">
              <span>BMB23303</span>
              <span>•</span>
              <span>Oct 2026 Semester</span>
            </div>
            <h1 className="font-display text-[28px] leading-[36px] tracking-[-0.015em] font-bold text-primary">
              CLO Attainment Analytics
            </h1>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-card text-on-surface text-[14px] font-medium hover:bg-surface-container transition-all duration-200 active:scale-95 cursor-pointer"
              onClick={handleExportCsv}
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">table_view</span>
              <span>Export CSV</span>
            </button>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-[14px] font-medium hover:bg-on-primary-fixed-variant transition-all duration-200 active:scale-95 shadow-sm cursor-pointer"
              onClick={handleExportPdf}
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
              <span>Export PDF</span>
            </button>
          </div>
        </div>

        {/* Frosted Filter Bar */}
        <div className="glass-card rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Cohort Selector */}
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-semibold text-on-surface-variant">Cohort:</span>
              <div
                aria-label="Cohort selector"
                className="inline-flex p-1 rounded-lg bg-surface-container-low border border-outline-variant/40"
                role="group"
              >
                {(
                  [
                    { id: 'all', label: 'All Groups' },
                    { id: 'A', label: 'Group A' },
                    { id: 'B', label: 'Group B' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    className={`px-3 py-1.5 rounded-md text-[12px] font-semibold transition-all cursor-pointer ${
                      cohort === item.id
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                    onClick={() => setCohort(item.id)}
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Attainment Threshold */}
            <div className="flex items-center gap-3 pl-0 lg:pl-4 lg:border-l border-outline-variant/40">
              <label
                className="text-[12px] font-semibold text-on-surface-variant whitespace-nowrap"
                htmlFor="threshold-slider"
              >
                Attainment Threshold:
              </label>
              <input
                className="w-28 accent-secondary-container cursor-pointer"
                id="threshold-slider"
                max={80}
                min={40}
                onChange={(e) => setThreshold(parseInt(e.target.value, 10))}
                step={5}
                type="range"
                value={threshold}
              />
              <span className="px-2.5 py-1 rounded-md bg-secondary-fixed text-on-secondary-fixed text-[12px] font-semibold tabular-nums">
                {threshold}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-on-surface-variant text-[13px]">
            <span className="material-symbols-outlined text-[18px] text-secondary">info</span>
            <span>Provisional data updates automatically as marks are finalized.</span>
          </div>
        </div>
      </section>

      {/* Three Frosted-Glass CLO Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* CLO1 Card */}
        <article className="glass-card rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-[18px] font-bold text-primary">CLO1</span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold tabular-nums">
                  50% Weight
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant mt-1">
                Engineering Knowledge &amp; Principles
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-semibold shrink-0">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>Provisional</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-[28px] font-bold text-primary tabular-nums">
              {clo1Avg}%
            </span>
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Quiz marked, Final pending
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
            <div
              className="h-full bg-primary-container rounded-full transition-all duration-300"
              style={{ width: `${clo1Avg}%` }}
            />
          </div>
        </article>

        {/* CLO2 Card */}
        <article className="glass-card rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-[18px] font-bold text-primary">CLO2</span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold tabular-nums">
                  30% Weight
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant mt-1">
                Laboratory Investigation &amp; Analysis
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-semibold shrink-0">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>Provisional</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-[28px] font-bold text-primary tabular-nums">
              {clo2Avg}%
            </span>
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Lab 1 marked, Lab 2 pending
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
            <div
              className="h-full bg-secondary-container rounded-full transition-all duration-300"
              style={{ width: `${clo2Avg}%` }}
            />
          </div>
        </article>

        {/* CLO3 Card */}
        <article className="glass-card rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-[18px] font-bold text-primary">CLO3</span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold tabular-nums">
                  20% Weight
                </span>
              </div>
              <p className="text-[13px] text-on-surface-variant mt-1">
                Design &amp; Technical Communication
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-semibold shrink-0">
              <span className="material-symbols-outlined text-[14px]">hourglass_empty</span>
              <span>Awaiting</span>
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-display text-[28px] font-bold text-on-surface-variant tabular-nums">
              --%
            </span>
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Awaiting Assignment
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
            <div className="h-full bg-outline-variant rounded-full" style={{ width: '0%' }} />
          </div>
        </article>
      </section>

      {/* Main Visualizations: Bento Grid */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* 1) Cohort CLO Attainment Bar Chart */}
        <div className="xl:col-span-5 glass-card rounded-xl p-6 flex flex-col justify-between space-y-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-[18px] font-semibold text-primary">
                Cohort CLO Attainment
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                Average attainment vs.{' '}
                <span className="font-semibold text-secondary tabular-nums">{threshold}%</span>{' '}
                threshold
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-secondary-container" />
              Threshold Line
            </span>
          </div>

          {/* Bar Chart Canvas */}
          <div className="relative h-64 pt-6 pb-8 px-4 flex items-end justify-around gap-6 border-b border-outline-variant/40">
            {/* Threshold Line */}
            <div
              className="absolute left-0 right-0 border-t-2 border-dashed border-secondary-container z-10 pointer-events-none transition-all duration-300"
              style={{ bottom: `calc(${threshold}% * 0.68 + 2rem)` }}
            >
              <span className="absolute right-2 -top-6 px-2 py-0.5 rounded bg-secondary-container text-on-secondary text-[11px] font-semibold tabular-nums shadow-sm">
                {threshold}%
              </span>
            </div>

            {/* Bar CLO1 */}
            <div className="flex flex-col items-center gap-2 w-20 z-0">
              <span className="text-[12px] font-semibold text-primary tabular-nums">
                {clo1Avg}%
              </span>
              <div className="w-full h-44 bg-surface-container-low/80 rounded-t-lg flex items-end overflow-hidden border border-outline-variant/30">
                <div
                  className="w-full bg-primary-container rounded-t-lg transition-all duration-300"
                  style={{ height: `${clo1Avg}%` }}
                />
              </div>
              <span className="text-[12px] font-semibold text-on-surface-variant">CLO1</span>
            </div>

            {/* Bar CLO2 */}
            <div className="flex flex-col items-center gap-2 w-20 z-0">
              <span className="text-[12px] font-semibold text-primary tabular-nums">
                {clo2Avg}%
              </span>
              <div className="w-full h-44 bg-surface-container-low/80 rounded-t-lg flex items-end overflow-hidden border border-outline-variant/30">
                <div
                  className="w-full bg-secondary-container rounded-t-lg transition-all duration-300"
                  style={{ height: `${clo2Avg}%` }}
                />
              </div>
              <span className="text-[12px] font-semibold text-on-surface-variant">CLO2</span>
            </div>

            {/* Bar CLO3 */}
            <div className="flex flex-col items-center gap-2 w-20 z-0">
              <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                0%
              </span>
              <div className="w-full h-44 bg-surface-container-low/80 rounded-t-lg flex items-end overflow-hidden border border-outline-variant/30">
                <div className="w-full bg-outline-variant rounded-t-lg" style={{ height: '0%' }} />
              </div>
              <span className="text-[12px] font-semibold text-on-surface-variant">CLO3</span>
            </div>
          </div>

          {/* Summary Footer */}
          <div className="flex items-center justify-between text-[13px] text-on-surface-variant pt-1">
            <span>Students meeting all active CLOs:</span>
            <span className="text-[14px] font-semibold text-primary tabular-nums">
              {passRate}% ({passCount} / {filtered.length})
            </span>
          </div>
        </div>

        {/* 2) Student-by-CLO Attainment Heatmap Table */}
        <div className="xl:col-span-7 glass-card rounded-xl p-6 flex flex-col space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-[18px] font-semibold text-primary">
                Student-by-CLO Attainment Heatmap
              </h2>
              <p className="text-[13px] text-on-surface-variant">
                Individual student percentages with below-threshold warning flags
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container text-[12px] font-semibold self-start sm:self-auto">
              <span className="material-symbols-outlined text-[16px]">warning</span>
              <span>{atRiskCount} Below Threshold</span>
            </span>
          </div>

          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/50 text-on-surface-variant text-[12px] font-semibold">
                  <th className="py-3 pr-4">Student</th>
                  <th className="py-3 px-3 text-center">Group</th>
                  <th className="py-3 px-3 text-center">CLO1 (50%)</th>
                  <th className="py-3 px-3 text-center">CLO2 (30%)</th>
                  <th className="py-3 px-3 text-center">CLO3 (20%)</th>
                  <th className="py-3 pl-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 text-[14px]">
                {filtered.map((s) => {
                  const isBelow = s.clo1 < threshold || s.clo2 < threshold;
                  return (
                    <tr key={s.id} className="hover:bg-surface-container-low/60 transition-colors">
                      <td className="py-3 pr-4">
                        <div className="text-[14px] font-medium text-on-surface">{s.name}</div>
                        <div className="text-[11px] font-semibold text-on-surface-variant tabular-nums">
                          {s.id}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant text-[11px] font-semibold">
                          Grp {s.group}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`inline-block w-14 py-1 rounded-md text-[12px] font-semibold tabular-nums ${getCellClass(
                            s.clo1,
                          )}`}
                        >
                          {s.clo1}%
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`inline-block w-14 py-1 rounded-md text-[12px] font-semibold tabular-nums ${getCellClass(
                            s.clo2,
                          )}`}
                        >
                          {s.clo2}%
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`inline-block w-14 py-1 rounded-md text-[12px] font-semibold tabular-nums ${getCellClass(
                            s.clo3,
                          )}`}
                        >
                          --
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right">
                        {isBelow ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-[11px] font-semibold whitespace-nowrap">
                            <span className="material-symbols-outlined text-[14px]">warning</span>
                            <span>Below {threshold}%</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-semibold whitespace-nowrap">
                            <span className="material-symbols-outlined text-[14px]">schedule</span>
                            <span>{s.status}</span>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
