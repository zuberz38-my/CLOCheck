export type PageId =
  | 'home'
  | 'timeline'
  | 'instrument'
  | 'submissions'
  | 'marking'
  | 'analytics';

export type AssessmentStatus =
  | 'Awaiting Brief'
  | 'Pending Validation'
  | 'Released'
  | 'External';

export interface AssessmentOverviewItem {
  code: string;
  name: string;
  weightage: number;
  clo: 'CLO1' | 'CLO2' | 'CLO3';
  targetWeek: string;
  status: AssessmentStatus;
}

export interface CloMappingCard {
  clo: 'CLO1' | 'CLO2' | 'CLO3';
  taxonomy: string;
  plo: string;
  weight: number;
  tags: string[];
  assessmentsSummary: string;
  weeksSummary: string;
  icon: string;
  title: string;
}

export interface CalendarWeek {
  id: string;
  label: string;
  dates: string;
  topic: string;
  clos: Array<'CLO1' | 'CLO2' | 'CLO3'>;
  isBreak?: boolean;
  isCurrent?: boolean;
  badges?: Array<{
    type: 'apc' | 'ecitie';
    icon: string;
    label: string;
    targetPage: PageId;
  }>;
}

export interface InstrumentCheckRule {
  id: string;
  title: string;
  detail: string;
  status: 'pass' | 'warning' | 'fail';
}

export interface BlindScript {
  scriptNumber: number;
  scriptCode: string;
  status: 'On-Time' | 'Late (1 Day)';
  latePenalty: number;
  shaShort: string;
  t1: number;
  t2: number;
  t3: number;
  obs1: boolean;
  obs2: boolean;
  feedback: string;
  marked: boolean;
  reportTitle: string;
  bench: string;
  devicesText: string;
  ecgText: string;
  conclusionText: string;
  aiNotes: Array<{
    task: string;
    badge: 'Found' | 'Partial';
    quote: string;
  }>;
  appendixData: Array<{
    parameter: string;
    setpoint: string;
    measured: string;
    status: 'PASS' | 'CHECK';
  }>;
  groundBond: string;
}

export interface StudentAttainment {
  id: string;
  name: string;
  group: 'A' | 'B';
  clo1: number;
  clo2: number;
  clo3: number | null;
  status: string;
}

export interface AuditLogEntry {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  tone: 'error' | 'primary' | 'secondary';
  icon: string;
}

export const ASSETS = {
  logo: '/src/assets/images/unikl_bmi_logo_1796701836659.jpg',
  avatar: '/src/assets/images/lecturer_avatar_1796701837489.jpg',
  courseBadge: '/src/assets/images/course_badge_emblem_1796701837730.jpg',
};

export const INITIAL_ASSESSMENTS: AssessmentOverviewItem[] = [
  { code: 'QUIZ', name: 'Quiz 1', weightage: 10, clo: 'CLO1', targetWeek: 'W4', status: 'Awaiting Brief' },
  { code: 'LAB1', name: 'Laboratory 1', weightage: 15, clo: 'CLO2', targetWeek: 'W6', status: 'Pending Validation' },
  { code: 'LAB2', name: 'Laboratory 2', weightage: 15, clo: 'CLO2', targetWeek: 'W9', status: 'Awaiting Brief' },
  { code: 'ASG', name: 'Assignment', weightage: 20, clo: 'CLO3', targetWeek: 'W12', status: 'Awaiting Brief' },
  { code: 'FINAL', name: 'Final Examination', weightage: 40, clo: 'CLO1', targetWeek: 'W16–17', status: 'External' },
];

export const CLO_CARDS: CloMappingCard[] = [
  {
    clo: 'CLO1',
    taxonomy: 'C4',
    plo: 'PLO1',
    weight: 50,
    tags: ['MQF i', 'SC1'],
    assessmentsSummary: 'Quiz 10% + Final Exam 40%',
    weeksSummary: 'W4/W8 · W16–17',
    icon: 'quiz',
    title: 'Engineering Knowledge & Principles',
  },
  {
    clo: 'CLO2',
    taxonomy: 'P3',
    plo: 'PLO4',
    weight: 30,
    tags: ['MQF iii(a)'],
    assessmentsSummary: 'Lab 1 15% + Lab 2 15%',
    weeksSummary: 'W6/W8 · W9/W14',
    icon: 'science',
    title: 'Laboratory Investigation & Analysis',
  },
  {
    clo: 'CLO3',
    taxonomy: 'A3',
    plo: 'PLO6',
    weight: 20,
    tags: ['MQF iii(b)', 'VBE6', 'SDG9.5'],
    assessmentsSummary: 'Assignment 20%',
    weeksSummary: 'W12/W14',
    icon: 'assignment',
    title: 'Design & Technical Communication',
  },
];

