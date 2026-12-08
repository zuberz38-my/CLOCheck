import React, { useState } from 'react';
import { ASSETS, PageId } from '../data/courseData';
import { useCloCheck } from '../context/CloCheckContext';

interface NavItem {
  id: PageId;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'timeline', label: 'Timeline & Course Map', icon: 'timeline' },
  { id: 'instrument', label: 'Instrument Check', icon: 'fact_check' },
  { id: 'submissions', label: 'Submissions', icon: 'upload_file' },
  { id: 'marking', label: 'Marking Studio', icon: 'grading' },
  { id: 'analytics', label: 'CLO Analytics', icon: 'analytics' },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activePage,
    setActivePage,
    compliancePercent,
    markedTotalCount,
    instrument,
    pendingSubmissionsCount,
    toastMessage,
  } = useCloCheck();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const openFails = instrument.rules.filter((r) => r.status === 'fail').length;

  const handleNav = (id: PageId) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-background text-on-background">
      {/* Subtle ambient background accents for glassmorphism depth */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-80 h-80 rounded-full bg-secondary-fixed/30 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-tertiary-fixed/25 blur-3xl" />
      </div>

      {/* TopNavBar */}
      <header className="sticky top-0 z-40 flex justify-between items-center w-full px-6 h-16 bg-surface-container-lowest/85 backdrop-blur-md border-b border-outline-variant/40 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            aria-label="Toggle navigation"
            className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container transition-all duration-200"
            onClick={() => setMobileMenuOpen((v) => !v)}
            type="button"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <button
            className="flex items-center gap-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container rounded-lg"
            onClick={() => handleNav('home')}
            type="button"
          >
            <img
              alt="UniKL BMI Logo"
              className="h-9 w-9 rounded-lg object-contain bg-surface-container-lowest border border-outline-variant/40 p-0.5 shrink-0"
              referrerPolicy="no-referrer"
              src={ASSETS.logo}
            />
            <span className="font-display text-[18px] leading-[26px] font-bold tracking-tight text-primary whitespace-nowrap">
              CLOCheck | UniKL BMI
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 relative">
          <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold tabular-nums whitespace-nowrap">
            BMB23303
          </span>
          <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[12px] font-semibold whitespace-nowrap">
            Course Leader
          </span>

          {/* Notifications Trigger & Popover */}
          <div className="relative">
            <button
              aria-label="Notifications"
              className="relative p-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all duration-200 active:scale-95 cursor-pointer"
              onClick={() => setNotifOpen((v) => !v)}
              type="button"
            >
              <span className="material-symbols-outlined">notifications</span>
              {(openFails > 0 || pendingSubmissionsCount > 0) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary-container" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl glass-elevated border border-outline-variant/60 p-3 shadow-xl z-50 space-y-2">
                <div className="flex items-center justify-between px-1 pb-2 border-b border-outline-variant/40">
                  <span className="text-[13px] font-semibold text-on-surface">
                    APC &amp; Audit Alerts
                  </span>
                  <button
                    className="text-[11px] font-semibold text-secondary hover:underline cursor-pointer"
                    onClick={() => setNotifOpen(false)}
                    type="button"
                  >
                    Close
                  </button>
                </div>
                {openFails > 0 && (
                  <button
                    className="w-full text-left p-2.5 rounded-lg bg-error-container/40 hover:bg-error-container/60 transition-colors cursor-pointer"
                    onClick={() => {
                      setNotifOpen(false);
                      handleNav('instrument');
                    }}
                    type="button"
                  >
                    <p className="text-[12px] font-semibold text-on-error-container">
                      IC-09 Validation Fail Open
                    </p>
                    <p className="text-[12px] text-on-surface-variant mt-0.5">
                      Lab 1 PC/HOS validation field requires sign-off or override.
                    </p>
                  </button>
                )}
                <button
                  className="w-full text-left p-2.5 rounded-lg bg-secondary-fixed/40 hover:bg-secondary-fixed/70 transition-colors cursor-pointer"
                  onClick={() => {
                    setNotifOpen(false);
                    handleNav('marking');
                  }}
                  type="button"
                >
                  <p className="text-[12px] font-semibold text-on-secondary-fixed">
                    W8 ECITIE Mark Release Due
                  </p>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">
                    {pendingSubmissionsCount} Lab 1 reports pending marking before 13 Dec 2026.
                  </p>
                </button>
                <button
                  className="w-full text-left p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer"
                  onClick={() => {
                    setNotifOpen(false);
                    handleNav('timeline');
                  }}
                  type="button"
                >
                  <p className="text-[12px] font-semibold text-on-surface">
                    W9 Upcoming Conduct: Lab 2
                  </p>
                  <p className="text-[12px] text-on-surface-variant mt-0.5">
                    Scheduled for 14–20 Dec 2026 (CLO2).
                  </p>
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 pl-2">
            <img
              alt="Dr. Ahmad Razak profile avatar"
              className="w-9 h-9 rounded-full object-cover border border-outline-variant/60 shrink-0"
              referrerPolicy="no-referrer"
              src={ASSETS.avatar}
            />
            <div className="hidden xl:block text-left">
              <p className="text-[12px] leading-[16px] font-semibold text-on-surface whitespace-nowrap">
                Dr. Ahmad Razak
              </p>
              <p className="text-[11px] leading-[14px] font-semibold text-on-surface-variant whitespace-nowrap">
                Medical Electronics
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 bg-primary-container/30 backdrop-blur-xs z-20 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SideNavBar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 w-64 z-30 flex flex-col justify-between p-4 bg-surface-container-lowest/90 backdrop-blur-md border-r border-outline-variant/40 shadow-sm transform transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Course Badge Header */}
          <div className="p-3.5 rounded-xl bg-surface-container-low/90 border border-outline-variant/40 flex items-center gap-3">
            <img
              alt="UniKL BMI BMB23303 course badge"
              className="w-10 h-10 rounded-lg object-cover border border-outline-variant/40 shrink-0"
              referrerPolicy="no-referrer"
              src={ASSETS.courseBadge}
            />
            <div className="min-w-0">
              <p className="font-display text-[16px] font-bold text-primary truncate">
                BMB23303
              </p>
              <p className="text-[11px] font-semibold text-on-surface-variant truncate">
                Oct 2026 Semester
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Primary Sidebar Navigation" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 py-2.5 pr-3 rounded-lg text-left transition-all duration-150 active:scale-[0.99] cursor-pointer ${
                    isActive
                      ? 'text-primary font-bold border-l-4 border-secondary pl-3 bg-surface-container/75 rounded-l-none'
                      : 'text-on-surface-variant font-medium text-[14px] pl-4 hover:bg-surface-container hover:text-on-surface'
                  }`}
                  onClick={() => handleNav(item.id)}
                  type="button"
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isActive ? 'material-symbols-filled' : ''
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Contextual Bottom Status Card (adapts cleanly per view like Stitch designs) */}
        {activePage === 'marking' ? (
          <div className="p-3.5 rounded-xl bg-surface-container-low/90 border border-outline-variant/40">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-on-surface-variant">
                Lab 1 Grading Progress
              </span>
              <span className="text-[12px] font-semibold text-primary tabular-nums">
                {markedTotalCount} / 32
              </span>
            </div>
            <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-container rounded-full transition-all duration-300"
                style={{ width: `${Math.round((markedTotalCount / 32) * 100)}%` }}
              />
            </div>
          </div>
        ) : activePage === 'instrument' ? (
          <div className="p-3.5 rounded-xl bg-surface-container-low/90 border border-outline-variant/40">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-on-surface-variant">
                Audit Readiness
              </span>
              <span className="text-[12px] font-semibold text-secondary tabular-nums">
                {openFails === 0 ? '100%' : '67%'}
              </span>
            </div>
            <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-secondary-container rounded-full transition-all duration-300"
                style={{ width: openFails === 0 ? '100%' : '67%' }}
              />
            </div>
            <p className="mt-2 text-[12px] text-on-surface-variant">
              {openFails === 0
                ? 'All instrument rules verified'
                : `${openFails} open Fail blocks release`}
            </p>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-surface-container-low/80 border border-outline-variant/40">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-on-surface-variant">
                CLO Compliance
              </span>
              <span className="text-[12px] font-semibold text-primary tabular-nums">
                {compliancePercent}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
              <div
                className="h-full bg-secondary-container rounded-full transition-all duration-300"
                style={{ width: `${compliancePercent}%` }}
              />
            </div>
            <p className="mt-2 text-[12px] leading-[17px] text-on-surface-variant">
              Introduction to Medical Devices and System
            </p>
          </div>
        )}
      </aside>

      {/* Main Content Canvas */}
      <main className="lg:pl-64 min-h-[calc(100vh-4rem)]">{children}</main>

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl glass-elevated border border-outline-variant/60 text-on-surface shadow-lg no-print"
          role="status"
        >
          <span className="material-symbols-outlined text-secondary text-[20px]">
            check_circle
          </span>
          <span className="text-[13px] font-medium">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
