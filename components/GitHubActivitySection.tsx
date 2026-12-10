import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Github, GitCommit, Flame, Trophy, FolderGit2, Users, Calendar, ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  created_at: string;
  html_url: string;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total: { lastYear?: number; [key: string]: number | undefined };
  contributions: ContributionDay[];
}

const GITHUB_USERNAME = 'dhanush-prabu';
const CACHE_KEY = 'github_activity_cache_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#121215] border-[#1E1E22]',
  1: 'bg-[#3B3309] border-[#52460C]',
  2: 'bg-[#7A680D] border-[#9E8610]',
  3: 'bg-[#C4A612] border-[#E0BE15]',
  4: 'bg-[#F7D917] border-[#FFF066] shadow-[0_0_10px_rgba(247,217,23,0.45)]',
};

function computeStreaks(days: ContributionDay[]): { current: number; longest: number } {
  if (!days.length) return { current: 0, longest: 0 };
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

  let longest = 0;
  let running = 0;
  for (const d of sorted) {
    if (d.count > 0) {
      running++;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  // Current streak: start from latest day (or day before if today is 0)
  let current = 0;
  let idx = sorted.length - 1;
  if (idx >= 0 && sorted[idx].count === 0) {
    idx--;
  }
  while (idx >= 0 && sorted[idx].count > 0) {
    current++;
    idx--;
  }

  return { current, longest };
}

function formatReadableDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const AnimatedNumber: React.FC<{ value: number; triggerKey: string }> = ({ value, triggerKey }) => {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.textContent = value.toLocaleString();
      return;
    }

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        val: value,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = Math.round(counter.val).toLocaleString();
        },
      });
    }, spanRef);

    return () => ctx.revert();
  }, [value, triggerKey]);

  return <span ref={spanRef}>{value.toLocaleString()}</span>;
};

