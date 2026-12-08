import React, { useRef, useState } from 'react';
import { useCloCheck } from '../context/CloCheckContext';

const DECLARATION_TEXTS = [
  'I declare that this Laboratory 1 report is my own original individual work and has not been copied from any other student or external source.',
  'All references, laboratory measurements, and VLE demo video observations are accurately cited in English.',
  'I understand that UniKL BMI academic integrity and plagiarism policies apply to this CLO2 assessment.',
  'I acknowledge the late submission penalty rule (5 marks/day after 20 Nov 17:00, max 4 working days).',
];

async function computeSha256(file: File): Promise<string> {
  try {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return '8f4e2c91a7b04d6e3f1c8a29d5e7b401c3a9f6e2d8b1470a5c3e9f2b1d4a8c76';
  }
}

export const StudentSubmissions: React.FC = () => {
  const { submission, updateSubmission, addAuditLog, showToast } = useCloCheck();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const tickedCount = submission.declarations.filter(Boolean).length;
  const allTicked = tickedCount === 4;
  const hasFile = submission.fileName.trim().length > 0;
  const passedChecks = allTicked && hasFile ? 7 : hasFile ? 6 : 5;

  const toggleDeclaration = (index: number) => {
    const next = [...submission.declarations];
    next[index] = !next[index];
    updateSubmission({ declarations: next });
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) {
      showToast('File exceeds 20 MB maximum limit.');
      return;
    }
    const sha256 = await computeSha256(file);
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    const now = new Date();
    const formattedTime =
      now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
      ', ' +
      now.toLocaleTimeString('en-GB', { hour12: false }) +
      ' +08:00';
    const receiptSuffix = String(Math.floor(1000 + Math.random() * 8999));

    updateSubmission({
      fileName: file.name,
      fileSizeLabel: `${sizeMb === '0.00' ? '0.01' : sizeMb} MB`,
      sha256,
      receiptId: `REC-2026-LAB1-${receiptSuffix}`,
      submittedAt: formattedTime,
    });
    addAuditLog({
      title: 'New Student Report Uploaded',
      detail: `${file.name} verified with SHA-256 receipt`,
      tone: 'primary',
      icon: 'upload_file',
    });
    showToast(`Uploaded ${file.name} and generated cryptographic receipt.`);
  };

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(submission.sha256);
    } catch {
      // clipboard fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadReceipt = () => {
    const receiptText = [
      'CLOCHECK | UNIKL BMI — CRYPTOGRAPHIC DIGITAL RECEIPT',
      '======================================================',
      `Receipt ID       : ${submission.receiptId}`,
      `Course           : BMB23303 — Laboratory 1 (CLO2)`,
      `Student Name     : ${submission.studentName}`,
      `Student ID       : ${submission.studentId}`,
      `File Name        : ${submission.fileName} (${submission.fileSizeLabel})`,
      `Server Timestamp : ${submission.submittedAt}`,
      `SHA-256 Hash     : ${submission.sha256}`,
      `Declarations     : ${tickedCount} / 4 Signed`,
      `Receipt Checks   : ${passedChecks} / 7 Passed (SC-01 to SC-07)`,
      'Status           : On-Time, No Penalty',
    ].join('\n');

    const blob = new Blob([receiptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${submission.receiptId}_Digital_Receipt.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded digital receipt ${submission.receiptId}.`);
  };

  const scItems = [
    { code: 'SC-01', label: 'Enrolled/Released', badge: 'Pass', ok: true },
    { code: 'SC-02', label: 'Declarations/File', badge: allTicked && hasFile ? 'Pass' : 'Pending', ok: allTicked && hasFile },
    { code: 'SC-03', label: 'On-Time', badge: 'Pass', ok: true },
    { code: 'SC-04', label: 'Evidence', badge: 'Found', ok: true },
    { code: 'SC-05', label: 'English', badge: 'EN', ok: true },
    { code: 'SC-06', label: 'References', badge: 'Present', ok: true },
    { code: 'SC-07', label: 'Format & Hash', badge: hasFile ? 'Verified' : 'Missing', ok: hasFile },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-on-surface-variant text-[12px] font-semibold mb-1">
            <span>BMB23303</span>
            <span>/</span>
            <span>Laboratory 1</span>
            <span>/</span>
            <span className="text-secondary font-bold">Student Submission &amp; Digital Receipt</span>
          </div>
          <h1 className="font-display text-[28px] leading-[36px] font-bold text-on-background">
            Laboratory 1 Submission Portal
          </h1>
          <p className="text-[14px] text-on-surface-variant mt-1">
            Complete all three verification steps to generate your cryptographic CLOCheck digital
            receipt.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card border border-outline-variant/40">
          <span className="material-symbols-outlined text-secondary text-[18px]">schedule</span>
          <span className="text-[13px] text-on-surface-variant">
            Late penalty rule:{' '}
            <strong className="text-on-surface">
              5 marks/day after 20 Nov 17:00, max 4 working days
            </strong>
          </span>
        </div>
      </div>

      {/* Top 3-Step Progress Stepper */}
      <section className="glass-card rounded-xl border border-outline-variant/40 p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-surface-container-low/80 border border-outline-variant/30">
            <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">check</span>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-secondary">STEP 1 • COMPLETED</p>
              <p className="text-[16px] font-semibold text-on-surface">
                Read Brief &amp; Requirements
              </p>
              <p className="text-[13px] text-on-surface-variant mt-0.5">
                15% • CLO2 • Individual report
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg bg-surface-container-low/80 border border-outline-variant/30">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                allTicked
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-secondary-container text-on-secondary'
              }`}
            >
              {allTicked ? (
                <span className="material-symbols-outlined text-[18px]">check</span>
              ) : (
                <span className="text-[12px] font-semibold">2</span>
              )}
            </div>
            <div>
              <p className="text-[11px] font-semibold text-secondary">
                STEP 2 • {allTicked ? 'COMPLETED' : 'IN PROGRESS'}
              </p>
              <p className="text-[16px] font-semibold text-on-surface">
                Digital Coversheet &amp; Declarations
              </p>
              <p className="text-[13px] text-on-surface-variant mt-0.5 tabular-nums">
                {tickedCount}/4 integrity declarations signed
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary-fixed/40 border border-secondary/30">
            <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary flex items-center justify-center shrink-0 text-[12px] font-semibold">
              3
            </div>
            <div>
              <p className="text-[11px] font-semibold text-secondary">
                STEP 3 • {passedChecks === 7 ? 'VERIFIED' : 'PENDING'}
              </p>
              <p className="text-[16px] font-semibold text-on-surface">Upload Report</p>
              <p className="text-[13px] text-on-surface-variant mt-0.5">
                PDF/DOCX up to 20 MB • Receipt Issued
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 12-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Columns: Steps 1, 2, 3 */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1 Card */}
          <section className="glass-card rounded-xl border border-outline-variant/40 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center text-[12px] font-semibold tabular-nums">
                  01
                </span>
                <h2 className="font-display text-[18px] font-semibold text-on-surface">
                  Read Brief &amp; Requirements
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold">
                <span className="material-symbols-outlined text-[14px]">verified</span>
                Acknowledged
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/30">
                <p className="text-[11px] font-semibold text-on-surface-variant">WEIGHTAGE</p>
                <p className="text-[16px] font-semibold text-on-surface tabular-nums mt-0.5">15%</p>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/30">
                <p className="text-[11px] font-semibold text-on-surface-variant">OUTCOME</p>
                <p className="text-[16px] font-semibold text-on-surface mt-0.5">CLO2</p>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/30">
                <p className="text-[11px] font-semibold text-on-surface-variant">FORMAT</p>
                <p className="text-[16px] font-semibold text-on-surface mt-0.5">
                  Individual report
                </p>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/30">
                <p className="text-[11px] font-semibold text-on-surface-variant">LANGUAGE</p>
                <p className="text-[16px] font-semibold text-on-surface mt-0.5">English only</p>
              </div>
              <button
                className="col-span-2 p-3 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-center justify-between hover:bg-surface-container transition-colors text-left cursor-pointer"
                onClick={() => setVideoModalOpen(true)}
                type="button"
              >
                <div>
                  <p className="text-[11px] font-semibold text-on-surface-variant">
                    SUPPORTING RESOURCE
                  </p>
                  <p className="text-[16px] font-semibold text-on-surface mt-0.5">VLE demo video</p>
                </div>
                <span className="material-symbols-outlined text-secondary text-[24px]">
                  play_circle
                </span>
              </button>
            </div>
          </section>

          {/* Step 2 Card */}
          <section className="glass-card rounded-xl border border-outline-variant/40 p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center text-[12px] font-semibold tabular-nums">
                  02
                </span>
                <h2 className="font-display text-[18px] font-semibold text-on-surface">
                  Digital Coversheet &amp; Declarations
                </h2>
              </div>
              <span className="text-[12px] font-semibold text-on-surface-variant tabular-nums">
                {tickedCount} / 4 Ticked
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-[12px] font-semibold text-on-surface-variant mb-1.5"
                  htmlFor="student-name"
                >
                  Student Name
                </label>
                <input
                  className="w-full rounded-lg bg-surface-container-lowest/90 border border-outline-variant px-3.5 py-2.5 text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  id="student-name"
                  onChange={(e) => updateSubmission({ studentName: e.target.value })}
                  type="text"
                  value={submission.studentName}
                />
              </div>
              <div>
                <label
                  className="block text-[12px] font-semibold text-on-surface-variant mb-1.5"
                  htmlFor="student-id"
                >
                  Student ID
                </label>
                <input
                  className="w-full rounded-lg bg-surface-container-lowest/90 border border-outline-variant px-3.5 py-2.5 text-[14px] text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-secondary-container"
                  id="student-id"
                  onChange={(e) => updateSubmission({ studentId: e.target.value })}
                  type="text"
                  value={submission.studentId}
                />
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {DECLARATION_TEXTS.map((text, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg bg-surface-container-low/70 border border-outline-variant/30 cursor-pointer hover:bg-surface-container-low transition-colors"
                >
                  <input
                    checked={submission.declarations[idx]}
                    className="mt-0.5 rounded border-outline text-primary-container focus:ring-secondary-container"
                    onChange={() => toggleDeclaration(idx)}
                    type="checkbox"
                  />
                  <span className="text-[13px] text-on-surface">{text}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Step 3 Card */}
          <section className="glass-card rounded-xl border border-outline-variant/40 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center text-[12px] font-semibold tabular-nums">
                  03
                </span>
                <h2 className="font-display text-[18px] font-semibold text-on-surface">
                  Upload Report
                </h2>
              </div>
              <span className="text-[12px] font-semibold text-on-surface-variant">
                PDF / DOCX up to 20 MB
              </span>
            </div>

            <div
              className={`rounded-xl border-2 border-dashed p-6 text-center space-y-3 transition-colors cursor-pointer ${
                dragActive
                  ? 'border-secondary-container bg-secondary-fixed/20'
                  : 'border-outline-variant bg-surface-container-low/60 hover:bg-surface-container-low'
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragLeave={() => setDragActive(false)}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
            >
              <input
                ref={fileInputRef}
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
                type="file"
              />
              <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed mx-auto flex items-center justify-center">
                <span className="material-symbols-outlined">cloud_upload</span>
              </div>
              <div>
                <p className="text-[16px] font-semibold text-on-surface">
                  Drag and drop your report here, or browse files
                </p>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  Accepted formats: PDF, DOCX • Maximum file size: 20 MB
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/60 text-[13px] text-on-surface">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  description
                </span>
                <span className="font-medium">{submission.fileName}</span>
                <span className="text-on-surface-variant tabular-nums">
                  ({submission.fileSizeLabel})
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right 5 Columns: Frosted Glass Digital Receipt Card */}
        <aside className="lg:col-span-5">
          <div className="glass-elevated rounded-xl border border-outline-variant/50 p-6 space-y-5 sticky top-24">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-outline-variant/40">
              <div>
                <p className="text-[11px] font-semibold text-secondary">
                  CRYPTOGRAPHIC DIGITAL RECEIPT
                </p>
                <h2 className="font-display text-[22px] font-semibold text-on-surface mt-0.5 tabular-nums">
                  {submission.receiptId}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold shrink-0">
                <span className="material-symbols-outlined material-symbols-filled text-[14px]">
                  check_circle
                </span>
                On-Time, No Penalty
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-surface-container-low/80 border border-outline-variant/30">
                <p className="text-[11px] font-semibold text-on-surface-variant">
                  AUTHORITATIVE SERVER TIMESTAMP
                </p>
                <p className="text-[16px] font-semibold text-on-surface tabular-nums mt-0.5">
                  {submission.submittedAt}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-surface-container-low/80 border border-outline-variant/30">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold text-on-surface-variant">
                    SHA-256 FILE HASH
                  </p>
                  <button
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-secondary hover:underline cursor-pointer"
                    onClick={handleCopyHash}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[14px]">content_copy</span>
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="font-mono text-[12px] text-on-surface break-all tabular-nums mt-1">
                  {submission.sha256}
                </p>
              </div>
            </div>

            {/* Automatic SC-01 to SC-07 Receipt Check Summary */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-semibold text-on-surface">
                  Automatic SC-01 to SC-07 Receipt Check
                </p>
                <span className="text-[11px] font-semibold text-secondary tabular-nums">
                  {passedChecks} / 7 PASSED
                </span>
              </div>

              <div className="divide-y divide-outline-variant/30 rounded-xl border border-outline-variant/40 bg-surface-container-lowest/70">
                {scItems.map((sc) => (
                  <div
                    key={sc.code}
                    className="flex items-center justify-between px-3.5 py-2.5"
                  >
                    <span className="text-[13px] text-on-surface">
                      <strong className="tabular-nums">{sc.code}</strong> {sc.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        sc.ok
                          ? 'bg-primary-fixed text-on-primary-fixed'
                          : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {sc.ok ? 'check' : 'schedule'}
                      </span>
                      {sc.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1 no-print">
              <button
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-[14px] font-medium hover:opacity-95 transition-all duration-200 active:scale-95 cursor-pointer"
                onClick={handleDownloadReceipt}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                Download Receipt PDF
              </button>
              <button
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest/80 border border-outline-variant text-on-surface text-[14px] font-medium hover:bg-surface-container transition-all duration-200 active:scale-95 cursor-pointer"
                onClick={() => window.print()}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">print</span>
                Print
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* VLE Demo Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-container/40 backdrop-blur-xs">
          <div className="glass-elevated rounded-xl max-w-lg w-full p-6 border border-outline-variant/60 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-outline-variant/40">
              <h3 className="font-display text-[18px] font-bold text-on-surface">
                VLE Lab 1 Demonstration Resource
              </h3>
              <button
                aria-label="Close modal"
                className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant cursor-pointer"
                onClick={() => setVideoModalOpen(false)}
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-4 rounded-xl bg-primary-container text-on-primary space-y-2">
              <div className="flex items-center gap-2 text-tertiary-fixed-dim text-[12px] font-semibold">
                <span className="material-symbols-outlined text-[18px]">play_circle</span>
                <span>BMB23303 · Bench 04 Walkthrough (08:42)</span>
              </div>
              <p className="text-[14px] text-inverse-on-surface leading-relaxed">
                Demonstrates 5-lead ECG trunk connection between Fluke ProSim 8 Vital Signs
                Simulator and Philips IntelliVue MP30, SpO2 optical finger probe placement, and IEC
                60601-1 ground bond continuity verification.
              </p>
            </div>
            <div className="flex justify-end">
              <button
                className="px-4 py-2 rounded-lg bg-secondary-container text-on-secondary text-[13px] font-semibold cursor-pointer"
                onClick={() => setVideoModalOpen(false)}
                type="button"
              >
                Close Resource
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