export const CALENDAR_WEEKS: CalendarWeek[] = [
  { id: 'W1', label: 'W1', dates: '12–18 Oct', topic: 'Course Briefing & Biomedical Instrumentation Fundamentals', clos: [] },
  { id: 'W2', label: 'W2', dates: '19–25 Oct', topic: 'Biopotential Electrodes & Signal Acquisition', clos: [] },
  { id: 'W3', label: 'W3', dates: '26 Oct–1 Nov', topic: 'Amplifiers, Filters & Noise Reduction', clos: [] },
  {
    id: 'W4',
    label: 'W4',
    dates: '2–8 Nov',
    topic: 'ECG & Cardiac Monitoring Systems',
    clos: ['CLO1'],
    badges: [{ type: 'apc', icon: 'quiz', label: 'APC: Quiz (CLO1)', targetPage: 'analytics' }],
  },
  { id: 'W5', label: 'W5', dates: '9–15 Nov', topic: 'Blood Pressure & Flow Transducers', clos: [] },
  {
    id: 'W6',
    label: 'W6',
    dates: '16–22 Nov',
    topic: 'Respiratory & Spirometry Instrumentation',
    clos: ['CLO2'],
    badges: [{ type: 'apc', icon: 'science', label: 'APC: Lab 1 (CLO2)', targetPage: 'instrument' }],
  },
  { id: 'W7', label: 'W7', dates: '23–29 Nov', topic: 'Pulse Oximetry & Optical Sensors', clos: [] },
  {
    id: 'BREAK',
    label: 'Break',
    dates: '30 Nov–6 Dec',
    topic: 'Mid-Semester Break — No Formal Lectures',
    clos: [],
    isBreak: true,
  },
  {
    id: 'W8',
    label: 'W8 (Current)',
    dates: '7–13 Dec',
    topic: 'Medical Imaging: Ultrasound & X-Ray Principles',
    clos: ['CLO1', 'CLO2'],
    isCurrent: true,
    badges: [
      { type: 'ecitie', icon: 'publish', label: 'ECITIE: Quiz (CLO1)', targetPage: 'analytics' },
      { type: 'ecitie', icon: 'publish', label: 'ECITIE: Lab 1 (CLO2)', targetPage: 'marking' },
    ],
  },
  {
    id: 'W9',
    label: 'W9',
    dates: '14–20 Dec',
    topic: 'MRI & CT Reconstruction Fundamentals',
    clos: ['CLO2'],
    badges: [{ type: 'apc', icon: 'science', label: 'APC: Lab 2 (CLO2)', targetPage: 'instrument' }],
  },
  { id: 'W10', label: 'W10', dates: '21–27 Dec', topic: 'Therapeutic Devices: Defibrillators & Pacemakers', clos: [] },
  { id: 'W11', label: 'W11', dates: '28 Dec–3 Jan', topic: 'Electrosurgical Units & Infusion Pumps', clos: [] },
  {
    id: 'W12',
    label: 'W12',
    dates: '4–10 Jan',
    topic: 'Electrical Safety, IEC 60601 & Clinical Ethics',
    clos: ['CLO3'],
    badges: [{ type: 'apc', icon: 'assignment', label: 'APC: Assignment (CLO3)', targetPage: 'instrument' }],
  },
  { id: 'W13', label: 'W13', dates: '11–17 Jan', topic: 'Hospital Telemetry & IoMT Integration', clos: [] },
  {
    id: 'W14',
    label: 'W14',
    dates: '18–24 Jan',
    topic: 'Course Revision & Final Exam Briefing',
    clos: ['CLO2', 'CLO3'],
    badges: [
      { type: 'ecitie', icon: 'publish', label: 'ECITIE: Lab 2 (CLO2)', targetPage: 'analytics' },
      { type: 'ecitie', icon: 'publish', label: 'ECITIE: Assignment (CLO3)', targetPage: 'analytics' },
    ],
  },
  { id: 'W15', label: 'W15', dates: '25–31 Jan', topic: 'Study Week & Consultation', clos: [] },
  {
    id: 'W16-17',
    label: 'W16–17',
    dates: '1–14 Feb',
    topic: 'Final Examination Period',
    clos: ['CLO1'],
    badges: [{ type: 'apc', icon: 'edit_document', label: 'APC: Final Exam (CLO1)', targetPage: 'analytics' }],
  },
];

