'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryCharging,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderPlus,
  Github,
  Globe,
  Layers,
  Megaphone,
  Plus,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wifi,
  X,
} from 'lucide-react';
import {
  androidApps,
  comingSoonSlots,
  marketingCampaigns,
  resumeConfig,
  websiteProjects,
  type AndroidAppItem,
  type MarketingCampaign,
  type WebsiteProject,
} from '@/data/portfolioItems';
import type { TabletAppId } from './Navbar';

type FilterTab = 'All' | 'Websites' | 'Android Apps' | 'Marketing & Docs';

const osEase = [0.22, 1, 0.36, 1] as const;

const filterTabs: FilterTab[] = ['All', 'Websites', 'Android Apps', 'Marketing & Docs'];

const squircleApps: {
  id: Exclude<TabletAppId, null>;
  label: string;
  sublabel: string;
  gradient: string;
  icon: typeof FileText;
}[] = [
  {
    id: 'resume',
    label: 'Resume.pdf',
    sublabel: 'CV & Skills',
    gradient: 'from-rose-500 to-orange-500',
    icon: FileText,
  },
  {
    id: 'marketing',
    label: 'Growth & Ads',
    sublabel: 'SEO & Meta',
    gradient: 'from-emerald-400 to-cyan-500',
    icon: TrendingUp,
  },
  {
    id: 'android',
    label: 'Inventra',
    sublabel: 'Android Apps',
    gradient: 'from-indigo-500 to-violet-600',
    icon: Smartphone,
  },
  {
    id: 'coming-soon',
    label: '+ Coming Soon',
    sublabel: 'Add Slots',
    gradient: 'from-slate-600 to-slate-800',
    icon: FolderPlus,
  },
];

