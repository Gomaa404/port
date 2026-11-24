import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplitText } from './reactbits/SplitText';

export interface PixelZoomIntroProps {
  /** Callback fired when transition into the website is completed */
  onComplete?: () => void;
  /** Children to render as the main website content */
  children?: React.ReactNode;
  /** Theme: 'light' | 'dark' */
  theme?: 'light' | 'dark';
  /** Language: 'ar' | 'en' */
  language?: 'ar' | 'en';
  /** Callback fired to report whether intro is actively playing */
  onActiveChange?: (isActive: boolean) => void;
}

type Stage =
  | 'typing'         // 1. Typing "npm run dev"
  | 'output'         // 2. Vite dev output appears with localhost link
  | 'mouse-glide'    // 3. Mouse cursor appears and glides to link
  | 'mouse-hover'    // 4. Mouse hovers over link (glow & underline)
  | 'mouse-click'    // 5. Mouse clicks down with ripple
  | 'browser-launch' // 6. Safari browser window appears + welcoming greeting screen
  | 'browser-expand' // 7. Safari window expands to full screen seamlessly
  | 'completed';     // 8. Fully entered into interactive website

// Module-level in-memory flag: resets on browser reload (F5 / Cmd+R)
// Stays true during in-app client navigation, preventing unwanted replay on internal links
let hasCompletedIntroOnce = false;