export const INITIAL_IC_RULES: InstrumentCheckRule[] = [
  { id: 'IC-01', title: 'Course Code & Semester Metadata', detail: 'BMB23303 matches Oct 2026 LMS registry.', status: 'pass' },
  { id: 'IC-02', title: 'CLO2 Mapping & Constructive Alignment', detail: 'Laboratory 1 mapped to CLO2 per Course Information.', status: 'pass' },
  { id: 'IC-03', title: 'Assessment Weightage Consistency', detail: '15% weightage matches syllabus distribution.', status: 'pass' },
  { id: 'IC-04', title: 'Task & Rubric Mark Sum', detail: 'Tasks 1–3 (30 + 45 + 25) sum to exactly 100 marks.', status: 'pass' },
  { id: 'IC-05', title: 'Coversheet Submission Deadline', detail: '20 Nov 2026 17:00 specified with clear timestamp.', status: 'pass' },
  { id: 'IC-06', title: 'Safety & Equipment Instructions', detail: 'Biomedical lab safety protocol referenced in Task 2.', status: 'pass' },
  { id: 'IC-07', title: 'Academic Calendar Window Check', detail: 'Window ends 28 Nov in W7 (overlaps with Mid-Sem Break).', status: 'warning' },
  { id: 'IC-08', title: 'Coversheet & Course Name Consistency', detail: '28 Nov vs 20 Nov & course name mismatch detected.', status: 'warning' },
  { id: 'IC-09', title: 'PC/HOS Validation Sign-Off', detail: 'PC/HOS validation box is blank.', status: 'fail' },
];