export default function ProjectsHubSection() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [activeApp, setActiveApp] = useState<TabletAppId>(null);
  const [inspectedSite, setInspectedSite] = useState<WebsiteProject | null>(null);
  const [selectedAndroidApp, setSelectedAndroidApp] = useState<AndroidAppItem>(androidApps[0]);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [marketingFilter, setMarketingFilter] = useState<'All' | MarketingCampaign['channel']>('All');
  const [resumeViewMode, setResumeViewMode] = useState<'summary' | 'pdf'>('summary');
  const [clock, setClock] = useState('09:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleExternalOpen = (event: Event) => {
      const custom = event as CustomEvent<{ app: TabletAppId }>;
      if (custom.detail) {
        setInspectedSite(null);
        setActiveApp(custom.detail.app);
        if (custom.detail.app === null) {
          setActiveFilter('All');
        }
      }
    };
    window.addEventListener('aryan-os:open', handleExternalOpen);
    return () => window.removeEventListener('aryan-os:open', handleExternalOpen);
  }, []);

  const closeOverlay = () => {
    setActiveApp(null);
    setInspectedSite(null);
  };

  const openApp = (appId: Exclude<TabletAppId, null>) => {
    setInspectedSite(null);
    setActiveApp(appId);
  };

  const filteredMarketing =
    marketingFilter === 'All'
      ? marketingCampaigns
      : marketingCampaigns.filter((c) => c.channel === marketingFilter);

  const showWebsites = activeFilter === 'All' || activeFilter === 'Websites';
  const showAppsPanel =
    activeFilter === 'All' ||
    activeFilter === 'Android Apps' ||
    activeFilter === 'Marketing & Docs';

  const visibleSquircleApps = squircleApps.filter((app) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Android Apps') return app.id === 'android' || app.id === 'coming-soon';
    if (activeFilter === 'Marketing & Docs')
      return app.id === 'marketing' || app.id === 'resume' || app.id === 'coming-soon';
    return false;
  });

  const activeWindowTitle =
    inspectedSite?.title ||
    (activeApp === 'resume'
      ? 'Resume.pdf'
      : activeApp === 'marketing'
      ? 'Growth & Ads'
      : activeApp === 'android'
      ? 'Android Apps'
      : activeApp === 'coming-soon'
      ? 'Project Slots'
      : 'Home Screen');

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F0FDF4]/80 to-[#F8FAFC]"
    >
      {/* Subtle Indigo & Mint Ambient Glows */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/4 w-[480px] h-[360px] rounded-full bg-[#6EE7B7]/25 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 right-1/4 w-[460px] h-[340px] rounded-full bg-[#1A1446]/10 blur-[120px] pointer-events-none"
      />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-semibold uppercase tracking-[0.16em] mb-4">
            <Sparkles size={13} />
            Interactive Portfolio Hub
          </span>
          <h2 className="section-title">
            Projects &amp; <span className="text-emerald-600">AryanOS 15</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            Explore live web platforms, native Kotlin apps, growth campaigns, and my resume inside an
            interactive tablet workspace.
          </p>
        </div>

        {/* Sleek Dark-Bezel Tablet Chassis (Phone viewport on <640px, Horizontal Tablet on desktop) */}
        <div className="mx-auto max-w-6xl">
          <div className="relative rounded-[2.25rem] border-[6px] sm:border-[10px] border-[#0B0F19] shadow-2xl bg-gradient-to-br from-[#1A1446] via-[#1E293B] to-[#0F172A] p-3.5 sm:p-5 md:p-6 overflow-hidden lg:aspect-[16/10] min-h-[640px] sm:min-h-[600px] flex flex-col justify-between">
            {/* Tablet Wallpaper Ambient Glows */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#38BDF8]/20 blur-[90px] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#4ADE80]/20 blur-[90px] pointer-events-none"
            />

            {/* Mobile Top Notch (Visible <640px) */}
            <div className="sm:hidden flex justify-center mb-2 relative z-20" aria-hidden="true">
              <div className="w-20 h-1.5 rounded-full bg-white/20" />
            </div>

            {/* ==============================================================
             * ZONE 1A: TOP TABLET STATUS BAR
             * ============================================================== */}
            <div className="relative z-20 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-white/10">
              {/* Left: AryanOS 15 + System Icons */}
              <div className="flex items-center justify-between sm:justify-start gap-3 text-white">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
                  <span className="text-xs sm:text-sm font-semibold tracking-tight">
                    AryanOS 15
                  </span>
                </div>

                {/* Live Clock + Status Pill */}
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-slate-100">
                  <span>{clock}</span>
                  <span className="text-white/30">|</span>
                  <span className="text-[#6EE7B7] truncate max-w-[110px]">{activeWindowTitle}</span>
                </div>

                <div className="flex sm:hidden items-center gap-1.5 text-slate-300">
                  <Wifi size={13} />
                  <BatteryCharging size={14} className="text-[#4ADE80]" />
                </div>
              </div>

              {/* Right: Quick Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar">
                {filterTabs.map((tab) => {
                  const isActive = activeFilter === tab && !activeApp && !inspectedSite;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setActiveApp(null);
                        setInspectedSite(null);
                        setActiveFilter(tab);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-white text-[#0B0F19] shadow-sm'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
                <div className="hidden sm:flex items-center gap-1.5 pl-2 text-slate-300">
                  <Wifi size={13} />
                  <BatteryCharging size={15} className="text-[#4ADE80]" />
                </div>
              </div>
            </div>

            {/* ==============================================================
             * MAIN TABLET SCREEN VIEWPORT (Home Grid OR Active App Window)
             * ============================================================== */}
            <div className="relative z-10 flex-1 my-3 sm:my-4 overflow-y-auto hide-scrollbar pr-0.5">
              <AnimatePresence mode="wait">
                {/* ----------------------------------------------------------
                 * HOME SCREEN: BENTO WEBSITES + SQUIRCLE APP GRID
                 * ---------------------------------------------------------- */}
                {!activeApp && !inspectedSite ? (
                  <motion.div
                    key="home-screen"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3, ease: osEase }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full items-start"
                  >
                    {/* ZONE 2: Left/Center Boxy Bento Widgets for Website Projects */}
                    {showWebsites && (
                      <div
                        className={`${
                          showAppsPanel ? 'lg:col-span-8' : 'lg:col-span-12'
                        } grid grid-cols-1 sm:grid-cols-2 gap-3.5`}
                      >
                        {websiteProjects.map((site) => (
                          <div
                            key={site.id}
                            className="rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 p-3.5 sm:p-4 transition-all flex flex-col justify-between group"
                          >
                            <div>
                              {/* Live Preview Thumbnail Banner */}
                              <div className="relative rounded-xl aspect-video overflow-hidden mb-3 border border-white/15 bg-slate-900/60">
                                {site.thumbnail ? (
                                  <img
                                    src={site.thumbnail}
                                    alt={`${site.title} preview`}
                                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                  />
                                ) : (
                                  <div
                                    className={`w-full h-full bg-gradient-to-br ${site.accentGradient} p-3 flex flex-col justify-between relative`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-white/80" />
                                        <span className="w-2 h-2 rounded-full bg-white/50" />
                                        <span className="w-2 h-2 rounded-full bg-white/30" />
                                      </div>
                                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-black/25 text-white backdrop-blur-sm">
                                        {site.year}
                                      </span>
                                    </div>
                                    <div>
                                      <p className="text-[10px] uppercase tracking-wider text-white/85 font-semibold">
                                        {site.tagline}
                                      </p>
                                      <p className="text-sm sm:text-base font-bold text-white leading-tight">
                                        {site.title}
                                      </p>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Title + Tech Stack Badges */}
                              <div className="flex items-start justify-between gap-2 mb-1.5">
                                <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                                  {site.title}
                                </h3>
                                {site.isPlaceholder && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-slate-200 shrink-0">
                                    Slot
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap gap-1 mb-2">
                                {site.techStack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-2 py-0.5 rounded-md bg-white/10 border border-white/10 text-[10px] font-medium text-slate-200"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>

                              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                                {site.summary}
                              </p>
                            </div>

                            {/* Direct Actions: Live Site ↗ & Inspect */}
                            <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                              <a
                                href={site.liveUrl}
                                target={site.liveUrl.startsWith('#') ? undefined : '_blank'}
                                rel={
                                  site.liveUrl.startsWith('#') ? undefined : 'noopener noreferrer'
                                }
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-[#0B0F19] text-xs font-semibold hover:bg-emerald-300 transition-colors"
                              >
                                <span>Live Site</span>
                                <ArrowUpRight size={13} />
                              </a>
                              <button
                                type="button"
                                onClick={() => setInspectedSite(site)}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors"
                              >
                                <Eye size={13} />
                                <span>Inspect</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* ZONE 3: Right Android Squircle App Grid */}
                    {showAppsPanel && (
                      <div
                        className={`${
                          showWebsites ? 'lg:col-span-4' : 'lg:col-span-12'
                        } flex flex-col gap-3.5`}
                      >
                        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-[11px] uppercase tracking-wider text-emerald-300 font-semibold">
                                Apps &amp; Docs
                              </p>
                              <h3 className="text-sm font-semibold text-white">
                                Tap an icon to launch
                              </h3>
                            </div>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-200 border border-white/15">
                              {visibleSquircleApps.length} Apps
                            </span>
                          </div>

                          <div
                            className={`grid ${
                              showWebsites ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
                            } gap-4`}
                          >
                            {visibleSquircleApps.map((app) => {
                              const Icon = app.icon;
                              return (
                                <button
                                  key={app.id}
                                  type="button"
                                  onClick={() => openApp(app.id)}
                                  className="group flex flex-col items-center text-center focus:outline-none"
                                >
                                  <div
                                    className={`w-16 h-16 rounded-[18px] bg-gradient-to-br ${app.gradient} shadow-md flex items-center justify-center text-white border border-white/25 group-hover:scale-105 group-active:scale-95 transition-transform duration-200`}
                                  >
                                    <Icon size={26} strokeWidth={2} />
                                  </div>
                                  <span className="mt-2 text-xs font-semibold text-white leading-tight">
                                    {app.label}
                                  </span>
                                  <span className="text-[10px] text-slate-300 mt-0.5">
                                    {app.sublabel}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Quick Inventra Preview Card inside Right Column */}
                        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-wider text-indigo-200 font-semibold">
                              Featured Kotlin App
                            </p>
                            <p className="text-sm font-semibold text-white truncate">
                              Inventra Inventory
                            </p>
                            <p className="text-xs text-slate-300 truncate">
                              Jetpack Compose · Clean Arch
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => openApp('android')}
                            className="shrink-0 px-3 py-1.5 rounded-xl bg-white text-[#0B0F19] text-xs font-semibold hover:bg-emerald-300 transition-colors inline-flex items-center gap-1"
                          >
                            <span>Open</span>
                            <ChevronRight size={13} />
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : inspectedSite ? (
                  /* --------------------------------------------------------
                   * IN-TABLET WEBSITE INSPECT SHEET
                   * -------------------------------------------------------- */
                  <motion.div
                    key={`inspect-${inspectedSite.id}`}
                    initial={{ opacity: 0, y: 36, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 28, scale: 0.97 }}
                    transition={{ duration: 0.36, ease: osEase }}
                    className="rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/20 p-4 sm:p-6 text-white min-h-full"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => setInspectedSite(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        <ArrowLeft size={15} />
                        <span>← Back to Home Screen</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setInspectedSite(null)}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                        aria-label="Close inspect sheet"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-5">
                      <div className="md:col-span-5">
                        <div className="rounded-xl aspect-video overflow-hidden border border-white/15 bg-slate-800">
                          {inspectedSite.thumbnail ? (
                            <img
                              src={inspectedSite.thumbnail}
                              alt={inspectedSite.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div
                              className={`w-full h-full bg-gradient-to-br ${inspectedSite.accentGradient} p-4 flex flex-col justify-between`}
                            >
                              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/25 self-start">
                                {inspectedSite.year}
                              </span>
                              <div>
                                <p className="text-xs text-white/85">{inspectedSite.tagline}</p>
                                <p className="text-xl font-bold">{inspectedSite.title}</p>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-2 mt-4">
                          <a
                            href={inspectedSite.liveUrl}
                            target={inspectedSite.liveUrl.startsWith('#') ? undefined : '_blank'}
                            rel={
                              inspectedSite.liveUrl.startsWith('#')
                                ? undefined
                                : 'noopener noreferrer'
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0B0F19] text-xs font-semibold hover:bg-emerald-300 transition-colors"
                          >
                            <span>Open Live Site</span>
                            <ExternalLink size={13} />
                          </a>
                          {inspectedSite.githubUrl && (
                            <a
                              href={inspectedSite.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors"
                            >
                              <Github size={13} />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="md:col-span-7 space-y-4">
                        <div>
                          <h3 className="text-xl font-bold">{inspectedSite.title}</h3>
                          <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                            {inspectedSite.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {inspectedSite.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-emerald-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-2">
                            Architecture &amp; Stack Notes
                          </p>
                          <ul className="space-y-1.5 text-xs text-slate-200">
                            {inspectedSite.architecture.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-2">
                            Key Highlights
                          </p>
                          <ul className="space-y-1.5 text-xs text-slate-200">
                            {inspectedSite.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : activeApp === 'resume' ? (
                  /* --------------------------------------------------------
                   * IN-TABLET APP 1: RESUME READER (`Resume.pdf`)
                   * -------------------------------------------------------- */
                  <motion.div
                    key="app-resume"
                    initial={{ opacity: 0, scale: 0.94, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 20 }}
                    transition={{ duration: 0.36, ease: osEase }}
                    className="rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/20 p-4 sm:p-6 text-white min-h-full"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                      <button
                        type="button"
                        onClick={closeOverlay}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        <ArrowLeft size={15} />
                        <span>← Back to Home Screen</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setResumeViewMode((prev) => (prev === 'summary' ? 'pdf' : 'summary'))
                          }
                          className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium transition-colors"
                        >
                          {resumeViewMode === 'summary' ? 'Embedded PDF View' : 'Structured Summary'}
                        </button>
                        <a
                          href={resumeConfig.filePath}
                          download={resumeConfig.fileName}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0B0F19] text-xs font-semibold hover:bg-emerald-300 transition-colors"
                        >
                          <Download size={13} />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </div>

                    {resumeViewMode === 'pdf' ? (
                      <div className="mt-4 rounded-xl overflow-hidden border border-white/15 bg-slate-950 h-[360px] flex flex-col items-center justify-center">
                        <object
                          data={resumeConfig.filePath}
                          type="application/pdf"
                          className="w-full h-full"
                        >
                          <div className="p-6 text-center max-w-md space-y-3">
                            <FileText size={32} className="mx-auto text-emerald-300" />
                            <p className="text-sm font-semibold">
                              Place your PDF at <code className="text-emerald-300">public{resumeConfig.filePath}</code>
                            </p>
                            <p className="text-xs text-slate-300">
                              Once added (or updated in <code>src/data/portfolioItems.ts</code>), it
                              renders directly here and downloads via the button above.
                            </p>
                            <button
                              type="button"
                              onClick={() => setResumeViewMode('summary')}
                              className="px-4 py-1.5 rounded-full bg-white text-[#0B0F19] text-xs font-semibold"
                            >
                              View Interactive Summary
                            </button>
                          </div>
                        </object>
                      </div>
                    ) : (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-5 rounded-xl bg-white/5 border border-white/10 p-4 space-y-3">
                          <div>
                            <h3 className="text-lg font-bold">{resumeConfig.fullName}</h3>
                            <p className="text-xs text-emerald-300 font-medium mt-0.5">
                              {resumeConfig.headline}
                            </p>
                            <p className="text-[11px] text-slate-300 mt-1">
                              {resumeConfig.location}
                            </p>
                          </div>
                          <p className="text-xs text-slate-200 leading-relaxed">
                            {resumeConfig.summary}
                          </p>

                          <div className="pt-2 border-t border-white/10 space-y-2">
                            {resumeConfig.experienceHighlights.map((exp) => (
                              <div key={exp.role} className="text-xs">
                                <p className="font-semibold text-white">{exp.role}</p>
                                <p className="text-[11px] text-slate-400">
                                  {exp.org} · {exp.period}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="md:col-span-7 space-y-3">
                          {resumeConfig.skillGroups.map((group) => (
                            <div
                              key={group.category}
                              className="rounded-xl bg-white/5 border border-white/10 p-3.5"
                            >
                              <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider mb-2">
                                {group.category}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {group.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-slate-100"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : activeApp === 'marketing' ? (
                  /* --------------------------------------------------------
                   * IN-TABLET APP 2: DIGITAL MARKETING (`Growth & Ads`)
                   * -------------------------------------------------------- */
                  <motion.div
                    key="app-marketing"
                    initial={{ opacity: 0, scale: 0.94, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 20 }}
                    transition={{ duration: 0.36, ease: osEase }}
                    className="rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/20 p-4 sm:p-6 text-white min-h-full"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                      <button
                        type="button"
                        onClick={closeOverlay}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        <ArrowLeft size={15} />
                        <span>← Back to Home Screen</span>
                      </button>

                      <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar">
                        {(
                          [
                            'All',
                            'SEO Audit',
                            'Meta & Google Ads',
                            'Google Business Profile',
                            'Instagram Reels',
                          ] as const
                        ).map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            onClick={() => setMarketingFilter(ch)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors ${
                              marketingFilter === ch
                                ? 'bg-emerald-400 text-[#0B0F19] font-semibold'
                                : 'bg-white/10 text-slate-200 hover:bg-white/20'
                            }`}
                          >
                            {ch}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
                      {filteredMarketing.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl bg-white/5 border border-white/15 p-4 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-semibold">
                                {item.channel}
                              </span>
                              <span className="text-[11px] text-slate-400">{item.client}</span>
                            </div>
                            <h4 className="text-sm font-bold text-white">{item.title}</h4>
                            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-3 pt-3 border-t border-white/10">
                            <div className="grid grid-cols-3 gap-2 mb-2.5">
                              {item.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="rounded-xl bg-white/5 p-2 text-center"
                                >
                                  <p className="text-sm font-bold text-emerald-300">{m.value}</p>
                                  <p className="text-[10px] text-slate-300">{m.label}</p>
                                </div>
                              ))}
                            </div>
                            {item.caseUrl && (
                              <a
                                href={item.caseUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-sky-200"
                              >
                                <span>View Case Reel</span>
                                <ArrowUpRight size={13} />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : activeApp === 'android' ? (
                  /* --------------------------------------------------------
                   * IN-TABLET APP 3: ANDROID APPS (`Inventra` & Mobile Frame)
                   * -------------------------------------------------------- */
                  <motion.div
                    key="app-android"
                    initial={{ opacity: 0, scale: 0.94, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 20 }}
                    transition={{ duration: 0.36, ease: osEase }}
                    className="rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/20 p-4 sm:p-6 text-white min-h-full"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                      <button
                        type="button"
                        onClick={closeOverlay}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        <ArrowLeft size={15} />
                        <span>← Back to Home Screen</span>
                      </button>

                      <div className="flex items-center gap-2">
                        {androidApps.map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => {
                              setSelectedAndroidApp(app);
                              setActiveScreenIdx(0);
                            }}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                              selectedAndroidApp.id === app.id
                                ? 'bg-white text-[#0B0F19] font-semibold'
                                : 'bg-white/10 text-slate-200 hover:bg-white/20'
                            }`}
                          >
                            {app.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-5 items-center">
                      {/* Left: Mobile-Phone-Framed Preview */}
                      <div className="md:col-span-5 flex justify-center">
                        <div className="w-[230px] rounded-[2rem] border-[6px] border-[#0B0F19] bg-slate-950 p-3 shadow-2xl">
                          <div className="flex justify-center mb-2">
                            <span className="w-12 h-1 rounded-full bg-slate-700" />
                          </div>

                          <div
                            className={`rounded-2xl bg-gradient-to-br ${selectedAndroidApp.accentColor} p-3 text-white`}
                          >
                            <p className="text-[10px] uppercase tracking-wider opacity-85">
                              {selectedAndroidApp.version}
                            </p>
                            <p className="text-base font-bold">{selectedAndroidApp.name}</p>
                            <p className="text-[11px] opacity-90">{selectedAndroidApp.tagline}</p>
                          </div>

                          {/* Screen Tabs */}
                          {selectedAndroidApp.screens.length > 1 && (
                            <div className="flex gap-1 mt-2.5">
                              {selectedAndroidApp.screens.map((scr, idx) => (
                                <button
                                  key={scr.title}
                                  type="button"
                                  onClick={() => setActiveScreenIdx(idx)}
                                  className={`flex-1 py-1 rounded-lg text-[10px] font-medium transition-colors ${
                                    activeScreenIdx === idx
                                      ? 'bg-white text-[#0B0F19]'
                                      : 'bg-white/10 text-slate-300'
                                  }`}
                                >
                                  {scr.title}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Active Phone Mockup Screen */}
                          {selectedAndroidApp.screens[activeScreenIdx] && (
                            <div className="mt-2.5 rounded-xl bg-white/5 border border-white/10 p-2.5 space-y-2">
                              <p className="text-[11px] font-semibold text-emerald-300">
                                {selectedAndroidApp.screens[activeScreenIdx].subtitle}
                              </p>

                              {selectedAndroidApp.screens[activeScreenIdx].metrics && (
                                <div className="grid grid-cols-3 gap-1">
                                  {selectedAndroidApp.screens[activeScreenIdx].metrics?.map((m) => (
                                    <div
                                      key={m.label}
                                      className="rounded-lg bg-white/5 p-1.5 text-center"
                                    >
                                      <p className="text-xs font-bold text-white">{m.value}</p>
                                      <p className="text-[9px] text-slate-400">{m.label}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {selectedAndroidApp.screens[activeScreenIdx].items && (
                                <div className="space-y-1">
                                  {selectedAndroidApp.screens[activeScreenIdx].items?.map((row) => (
                                    <div
                                      key={row}
                                      className="px-2 py-1 rounded-lg bg-white/5 text-[10px] text-slate-200 truncate"
                                    >
                                      {row}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          <div className="flex justify-center mt-2.5">
                            <span className="w-16 h-1 rounded-full bg-slate-700" />
                          </div>
                        </div>
                      </div>

                      {/* Right: Feature Highlights & APK/GitHub Links */}
                      <div className="md:col-span-7 space-y-4">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                            Native Android Build
                          </span>
                          <h3 className="text-2xl font-bold mt-1">{selectedAndroidApp.name}</h3>
                          <p className="text-sm text-slate-300 mt-1">
                            {selectedAndroidApp.tagline}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {selectedAndroidApp.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-slate-100"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                            Feature Highlights
                          </p>
                          <ul className="space-y-1.5 text-xs text-slate-200">
                            {selectedAndroidApp.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {selectedAndroidApp.githubUrl && (
                            <a
                              href={selectedAndroidApp.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0B0F19] text-xs font-semibold hover:bg-emerald-300 transition-colors"
                            >
                              <Github size={14} />
                              <span>Source Code</span>
                            </a>
                          )}
                          {selectedAndroidApp.apkUrl ? (
                            <a
                              href={selectedAndroidApp.apkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-400 text-[#0B0F19] text-xs font-semibold hover:bg-emerald-300 transition-colors"
                            >
                              <Download size={14} />
                              <span>Download APK</span>
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs text-slate-300">
                              <Smartphone size={14} />
                              <span>Add apkUrl in portfolioItems.ts</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* --------------------------------------------------------
                   * IN-TABLET APP 4: COMING SOON / ADD SLOTS
                   * -------------------------------------------------------- */
                  <motion.div
                    key="app-coming-soon"
                    initial={{ opacity: 0, scale: 0.94, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 20 }}
                    transition={{ duration: 0.36, ease: osEase }}
                    className="rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/20 p-4 sm:p-6 text-white min-h-full"
                  >
                    <div className="flex items-center justify-between pb-4 border-b border-white/10">
                      <button
                        type="button"
                        onClick={closeOverlay}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                      >
                        <ArrowLeft size={15} />
                        <span>← Back to Home Screen</span>
                      </button>
                      <span className="text-xs text-slate-300">src/data/portfolioItems.ts</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                      {comingSoonSlots.map((slot) => (
                        <div
                          key={slot.id}
                          className="rounded-2xl bg-white/5 border border-dashed border-white/25 p-5 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-300 text-[10px] font-semibold">
                              {slot.category}
                            </span>
                            <span className="text-[11px] text-slate-400">{slot.eta}</span>
                          </div>
                          <h4 className="text-base font-bold flex items-center gap-2">
                            <Plus size={16} className="text-emerald-400" />
                            <span>{slot.title}</span>
                          </h4>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {slot.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ==============================================================
             * ZONE 1B: BOTTOM ANDROID-STYLE GESTURE DOCK & PILL BAR
             * ============================================================== */}
            <div className="relative z-20 pt-2 flex flex-col items-center gap-2.5">
              <div className="rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 px-3 py-2 flex items-center gap-2 sm:gap-3 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    closeOverlay();
                    setActiveFilter('Websites');
                  }}
                  title="Websites"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    !activeApp && !inspectedSite && activeFilter === 'Websites'
                      ? 'bg-white text-[#0B0F19] scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  aria-label="Websites"
                >
                  <Globe size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => openApp('android')}
                  title="Android Apps"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    activeApp === 'android'
                      ? 'bg-white text-[#0B0F19] scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  aria-label="Android Apps"
                >
                  <Smartphone size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => openApp('resume')}
                  title="Resume"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    activeApp === 'resume'
                      ? 'bg-white text-[#0B0F19] scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  aria-label="Resume"
                >
                  <FileText size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => openApp('marketing')}
                  title="Digital Marketing"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    activeApp === 'marketing'
                      ? 'bg-white text-[#0B0F19] scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  aria-label="Digital Marketing"
                >
                  <Megaphone size={18} />
                </button>

                <div className="w-px h-6 bg-white/20 hidden sm:block" />

                <button
                  type="button"
                  onClick={() => {
                    closeOverlay();
                    setActiveFilter('All');
                  }}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
                >
                  <Layers size={14} />
                  <span>Home</span>
                </button>
              </div>

              {/* Android Gesture Pill Bar (Returns to Tablet Home Screen) */}
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Return to tablet home screen"
                title={activeApp || inspectedSite ? 'Close active app & return home' : 'Home Bar'}
                className="py-1 px-4 group cursor-pointer"
              >
                <span className="block w-28 h-1 bg-white/50 group-hover:bg-white/85 rounded-full transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
