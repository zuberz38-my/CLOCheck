import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AssessmentOverviewItem,
  AuditLogEntry,
  BlindScript,
  INITIAL_ASSESSMENTS,
  INITIAL_AUDIT_LOG,
  INITIAL_BLIND_SCRIPTS,
  INITIAL_IC_RULES,
  INITIAL_STUDENTS,
  InstrumentCheckRule,
  PageId,
  StudentAttainment,
} from '../data/courseData';

interface SubmissionState {
  studentName: string;
  studentId: string;
  declarations: boolean[];
  fileName: string;
  fileSizeLabel: string;
  sha256: string;
  receiptId: string;
  submittedAt: string;
}

interface InstrumentState {
  rules: InstrumentCheckRule[];
  qscVerifier: string;
  pcValidator: string;
  overrideReason: string;
  approvalStep: number;
  released: boolean;
}

interface CloCheckContextValue {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  assessments: AssessmentOverviewItem[];
  instrument: InstrumentState;
  updateInstrumentFields: (patch: Partial<InstrumentState>) => void;
  rerunInstrumentCheck: () => void;
  releaseInstrumentBrief: () => { ok: boolean; message: string };
  saveInstrumentDraft: () => void;
  submission: SubmissionState;
  updateSubmission: (patch: Partial<SubmissionState>) => void;
  scripts: BlindScript[];
  activeScriptIndex: number;
  setActiveScriptIndex: (idx: number) => void;
  updateActiveScript: (patch: Partial<BlindScript>) => void;
  confirmActiveScript: () => void;
  pendingSubmissionsCount: number;
  markedTotalCount: number;
  students: StudentAttainment[];
  auditLog: AuditLogEntry[];
  addAuditLog: (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  compliancePercent: number;
}

const STORAGE_KEY = 'clocheck_bmb23303_state_v1';

const DEFAULT_SUBMISSION: SubmissionState = {
  studentName: 'Muhammad Amirul Hakim bin Roslan',
  studentId: '51221124089',
  declarations: [true, true, true, true],
  fileName: 'BMB23303_Lab1_51221124089.pdf',
  fileSizeLabel: '4.82 MB',
  sha256: '8f4e2c91a7b04d6e3f1c8a29d5e7b401c3a9f6e2d8b1470a5c3e9f2b1d4a8c76',
  receiptId: 'REC-2026-LAB1-0842',
  submittedAt: '20 Nov 2026, 16:59:12 +08:00',
};

const DEFAULT_INSTRUMENT: InstrumentState = {
  rules: INITIAL_IC_RULES,
  qscVerifier: '',
  pcValidator: '',
  overrideReason: '',
  approvalStep: 3,
  released: false,
};

const CloCheckContext = createContext<CloCheckContextValue | null>(null);

export const CloCheckProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [assessments, setAssessments] = useState<AssessmentOverviewItem[]>(INITIAL_ASSESSMENTS);
  const [instrument, setInstrument] = useState<InstrumentState>(DEFAULT_INSTRUMENT);
  const [submission, setSubmission] = useState<SubmissionState>(DEFAULT_SUBMISSION);
  const [scripts, setScripts] = useState<BlindScript[]>(INITIAL_BLIND_SCRIPTS);
  const [activeScriptIndex, setActiveScriptIndex] = useState<number>(1); // #LAB1-042A (19 of 32)
  const [students] = useState<StudentAttainment[]>(INITIAL_STUDENTS);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOG);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hydrate persisted session state if present
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.assessments) setAssessments(parsed.assessments);
        if (parsed.instrument) setInstrument(parsed.instrument);
        if (parsed.submission) setSubmission(parsed.submission);
        if (parsed.scripts) setScripts(parsed.scripts);
        if (parsed.auditLog) setAuditLog(parsed.auditLog);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ assessments, instrument, submission, scripts, auditLog }),
      );
    } catch {
      // ignore quota errors
    }
  }, [assessments, instrument, submission, scripts, auditLog]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const addAuditLog = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const now = new Date();
    const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAuditLog((prev) => [
      {
        ...entry,
        id: `log-${Date.now()}`,
        timestamp: `Just now, ${formatted}`,
      },
      ...prev,
    ]);
  };

  const updateInstrumentFields = (patch: Partial<InstrumentState>) => {
    setInstrument((prev) => ({ ...prev, ...patch }));
  };

  const rerunInstrumentCheck = () => {
    setInstrument((prev) => {
      const hasValidator = prev.pcValidator.trim().length > 0;
      const updatedRules = prev.rules.map((r) => {
        if (r.id === 'IC-09') {
          return hasValidator
            ? {
                ...r,
                status: 'pass' as const,
                detail: `Validated by ${prev.pcValidator.trim()} (PC/HOS sign-off verified).`,
              }
            : {
                ...r,
                status: 'fail' as const,
                detail: 'PC/HOS validation box is blank.',
              };
        }
        return r;
      });
      const nextStep = hasValidator ? (prev.qscVerifier.trim() ? 5 : 4) : 3;
      return {
        ...prev,
        rules: updatedRules,
        approvalStep: prev.released ? 6 : nextStep,
      };
    });
    addAuditLog({
      title: 'Instrument Check Re-run',
      detail: instrument.pcValidator.trim()
        ? `IC-09 verified by ${instrument.pcValidator.trim()}`
        : 'Lab 1 Brief re-checked (IC-09 still open)',
      tone: instrument.pcValidator.trim() ? 'primary' : 'error',
      icon: 'fact_check',
    });
    showToast('Deterministic compliance rules IC-01 to IC-09 re-verified.');
  };

  const saveInstrumentDraft = () => {
    addAuditLog({
      title: 'Lab 1 Brief Draft Saved',
      detail: 'Verifier & sign-off metadata stored in CLOCheck',
      tone: 'primary',
      icon: 'save',
    });
    showToast('Instrument Check draft saved.');
  };

  const releaseInstrumentBrief = (): { ok: boolean; message: string } => {
    const hasOpenFail = instrument.rules.some((r) => r.status === 'fail');
    if (hasOpenFail && !instrument.overrideReason.trim()) {
      return {
        ok: false,
        message: 'Cannot release: Course Leader Override Reason is required while IC-09 (Fail) is open.',
      };
    }

    setInstrument((prev) => ({
      ...prev,
      released: true,
      approvalStep: 6,
    }));
    setAssessments((prev) =>
      prev.map((a) => (a.code === 'LAB1' ? { ...a, status: 'Released' } : a)),
    );
    addAuditLog({
      title: hasOpenFail ? 'Lab 1 Brief Released (Override)' : 'Lab 1 Brief Released',
      detail: hasOpenFail
        ? `Override recorded: "${instrument.overrideReason.trim()}"`
        : 'All validation sign-offs completed and brief released',
      tone: 'secondary',
      icon: 'verified',
    });
    showToast(
      hasOpenFail
        ? 'Override recorded. Lab 1 Assessment Brief released.'
        : 'Lab 1 Assessment Brief released to students.',
    );
    return {
      ok: true,
      message: hasOpenFail
        ? 'Override recorded. Brief released to cohort.'
        : 'Validation complete. Brief released to cohort.',
    };
  };

  const updateSubmission = (patch: Partial<SubmissionState>) => {
    setSubmission((prev) => ({ ...prev, ...patch }));
  };

  const updateActiveScript = (patch: Partial<BlindScript>) => {
    setScripts((prev) =>
      prev.map((s, i) => (i === activeScriptIndex ? { ...s, ...patch } : s)),
    );
  };

  const confirmActiveScript = () => {
    const target = scripts[activeScriptIndex];
    if (!target) return;
    setScripts((prev) =>
      prev.map((s, i) => (i === activeScriptIndex ? { ...s, marked: true } : s)),
    );
    addAuditLog({
      title: `Script ${target.scriptCode} Confirmed`,
      detail: `Raw score ${target.t1 + target.t2 + target.t3 - target.latePenalty}/100 recorded for Lab 1`,
      tone: 'primary',
      icon: 'grading',
    });
    showToast(`Confirmed & marked ${target.scriptCode}.`);
  };

  // Initial queue is 18 pending of 32 (18 marked = 14 remaining, or in Stitch: "18 Lab 1 reports pending" & "18 / 32" marked).
  // Adjust dynamically as user confirms additional ungraded scripts beyond initial 1.
  const newlyMarkedCount = scripts.filter((s, idx) => idx > 0 && s.marked).length;
  const pendingSubmissionsCount = Math.max(0, 18 - newlyMarkedCount);
  const markedTotalCount = Math.min(32, 18 + newlyMarkedCount);

  const openFailCount = instrument.rules.filter((r) => r.status === 'fail').length;
  const compliancePercent = openFailCount === 0 ? 74 : 68;

  return (
    <CloCheckContext.Provider
      value={{
        activePage,
        setActivePage,
        assessments,
        instrument,
        updateInstrumentFields,
        rerunInstrumentCheck,
        releaseInstrumentBrief,
        saveInstrumentDraft,
        submission,
        updateSubmission,
        scripts,
        activeScriptIndex,
        setActiveScriptIndex,
        updateActiveScript,
        confirmActiveScript,
        pendingSubmissionsCount,
        markedTotalCount,
        students,
        auditLog,
        addAuditLog,
        toastMessage,
        showToast,
        compliancePercent,
      }}
    >
      {children}
    </CloCheckContext.Provider>
  );
};

export function useCloCheck() {
  const ctx = useContext(CloCheckContext);
  if (!ctx) throw new Error('useCloCheck must be used inside CloCheckProvider');
  return ctx;
}