export const INITIAL_BLIND_SCRIPTS: BlindScript[] = [
  {
    scriptNumber: 18,
    scriptCode: '#LAB1-041B',
    status: 'On-Time',
    latePenalty: 0,
    shaShort: 'SHA-256 Verified',
    t1: 27,
    t2: 40,
    t3: 22,
    obs1: true,
    obs2: true,
    feedback: 'Comprehensive diagnostic breakdown and accurate biphasic defibrillator discharge curve measurements. Well-structured IEC 60601-1 citations.',
    marked: true,
    reportTitle: 'Medical Device Identification & Performance Testing',
    bench: 'Bench 03',
    devicesText: 'The units identified were a GE Dash 4000 Patient Monitor (Class I, Type CF), a Fluke Impulse 7000DP Defibrillator Analyzer, and a Zoll M-Series Biphasic Defibrillator.',
    ecgText: 'Simulated ECG rates at 60 BPM, 120 BPM, and 180 BPM recorded 0.0%, 0.0%, and -0.55% deviation respectively. Defibrillator energy delivery at 200 J measured 198.4 J (-0.8%).',
    conclusionText: 'All operational safety and output tests satisfied manufacturer specifications. References: [1] IEC 60601-2-4, [2] Fluke Impulse 7000DP Manual.',
    aiNotes: [
      { task: 'Task 1: Identify medical devices', badge: 'Found', quote: '"GE Dash 4000 Patient Monitor (Class I, Type CF), Fluke Impulse 7000DP..."' },
      { task: 'Task 2: Performance test', badge: 'Found', quote: '"Defibrillator energy delivery at 200 J measured 198.4 J (-0.8%)."' },
      { task: 'Task 3: Conclusion & references', badge: 'Found', quote: '"References: [1] IEC 60601-2-4, [2] Fluke Impulse 7000DP Manual."' },
    ],
    appendixData: [
      { parameter: 'ECG Rate (Low)', setpoint: '60 BPM', measured: '60 BPM', status: 'PASS' },
      { parameter: 'ECG Rate (High)', setpoint: '180 BPM', measured: '179 BPM', status: 'PASS' },
      { parameter: 'Energy Delivery (200J)', setpoint: '200.0 J', measured: '198.4 J', status: 'PASS' },
    ],
    groundBond: '0.06 Ω (Limit: < 0.20 Ω)',
  },
  {
    scriptNumber: 19,
    scriptCode: '#LAB1-042A',
    status: 'On-Time',
    latePenalty: 0,
    shaShort: 'SHA-256 Verified',
    t1: 24,
    t2: 36,
    t3: 20,
    obs1: true,
    obs2: true,
    feedback: 'Good identification of all three medical devices and accurate IEC 60601-2-27 tolerance verification. In future labs, include waveform screenshots for the 180 BPM test point.',
    marked: false,
    reportTitle: 'Medical Device Identification & Performance Testing',
    bench: 'Bench 04',
    devicesText: 'The units identified were a Philips IntelliVue MP30 Patient Monitor (Class I, Type CF applied part), a Fluke ProSim 8 Vital Signs Simulator, and a Mindray BeneHeart D3 Defibrillator with biphasic waveform output.',
    ecgText: 'Measured ECG readings on the MP30 were 60 BPM (0.0% error), 120 BPM (0.0% error), and 179 BPM (-0.55% error), all within the ±2% IEC 60601-2-27 tolerance. SpO2 simulation at 98% yielded 97% on the monitor.',
    conclusionText: 'All tested parameters passed acceptance criteria. References: [1] IEC 60601-1:2005+AMD1:2012, [2] Fluke Biomedical ProSim 8 User Manual, Rev 4.',
    aiNotes: [
      { task: 'Task 1: Identify medical devices', badge: 'Found', quote: '"Philips IntelliVue MP30 Patient Monitor (Class I, Type CF)..."' },
      { task: 'Task 2: Performance test', badge: 'Partial', quote: '"Measured ECG readings... within ±2% IEC 60601-2-27 tolerance."' },
      { task: 'Task 3: Conclusion & references', badge: 'Found', quote: '"References: [1] IEC 60601-1:2005+AMD1:2012, [2] ProSim 8 Manual."' },
    ],
    appendixData: [
      { parameter: 'ECG Rate (Low)', setpoint: '60 BPM', measured: '60 BPM', status: 'PASS' },
      { parameter: 'ECG Rate (High)', setpoint: '180 BPM', measured: '179 BPM', status: 'PASS' },
      { parameter: 'SpO2 Saturation', setpoint: '98%', measured: '97%', status: 'PASS' },
    ],
    groundBond: '0.08 Ω (Limit: < 0.20 Ω)',
  },
  {
    scriptNumber: 20,
    scriptCode: '#LAB1-043C',
    status: 'On-Time',
    latePenalty: 0,
    shaShort: 'SHA-256 Verified',
    t1: 22,
    t2: 33,
    t3: 18,
    obs1: true,
    obs2: true,
    feedback: 'Satisfactory device classification. Ensure NIBP cuff leak rate calculation explicitly cites the 15 mmHg/min upper threshold.',
    marked: false,
    reportTitle: 'Medical Device Identification & Performance Testing',
    bench: 'Bench 05',
    devicesText: 'Three clinical units were examined: a Mindray iMEC12 Patient Monitor, a Fluke ProSim 8 Simulator, and a B. Braun Infusomat Space Volumetric Pump.',
    ecgText: 'ECG Lead II performance test yielded 60 BPM (0% error) and 120 BPM (+0.8% error). NIBP static calibration at 150 mmHg held steady within ±2 mmHg over 60 seconds.',
    conclusionText: 'Devices are safe for clinical simulation use pending scheduled annual calibration. References: [1] MS IEC 60601-1, [2] B. Braun Service Manual.',
    aiNotes: [
      { task: 'Task 1: Identify medical devices', badge: 'Found', quote: '"Mindray iMEC12 Patient Monitor, Fluke ProSim 8 Simulator..."' },
      { task: 'Task 2: Performance test', badge: 'Found', quote: '"NIBP static calibration at 150 mmHg held steady within ±2 mmHg..."' },
      { task: 'Task 3: Conclusion & references', badge: 'Partial', quote: '"References: [1] MS IEC 60601-1, [2] B. Braun Service Manual."' },
    ],
    appendixData: [
      { parameter: 'ECG Rate (Low)', setpoint: '60 BPM', measured: '60 BPM', status: 'PASS' },
      { parameter: 'ECG Rate (Mid)', setpoint: '120 BPM', measured: '121 BPM', status: 'PASS' },
      { parameter: 'NIBP Static Pressure', setpoint: '150 mmHg', measured: '149 mmHg', status: 'PASS' },
    ],
    groundBond: '0.09 Ω (Limit: < 0.20 Ω)',
  },
  {
    scriptNumber: 21,
    scriptCode: '#LAB1-044A',
    status: 'Late (1 Day)',
    latePenalty: 5,
    shaShort: 'SHA-256 Verified',
    t1: 25,
    t2: 38,
    t3: 21,
    obs1: true,
    obs2: true,
    feedback: 'Strong quantitative error analysis across ECG and SpO2 channels. Automatic 5-mark late submission deduction applied per coversheet policy.',
    marked: false,
    reportTitle: 'Medical Device Identification & Performance Testing',
    bench: 'Bench 02',
    devicesText: 'Identified a Nihon Kohden Life Scope BSM-3562 monitor, a Rigel UNI-SiM vital signs simulator, and a Terumo TE-135 syringe pump.',
    ecgText: 'ECG linearity test passed from 30 to 240 BPM with maximum error of 1 BPM. Syringe pump occlusion alarm triggered reliably at 48 kPa.',
    conclusionText: 'All tested clinical parameters meet UniKL BMI preventive maintenance tolerances. References: [1] IEC 60601-2-24, [2] Rigel UNI-SiM Guide.',
    aiNotes: [
      { task: 'Task 1: Identify medical devices', badge: 'Found', quote: '"Nihon Kohden Life Scope BSM-3562 monitor, Rigel UNI-SiM..."' },
      { task: 'Task 2: Performance test', badge: 'Found', quote: '"Syringe pump occlusion alarm triggered reliably at 48 kPa."' },
      { task: 'Task 3: Conclusion & references', badge: 'Found', quote: '"References: [1] IEC 60601-2-24, [2] Rigel UNI-SiM Guide."' },
    ],
    appendixData: [
      { parameter: 'ECG Rate (30 BPM)', setpoint: '30 BPM', measured: '30 BPM', status: 'PASS' },
      { parameter: 'ECG Rate (240 BPM)', setpoint: '240 BPM', measured: '239 BPM', status: 'PASS' },
      { parameter: 'Occlusion Alarm', setpoint: '< 60 kPa', measured: '48 kPa', status: 'PASS' },
    ],
    groundBond: '0.07 Ω (Limit: < 0.20 Ω)',
  },
];