export const PixelZoomIntro: React.FC<PixelZoomIntroProps> = ({
  onComplete,
  children,
  theme = 'dark',
  language = 'ar',
  onActiveChange,
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  // ---------------------------------------------------------------------------
  // STATE MANAGEMENT
  // ---------------------------------------------------------------------------
  const [stage, setStage] = useState<Stage>(() => {
    try {
      if (typeof window !== 'undefined' && sessionStorage.getItem('portfolio_intro_seen') === 'true') {
        return 'completed';
      }
    } catch (e) {}
    if (hasCompletedIntroOnce) {
      return 'completed';
    }
    return 'typing';
  });

  const [typedCommand, setTypedCommand] = useState<string>('');
  const [mouseClicked, setMouseClicked] = useState<boolean>(false);
  const [browserLoadProgress, setBrowserLoadProgress] = useState<number>(0);
  const [showWelcome, setShowWelcome] = useState<boolean>(false);

  // Notify parent of active state whenever stage changes
  useEffect(() => {
    const isActive = stage !== 'completed';
    if (onActiveChange) {
      onActiveChange(isActive);
    }
  }, [stage, onActiveChange]);

  // ---------------------------------------------------------------------------
  // REFS & TIMEOUTS
  // ---------------------------------------------------------------------------
  const timeoutsRef = useRef<number[]>([]);

  const addTimeout = useCallback((fn: () => void, delay: number) => {
    const id = window.setTimeout(fn, delay);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  // ---------------------------------------------------------------------------
  // TRANSITION TO SAFARI BROWSER & WELCOME SCREEN
  // ---------------------------------------------------------------------------
  const triggerBrowserTransition = useCallback(() => {
    // Clear any pending timeouts
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    setMouseClicked(true);
    setStage('browser-launch');
    setShowWelcome(true);
    setBrowserLoadProgress(20);

    // Animate browser loading progress bar
    addTimeout(() => setBrowserLoadProgress(70), 200);
    addTimeout(() => setBrowserLoadProgress(100), 450);

    // Keep the welcome greeting on screen for ~2.2 seconds
    addTimeout(() => {
      setShowWelcome(false);
    }, 2200);

    // Smoothly expand browser to full viewport
    addTimeout(() => {
      setStage('browser-expand');
    }, 2550);

    // Finalize transition to full live site
    addTimeout(() => {
      hasCompletedIntroOnce = true;
      try {
        sessionStorage.setItem('portfolio_intro_seen', 'true');
      } catch (e) {}
      setStage('completed');
      if (onComplete) onComplete();
      if (onActiveChange) onActiveChange(false);
    }, 3050);
  }, [addTimeout, onComplete, onActiveChange]);

  // Direct skip to full site immediately if clicked or on Esc
  const handleSkipImmediate = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    hasCompletedIntroOnce = true;
    try {
      sessionStorage.setItem('portfolio_intro_seen', 'true');
    } catch (e) {}
    setShowWelcome(false);
    setStage('completed');
    if (onComplete) onComplete();
    if (onActiveChange) onActiveChange(false);
  }, [onComplete, onActiveChange]);

  // Direct skip of welcome screen if clicked
  const handleSkipWelcome = useCallback(() => {
    handleSkipImmediate();
  }, [handleSkipImmediate]);

  // ---------------------------------------------------------------------------
  // PURE MOTION TIMELINE
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (stage === 'completed') {
      if (onComplete) onComplete();
      if (onActiveChange) onActiveChange(false);
      return;
    }
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    const fullCommand = 'npm run dev';
    const keyDelays = [130, 95, 110, 160, 95, 90, 120, 160, 95, 90, 120];

    // Stage 1: Typing "npm run dev"
    let time = 280;
    for (let i = 0; i < fullCommand.length; i++) {
      time += keyDelays[i] || 100;
      const partial = fullCommand.slice(0, i + 1);
      addTimeout(() => {
        setTypedCommand(partial);
      }, time);
    }

    // Stage 2: Enter pressed -> Vite Output appears
    const outputTime = time + 240;
    addTimeout(() => {
      setStage('output');
    }, outputTime);

    // Stage 3: Mouse cursor appears and glides toward the link
    const mouseGlideTime = outputTime + 320;
    addTimeout(() => {
      setStage('mouse-glide');
    }, mouseGlideTime);

    // Stage 4: Mouse arrives directly on http://localhost:5173/ and hovers
    const mouseHoverTime = mouseGlideTime + 520;
    addTimeout(() => {
      setStage('mouse-hover');
    }, mouseHoverTime);

    // Stage 5: Mouse clicks down directly on link
    const mouseClickTime = mouseHoverTime + 380;
    addTimeout(() => {
      setStage('mouse-click');
      setMouseClicked(true);
    }, mouseClickTime);

    // Stage 6: Safari Browser launches on click
    const browserLaunchTime = mouseClickTime + 200;
    addTimeout(() => {
      triggerBrowserTransition();
    }, browserLaunchTime);

    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, [addTimeout, triggerBrowserTransition, onComplete, onActiveChange, stage]);

  // Fast-forward on [ESC] key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stage !== 'completed') {
        handleSkipImmediate();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, handleSkipImmediate]);

  // Once completed, render children full screen directly
  if (stage === 'completed') {
    return (
      <div
        className={`relative w-full min-h-screen transition-colors duration-200 ${
          isDark ? 'bg-black text-[#f1f1ef]' : 'bg-white text-[#111111]'
        }`}
      >
        {children}
      </div>
    );
  }

  const isBrowserActive = stage === 'browser-launch' || stage === 'browser-expand';
  const showMouse = stage === 'mouse-glide' || stage === 'mouse-hover' || stage === 'mouse-click';

  return (
    <div
      className={`relative w-full min-h-screen select-none overflow-hidden font-sans transition-colors duration-300 ${
        isDark ? 'bg-[#08090b] text-[#f1f1ef]' : 'bg-[#faf9f5] text-[#161619]'
      }`}
    >
      {/* ===================================================================== */}
      {/* ATMOSPHERIC BACKGROUND (Adaptive Dark / Light Studio)                */}
      {/* ===================================================================== */}
      <div className="fixed inset-0 z-10 pointer-events-none transition-opacity duration-500">
        <img
          src="/lofi-room.jpg"
          alt=""
          className={`w-full h-full object-cover object-center filter scale-105 transition-all duration-500 ${
            isDark
              ? 'brightness-[0.20] blur-[2.5px]'
              : 'brightness-[0.92] contrast-[0.9] blur-[2.5px] opacity-25'
          }`}
        />
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            isDark
              ? 'bg-[radial-gradient(circle_at_center,rgba(0,216,255,0.08)_0%,rgba(8,9,11,0.92)_75%)]'
              : 'bg-[radial-gradient(circle_at_center,rgba(240,82,70,0.05)_0%,rgba(250,249,245,0.95)_75%)]'
          }`}
        />
      </div>

      {/* ===================================================================== */}
      {/* STAGE A: PURE MOTION CLI WINDOW (macOS Dark / Light Terminal)        */}
      {/* ===================================================================== */}
      {!isBrowserActive && (
        <div
          dir="ltr"
          className="fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-6 font-mono"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`relative w-full max-w-2xl sm:max-w-3xl rounded-xl overflow-hidden transition-all duration-300 ${
              isDark
                ? 'bg-black border border-[#2b2b36] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_35px_100px_rgba(0,0,0,0.95),0_0_50px_rgba(0,216,255,0.12)]'
                : 'bg-white border border-[#dedcd3] shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_30px_90px_rgba(0,0,0,0.12),0_0_40px_rgba(240,82,70,0.08)]'
            }`}
          >
            {/* Terminal Window Header Bar (Traffic Lights + Terminal Title) */}
            <div
              className={`h-10 sm:h-11 px-4 flex items-center justify-between border-b transition-colors duration-300 ${
                isDark ? 'bg-[#14141c] border-[#282835]' : 'bg-[#f0eee7] border-[#dedcd3]'
              }`}
            >
              {/* Traffic Light Control Dots */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/40 inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/40 inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/40 inline-block" />
              </div>

              {/* Minimal Terminal Title */}
              <div
                className={`flex items-center gap-2 text-xs font-mono transition-colors duration-300 ${
                  isDark ? 'text-neutral-400' : 'text-[#4b4b45]'
                }`}
              >
                <span className="font-medium">portfolio — zsh</span>
              </div>

              <div className="w-12" />
            </div>

            {/* Terminal Body */}
            <div
              className={`relative p-5 sm:p-7 text-sm sm:text-base leading-relaxed font-mono min-h-[290px] sm:min-h-[330px] flex flex-col justify-start transition-colors duration-300 ${
                isDark ? 'bg-black text-white' : 'bg-white text-[#18181b]'
              }`}
            >
              {/* Line 1: Developer Prompt & Typed Command */}
              <div className="flex items-center flex-wrap gap-x-2">
                <span className={`font-semibold ${isDark ? 'text-[#38ef7d]' : 'text-[#16a34a]'}`}>
                  ~/portfolio
                </span>
                <span className={isDark ? 'text-neutral-400' : 'text-neutral-500'}>%</span>
                <span className={`font-bold tracking-wide ${isDark ? 'text-white' : 'text-[#18181b]'}`}>
                  {typedCommand}
                </span>
                {stage === 'typing' && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className={`inline-block w-2.5 h-4.5 ml-0.5 translate-y-[2px] ${
                      isDark ? 'bg-neutral-200' : 'bg-[#18181b]'
                    }`}
                  />
                )}
              </div>

              {/* Line 2+: Output Lines */}
              {stage !== 'typing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  className="mt-3.5 space-y-1.5"
                >
                  <div className={`text-xs sm:text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    &gt; portfolio@1.0.0 dev
                  </div>
                  <div className={`text-xs sm:text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    &gt; vite
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <span className={`font-bold ${isDark ? 'text-[#22c55e]' : 'text-[#16a34a]'}`}>
                      VITE v6.4.6
                    </span>
                    <span className={`text-xs sm:text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      ready in{' '}
                      <span className={`font-bold ${isDark ? 'text-white' : 'text-[#18181b]'}`}>
                        184 ms
                      </span>
                    </span>
                  </div>

                  {/* The Localhost Link Line */}
                  <div className="pt-3 flex items-center gap-2 text-sm sm:text-base relative">
                    <span className={`font-bold ${isDark ? 'text-[#22c55e]' : 'text-[#16a34a]'}`}>➜</span>
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-[#18181b]'}`}>Local:</span>

                    <div className="relative inline-flex items-center">
                      <span
                        onClick={triggerBrowserTransition}
                        className={`font-semibold cursor-pointer transition-all duration-150 underline-offset-4 ${
                          stage === 'mouse-hover' || stage === 'mouse-click'
                            ? isDark
                              ? 'text-[#00d8ff] underline shadow-[0_0_18px_rgba(0,216,255,0.95)]'
                              : 'text-[#0284c7] underline shadow-[0_0_16px_rgba(2,132,199,0.7)]'
                            : isDark
                            ? 'text-[#00d8ff]'
                            : 'text-[#0284c7]'
                        }`}
                      >
                        http://localhost:5173/
                      </span>

                      {/* SIMULATED MOUSE CURSOR */}
                      {showMouse && (
                        <motion.div
                          initial={{
                            x: 220,
                            y: 80,
                            opacity: 0,
                            scale: 1,
                          }}
                          animate={{
                            x: stage === 'mouse-glide' ? 120 : 35,
                            y: stage === 'mouse-glide' ? 45 : 6,
                            opacity: 1,
                            scale: mouseClicked ? 0.82 : 1,
                          }}
                          transition={{
                            x: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                            y: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                            scale: { duration: 0.12 },
                          }}
                          className="absolute top-0 left-0 z-50 pointer-events-none drop-shadow-[0_6px_20px_rgba(0,0,0,0.4)]"
                        >
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M3 3L10.5 21L13.8 13.8L21 10.5L3 3Z"
                              fill={isDark ? '#ffffff' : '#18181b'}
                              stroke={isDark ? '#0d0e12' : '#ffffff'}
                              strokeWidth="1.6"
                              strokeLinejoin="round"
                            />
                          </svg>

                          {/* Click Ripple Wave */}
                          {mouseClicked && (
                            <motion.span
                              initial={{ scale: 0.2, opacity: 1 }}
                              animate={{ scale: 3.2, opacity: 0 }}
                              transition={{ duration: 0.35, ease: 'easeOut' }}
                              className={`absolute top-1 left-1 w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 pointer-events-none ${
                                isDark ? 'border-[#00d8ff]' : 'border-[#0284c7]'
                              }`}
                            />
                          )}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  <div className={`flex items-center gap-2 text-xs sm:text-sm ${isDark ? 'text-neutral-500' : 'text-neutral-500'}`}>
                    <span className={`font-bold ${isDark ? 'text-[#22c55e]' : 'text-[#16a34a]'}`}>➜</span>
                    <span>
                      Network: use{' '}
                      <span className={`font-semibold ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
                        --host
                      </span>{' '}
                      to expose
                    </span>
                  </div>

                  <div className={`flex items-center gap-2 text-xs sm:text-sm ${isDark ? 'text-neutral-500' : 'text-neutral-500'}`}>
                    <span className={`font-bold ${isDark ? 'text-[#22c55e]' : 'text-[#16a34a]'}`}>➜</span>
                    <span>
                      press{' '}
                      <span className={`font-bold ${isDark ? 'text-neutral-200' : 'text-neutral-800'}`}>
                        h + enter
                      </span>{' '}
                      to show help
                    </span>
                  </div>

                  {/* Blinking Cursor on new line */}
                  <div className="pt-3 flex items-center">
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                      className={`inline-block w-2.5 h-4.5 ${isDark ? 'bg-neutral-200' : 'bg-[#18181b]'}`}
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Scrollbar Track */}
            <div
              className={`absolute right-1.5 top-14 bottom-3 w-1.5 rounded-full pointer-events-none ${
                isDark ? 'bg-white/[0.05]' : 'bg-black/[0.05]'
              }`}
            />
          </motion.div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STAGE B: SAFARI BROWSER WINDOW -> WELCOME -> WEBSITE ENTRANCE         */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {isBrowserActive && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 25 }}
            animate={{
              scale: stage === 'browser-expand' ? 1 : 0.96,
              opacity: 1,
              y: 0,
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed z-40 flex flex-col transition-all duration-500 overflow-hidden ${
              stage === 'browser-expand'
                ? 'inset-0 rounded-none border-none'
                : `inset-3 sm:inset-6 lg:inset-10 rounded-2xl border ${
                    isDark
                      ? 'bg-black border-[#2d2d3a] shadow-[0_40px_120px_rgba(0,0,0,0.98)]'
                      : 'bg-white border-[#dedcd5] shadow-[0_35px_100px_rgba(0,0,0,0.18)]'
                  }`
            } ${isDark ? 'bg-black text-[#f1f1ef]' : 'bg-white text-[#111111]'}`}
          >
            {/* --------------------------------------------------------------- */}
            {/* SAFARI BROWSER TOP BAR (Authentic macOS Safari in Dark / Light)  */}
            {/* --------------------------------------------------------------- */}
            <motion.div
              animate={{
                opacity: stage === 'browser-expand' ? 0 : 1,
                height: stage === 'browser-expand' ? 0 : 'auto',
              }}
              transition={{ duration: 0.4 }}
              className={`w-full border-b flex flex-col select-none overflow-hidden shrink-0 transition-colors duration-300 ${
                isDark ? 'bg-[#1b1b22] border-[#2d2d3a]' : 'bg-[#f4f3ec] border-[#e2e0d8]'
              }`}
              dir="ltr"
            >
              {/* Safari Toolbar */}
              <div className="h-11 px-4 flex items-center justify-between gap-3">
                {/* Traffic Light Window Controls & Chevrons */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block" />
                  </div>

                  <div className={`flex items-center gap-1.5 text-sm ml-1 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    <span className="cursor-pointer hover:text-current px-1">‹</span>
                    <span className="cursor-pointer hover:text-current opacity-40 px-1">›</span>
                  </div>
                </div>

                {/* Centered Safari Search & Address Bar */}
                <div
                  className={`flex-1 max-w-md mx-auto flex items-center justify-between px-3.5 py-1.5 rounded-lg border text-xs shadow-inner transition-colors duration-300 ${
                    isDark
                      ? 'bg-[#111116] border-white/10 text-neutral-200'
                      : 'bg-[#ffffff] border-[#dedcd5] text-[#18181b]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={isDark ? '#22c55e' : '#16a34a'}
                      strokeWidth="2.5"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span className={`font-mono font-medium ${isDark ? 'text-neutral-100' : 'text-[#18181b]'}`}>
                      localhost:5173
                    </span>
                    <span className="text-neutral-400 font-mono text-[11px]">/</span>
                  </div>

                  <span
                    className={`text-xs cursor-pointer ml-2 ${
                      isDark ? 'text-neutral-400 hover:text-white' : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    ⟳
                  </span>
                </div>

                {/* Right: Safari Action Icons */}
                <div className={`flex items-center gap-3 text-xs shrink-0 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  <span className="hover:text-current cursor-pointer" title="Share">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                      <polyline points="16 6 12 2 8 6" />
                      <line x1="12" y1="2" x2="12" y2="15" />
                    </svg>
                  </span>
                  <span className="hover:text-current cursor-pointer text-sm font-light">+</span>
                  <span className="hover:text-current cursor-pointer" title="Tabs">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <rect x="7" y="7" width="10" height="10" rx="1" ry="1" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Safari Top Loading Progress Bar */}
              <div className={`w-full h-[2px] overflow-hidden ${isDark ? 'bg-neutral-800' : 'bg-[#e2e0d8]'}`}>
                <motion.div
                  className={`h-full transition-all duration-300 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#00d8ff] via-[#38ef7d] to-[#f05246]'
                      : 'bg-gradient-to-r from-[#0284c7] via-[#16a34a] to-[#f05246]'
                  }`}
                  style={{ width: `${browserLoadProgress}%` }}
                />
              </div>
            </motion.div>

            {/* --------------------------------------------------------------- */}
            {/* VIEWPORT: WELCOME GREETING SCREEN & LIVE WEBSITE CONTENT         */}
            {/* --------------------------------------------------------------- */}
            <div
              className={`relative flex-1 w-full overflow-y-auto overflow-x-hidden transition-colors duration-300 ${
                isDark ? 'bg-black text-[#f1f1ef]' : 'bg-white text-[#111111]'
              }`}
            >
              {/* Warm Welcome Greeting Screen */}
              <AnimatePresence>
                {showWelcome && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.45, ease: 'easeOut' } }}
                    onClick={handleSkipWelcome}
                    className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center select-none cursor-pointer transition-colors duration-300 ${
                      isDark ? 'bg-black' : 'bg-[#faf9f5]'
                    }`}
                  >
                    <div className="max-w-xl mx-auto flex flex-col items-center">
                      {/* Live Session Pill */}
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono mb-6 transition-colors duration-300 ${
                          isDark
                            ? 'bg-[#181822] border-white/10 text-neutral-300'
                            : 'bg-[#ecebe4] border-[#dedcd5] text-[#55554f]'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                        <span>localhost:5173 • {isAr ? 'جلسة مباشرة' : 'Live Session'}</span>
                      </motion.div>

                      {/* Main Welcome Greeting */}
                      <div
                        className={`mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-snug ${
                          isDark ? 'text-white' : 'text-[#161619]'
                        }`}
                      >
                        <SplitText
                          text={isAr ? 'أهلاً بك، سعدت بزيارتك' : 'Welcome, glad to have you here'}
                          effect="rise"
                          trigger="load"
                          delay={45}
                          duration={1.0}
                          hoverEffect="lift"
                          tag="h2"
                          className={isAr ? 'font-cairo' : 'font-sans'}
                        />
                      </div>

                      {/* Subtitle Line */}
                      <div
                        className={`mb-8 text-sm sm:text-base font-mono max-w-md ${
                          isDark ? 'text-[#00d8ff]' : 'text-[#0284c7]'
                        }`}
                      >
                        <SplitText
                          text={
                            isAr
                              ? 'عبدالله محمد جمعة — مطور واجهات وتجارب ويب'
                              : 'Abdallah Mohamedgomaa — Frontend & UI Engineer'
                          }
                          effect="fade"
                          trigger="load"
                          delay={30}
                          duration={0.9}
                          tag="p"
                        />
                      </div>

                      {/* Progress Spinner & Note */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className={`flex items-center gap-2.5 text-xs font-mono ${
                          isDark ? 'text-neutral-400' : 'text-[#6b6b66]'
                        }`}
                      >
                        <span
                          className={`inline-block w-3.5 h-3.5 border-2 border-t-transparent rounded-full animate-spin ${
                            isDark ? 'border-[#00d8ff]' : 'border-[#0284c7]'
                          }`}
                        />
                        <span>
                          {isAr ? 'جاري نقلك إلى معرض الأعمال...' : 'Entering portfolio...'}
                        </span>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Website Content */}
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* SKIP INTRO BUTTON                                                    */}
      {/* ===================================================================== */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={handleSkipWelcome}
        className={`fixed bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer backdrop-blur-md shadow-sm ${
          isDark
            ? 'bg-white/10 hover:bg-white/20 text-neutral-300 border border-white/15'
            : 'bg-black/5 hover:bg-black/10 text-[#4b4b45] border border-black/10'
        }`}
        title={isAr ? 'اضغط لتخطي المقدمة فوراً' : 'Press ESC or click to skip intro'}
      >
        {isAr ? 'تخطي المقدمة [ESC] ↵' : 'Skip intro [ESC] ↵'}
      </motion.button>
    </div>
  );
};

export default PixelZoomIntro;