const GitHubActivitySection: React.FC = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [totalLastYear, setTotalLastYear] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadGitHubData() {
      try {
        // Check sessionStorage cache first to respect rate limits
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.ts < CACHE_TTL_MS && cached.user && cached.contrib) {
            if (!cancelled) {
              setUser(cached.user);
              setContributions(cached.contrib.contributions || []);
              setTotalLastYear(cached.contrib.total?.lastYear ?? null);
              setLoading(false);
            }
            return;
          }
        }

        const [userRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`),
        ]);

        if (!userRes.ok || !contribRes.ok) {
          throw new Error('Unable to retrieve live GitHub activity right now.');
        }

        const userData: GitHubUser = await userRes.json();
        const contribData: ContributionsResponse = await contribRes.json();

        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ ts: Date.now(), user: userData, contrib: contribData })
        );

        if (!cancelled) {
          setUser(userData);
          setContributions(contribData.contributions || []);
          setTotalLastYear(contribData.total?.lastYear ?? null);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'GitHub data unavailable.');
          setLoading(false);
        }
      }
    }

    loadGitHubData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Build 7-row week columns & month markers
  const { weeks, monthLabels, streaks, computedTotal } = useMemo(() => {
    if (!contributions.length) {
      return { weeks: [], monthLabels: [], streaks: { current: 0, longest: 0 }, computedTotal: 0 };
    }

    const sorted = [...contributions].sort((a, b) => a.date.localeCompare(b.date));
    const totalSum = sorted.reduce((acc, d) => acc + d.count, 0);
    const streakStats = computeStreaks(sorted);

    // Pad front so first column starts on Sunday (0)
    const firstDate = new Date(sorted[0].date + 'T00:00:00');
    const padCount = firstDate.getDay();
    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: padCount }, () => null),
      ...sorted,
    ];

    const weekCols: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      weekCols.push(slice);
    }

    // Derive month labels at the week column where a new month begins
    const labels: { label: string; colIndex: number }[] = [];
    let lastMonth = -1;
    weekCols.forEach((col, colIndex) => {
      const validDay = col.find((d) => d !== null);
      if (!validDay) return;
      const month = Number(validDay.date.split('-')[1]) - 1;
      if (month !== lastMonth) {
        lastMonth = month;
        const monthName = new Date(2026, month, 1).toLocaleDateString('en-US', { month: 'short' });
        if (labels.length > 0 && colIndex - labels[labels.length - 1].colIndex < 3) {
          labels.pop();
        }
        labels.push({ label: monthName, colIndex });
      }
    });

    return {
      weeks: weekCols,
      monthLabels: labels,
      streaks: streakStats,
      computedTotal: totalLastYear ?? totalSum,
    };
  }, [contributions, totalLastYear]);

  // GSAP entrance & heatmap column wave animation
  useEffect(() => {
    if (loading || error || !weeks.length) return;
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gh-week-col',
        { opacity: 0, scaleY: 0.7 },
        {
          opacity: 1,
          scaleY: 1,
          duration: 0.45,
          stagger: 0.008,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.gh-stat-card',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );

      gsap.to('.gh-abstract-float', {
        y: -8,
        rotation: 2.5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [loading, error, weeks.length]);

  const joinedYear = user?.created_at ? new Date(user.created_at).getFullYear() : 2022;

  return (
    <section
      ref={sectionRef}
      id="github"
      className="py-12 sm:py-16 md:py-22 scroll-mt-24 relative overflow-hidden"
    >
      {/* Subtle Background Grain, Ambient Yellow Light & Orbital Abstract Geometry */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 ink-grain opacity-50" />
        <div className="absolute -top-24 right-1/4 w-[460px] max-w-full h-[460px] bg-[radial-gradient(circle,_rgba(247,217,23,0.06)_0%,_transparent_70%)] blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[380px] max-w-full h-[380px] bg-[radial-gradient(circle,_rgba(20,184,166,0.04)_0%,_transparent_70%)] blur-3xl" />

        {/* Upper-Right Orbital Arcs & Flowing Line */}
        <svg viewBox="0 0 600 260" className="gh-abstract-float absolute -right-14 -top-2 w-80 sm:w-[480px] opacity-35" fill="none">
          <path d="M40 200 C 160 40, 360 220, 560 45" stroke="#F7D917" strokeWidth="1.25" strokeDasharray="5 6" />
          <ellipse cx="445" cy="110" rx="115" ry="48" transform="rotate(-14 445 110)" stroke="#F7D917" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="445" cy="110" r="68" stroke="#27272A" strokeWidth="1.25" />
          <circle cx="560" cy="45" r="5" fill="#F7D917" />
          <circle cx="332" cy="126" r="3.5" fill="#14B8A6" />
        </svg>

        {/* Partially Cropped Lower-Left Geometric Ring */}
        <svg viewBox="0 0 220 220" className="absolute -left-20 -bottom-16 w-52 sm:w-64 opacity-25" fill="none">
          <circle cx="110" cy="110" r="92" stroke="#F7D917" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="110" cy="110" r="58" stroke="#27272A" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12 pb-5 border-b border-[#1E1E22]">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F7D917]">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
              <span>Live Telemetry // Open Source Activity</span>
            </div>
            <h2 className="font-['Anton',sans-serif] text-4xl sm:text-6xl md:text-7xl text-[#F4F3EE] tracking-tight uppercase leading-[0.95]">
              GitHub <span className="font-serif italic lowercase font-normal text-[#F7D917]">contribution</span> pulse
            </h2>
          </div>

          <a
            href={user?.html_url || `https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F7D917] text-[#050505] hover:bg-[#F4F3EE] font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 min-h-[44px] self-start md:self-auto"
          >
            <Github className="w-4 h-4 shrink-0" />
            <span>@{GITHUB_USERNAME}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="rounded-2xl border border-[#1E1E22] bg-[#0C0C0E] p-8 sm:p-12 text-center font-mono text-xs text-[#8E8E93]">
            Synchronizing live contribution telemetry for @{GITHUB_USERNAME}...
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-[#FF3B1D]/40 bg-[#0C0C0E] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-mono text-xs text-[#F4F3EE]/85">{error}</p>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#F7D917] text-[#050505] font-mono text-xs font-bold uppercase"
            >
              View on GitHub
            </a>
          </div>
        )}

        {/* Loaded Live Composition */}
        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* LEFT COLUMN: Profile Glass Panel + Developer Statistics */}
            <div className="lg:col-span-4 space-y-4">

              {/* Profile Overview */}
              <div className="gh-stat-card relative rounded-2xl border border-[#27272A] hover:border-[#F7D917]/50 bg-[#0C0C0E]/90 backdrop-blur-md p-5 space-y-4 overflow-hidden transition-all duration-300">
                <div className="flex items-center gap-3.5">
                  <div className="relative shrink-0">
                    <img
                      src={user?.avatar_url || 'https://avatars.githubusercontent.com/u/96951861?v=4'}
                      alt="Dhanush Prabhu GitHub avatar"
                      width="64"
                      height="64"
                      loading="lazy"
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#F7D917]"
                    />
                    <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded bg-[#050505] border border-[#14B8A6]/40 font-mono text-[8px] font-bold text-[#14B8A6]">
                      LIVE
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-serif font-bold text-xl text-[#F4F3EE] truncate">
                      Dhanush Prabhu
                    </h3>
                    <p className="font-mono text-xs text-[#F7D917]">
                      @{user?.login || GITHUB_USERNAME}
                    </p>
                    <p className="font-mono text-[10px] text-[#8E8E93] flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3 text-[#14B8A6]" />
                      <span>Member since {joinedYear}</span>
                    </p>
                  </div>
                </div>

                {/* Compact Profile Metrics */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#1E1E22] text-center">
                  <div className="p-2 rounded-lg bg-[#050505] border border-[#1E1E22] hover:border-[#F7D917]/40 hover:-translate-y-0.5 transition-all duration-200">
                    <FolderGit2 className="w-3.5 h-3.5 text-[#F7D917] mx-auto mb-1" />
                    <span className="font-['Anton',sans-serif] text-xl text-[#F4F3EE] block leading-none">
                      <AnimatedNumber value={user?.public_repos ?? 0} triggerKey="repos" />
                    </span>
                    <span className="font-mono text-[9px] text-[#8E8E93] uppercase">Repos</span>
                  </div>

                  <div className="p-2 rounded-lg bg-[#050505] border border-[#1E1E22] hover:border-[#F7D917]/40 hover:-translate-y-0.5 transition-all duration-200">
                    <Users className="w-3.5 h-3.5 text-[#14B8A6] mx-auto mb-1" />
                    <span className="font-['Anton',sans-serif] text-xl text-[#F4F3EE] block leading-none">
                      <AnimatedNumber value={user?.followers ?? 0} triggerKey="followers" />
                    </span>
                    <span className="font-mono text-[9px] text-[#8E8E93] uppercase">Followers</span>
                  </div>

                  <div className="p-2 rounded-lg bg-[#050505] border border-[#1E1E22] hover:border-[#F7D917]/40 hover:-translate-y-0.5 transition-all duration-200">
                    <Calendar className="w-3.5 h-3.5 text-[#8E8E93] mx-auto mb-1" />
                    <span className="font-['Anton',sans-serif] text-xl text-[#F4F3EE] block leading-none">
                      {joinedYear}
                    </span>
                    <span className="font-mono text-[9px] text-[#8E8E93] uppercase">Joined</span>
                  </div>
                </div>
              </div>

              {/* Developer Streak & Total Statistics */}
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-3">
                <div className="gh-stat-card rounded-xl border border-[#1E1E22] hover:border-[#F7D917]/50 hover:-translate-y-0.5 transition-all duration-200 bg-[#0C0C0E] p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-1">
                  <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#8E8E93] uppercase">
                    <GitCommit className="w-4 h-4 text-[#F7D917] shrink-0" />
                    <span>Yearly Total</span>
                  </div>
                  <span className="font-['Anton',sans-serif] text-2xl sm:text-3xl text-[#F7D917] tracking-tight">
                    <AnimatedNumber value={computedTotal} triggerKey="total" />
                  </span>
                </div>

                <div className="gh-stat-card rounded-xl border border-[#1E1E22] hover:border-[#F7D917]/50 hover:-translate-y-0.5 transition-all duration-200 bg-[#0C0C0E] p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-1">
                  <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#8E8E93] uppercase">
                    <Flame className="w-4 h-4 text-[#14B8A6] shrink-0" />
                    <span>Current Streak</span>
                  </div>
                  <span className="font-['Anton',sans-serif] text-2xl sm:text-3xl text-[#F4F3EE] tracking-tight">
                    <AnimatedNumber value={streaks.current} triggerKey="current" /> <span className="font-mono text-xs text-[#8E8E93]">days</span>
                  </span>
                </div>

                <div className="gh-stat-card rounded-xl border border-[#1E1E22] hover:border-[#F7D917]/50 hover:-translate-y-0.5 transition-all duration-200 bg-[#0C0C0E] p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-1">
                  <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-[#8E8E93] uppercase">
                    <Trophy className="w-4 h-4 text-[#F7D917] shrink-0" />
                    <span>Longest Streak</span>
                  </div>
                  <span className="font-['Anton',sans-serif] text-2xl sm:text-3xl text-[#F4F3EE] tracking-tight">
                    <AnimatedNumber value={streaks.longest} triggerKey="longest" /> <span className="font-mono text-xs text-[#8E8E93]">days</span>
                  </span>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Custom 12-Month Contribution Heatmap */}
            <div className="lg:col-span-8 rounded-2xl border border-[#27272A] bg-[#0C0C0E]/95 backdrop-blur-md p-4 sm:p-6 space-y-4">

              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1E1E22]">
                <div>
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#F7D917] font-bold block">
                    12-Month Contribution Matrix
                  </span>
                  <span className="font-sans text-xs text-[#8E8E93]">
                    {computedTotal.toLocaleString()} verified contributions over the past year
                  </span>
                </div>

                {/* Live Hover / Tap Tooltip Readout */}
                <div className="px-3 py-1.5 rounded-full bg-[#050505] border border-[#27272A] font-mono text-[10px] sm:text-xs text-[#F4F3EE] min-h-[30px] flex items-center">
                  {activeDay ? (
                    <span>
                      <strong className="text-[#F7D917]">{activeDay.count}</strong> contribution{activeDay.count === 1 ? '' : 's'} on{' '}
                      <span className="text-[#8E8E93]">{formatReadableDate(activeDay.date)}</span>
                    </span>
                  ) : (
                    <span className="text-[#8E8E93]">Hover or tap any cell to inspect</span>
                  )}
                </div>
              </div>

              {/* Month Labels Row */}
              <div className="relative h-4 font-mono text-[9px] sm:text-[10px] text-[#8E8E93] select-none">
                {monthLabels.map((m, i) => {
                  const leftPct = (m.colIndex / Math.max(weeks.length, 1)) * 100;
                  // Skip crowded adjacent labels on very narrow screens
                  const hideOnMobile = i % 2 === 1 ? 'hidden sm:inline' : '';
                  return (
                    <span
                      key={`${m.label}-${m.colIndex}`}
                      className={`absolute top-0 ${hideOnMobile}`}
                      style={{ left: `${leftPct}%` }}
                    >
                      {m.label}
                    </span>
                  );
                })}
              </div>

              {/* Fluid 53-Column × 7-Row Heatmap Grid (Zero Horizontal Overflow) */}
              <div
                ref={gridRef}
                className="grid gap-[1.5px] sm:gap-[3px] w-full"
                style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                role="grid"
                aria-label="GitHub 12-month contribution heatmap"
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="gh-week-col flex flex-col gap-[1.5px] sm:gap-[3px]">
                    {week.map((day, dIdx) =>
                      day ? (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setActiveDay(day)}
                          onFocus={() => setActiveDay(day)}
                          onClick={() => setActiveDay(day)}
                          title={`${day.count} contributions on ${formatReadableDate(day.date)}`}
                          aria-label={`${day.count} contributions on ${formatReadableDate(day.date)}`}
                          className={`w-full aspect-square rounded-[2px] sm:rounded-[3px] border transition-transform duration-150 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-[#F7D917] cursor-pointer ${
                            LEVEL_STYLES[day.level]
                          }`}
                        />
                      ) : (
                        <span key={`empty-${wIdx}-${dIdx}`} className="w-full aspect-square" aria-hidden="true" />
                      )
                    )}
                  </div>
                ))}
              </div>

              {/* Less -> More Legend */}
              <div className="pt-2 border-t border-[#1E1E22] flex items-center justify-between font-mono text-[10px] text-[#8E8E93]">
                <span>SOURCE: GITHUB GRAPHQL / PUBLIC API</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  {([0, 1, 2, 3, 4] as const).map((lvl) => (
                    <span
                      key={lvl}
                      className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] border ${LEVEL_STYLES[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default GitHubActivitySection;