export const INITIAL_STUDENTS: StudentAttainment[] = [
  { id: '52213124001', name: 'Nurul Aina Binti Zulkifli', group: 'A', clo1: 78, clo2: 72, clo3: null, status: 'Provisional' },
  { id: '52213124002', name: 'Muhammad Irfan Bin Hakim', group: 'A', clo1: 44, clo2: 61, clo3: null, status: 'Provisional' },
  { id: '52213124003', name: 'Tan Wei Ming', group: 'A', clo1: 82, clo2: 79, clo3: null, status: 'Provisional' },
  { id: '52213124004', name: 'Siti Sarah Binti Roslan', group: 'A', clo1: 56, clo2: 53, clo3: null, status: 'Provisional' },
  { id: '52213124005', name: 'Kavitha A/P Subramaniam', group: 'B', clo1: 71, clo2: 66, clo3: null, status: 'Provisional' },
  { id: '52213124006', name: 'Amirul Mukminin Bin Azmi', group: 'B', clo1: 48, clo2: 42, clo3: null, status: 'Provisional' },
  { id: '52213124007', name: 'Lim Jia Yi', group: 'B', clo1: 69, clo2: 55, clo3: null, status: 'Provisional' },
  { id: '52213124008', name: 'Farah Nabilah Binti Yusof', group: 'B', clo1: 66, clo2: 40, clo3: null, status: 'Provisional' },
];

export const INITIAL_AUDIT_LOG: AuditLogEntry[] = [
  {
    id: 'log-1',
    title: 'IC-09 Validation Flagged',
    detail: 'Lab 1 PC/HOS validation field left blank',
    timestamp: 'Today, 09:42 AM',
    tone: 'error',
    icon: 'warning',
  },
  {
    id: 'log-2',
    title: '18 Lab 1 Reports Received',
    detail: 'Batch submission synced from ECITIE',
    timestamp: 'Yesterday, 04:15 PM',
    tone: 'primary',
    icon: 'upload_file',
  },
  {
    id: 'log-3',
    title: 'W8 APC Reminder Triggered',
    detail: 'Quiz & Lab 1 mark release due 13 Dec',
    timestamp: '7 Dec 2026, 08:00 AM',
    tone: 'secondary',
    icon: 'event_upcoming',
  },
];
