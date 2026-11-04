/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { ArrowRight, ShieldAlert, Award, Compass, HardHat, TrainFront, HardDrive } from 'lucide-react';
import { sound } from '../game/audio';

interface TitleScreenProps {
  onStart: () => void;
  goldenShieldShards?: number;
  unlockedAchievementsCount?: number;
  onOpenSaveLoad?: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStart,
  goldenShieldShards = 0,
  unlockedAchievementsCount = 0,
  onOpenSaveLoad,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        sound.playPayout();
        onStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStart]);

  const handleStartClick = () => {
    sound.playPayout();
    onStart();
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-neutral-950 text-neutral-100 select-none">
      {/* Background Graphic: Subterranean Strata & Blueprint Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f59e0b" strokeWidth="0.5" strokeOpacity="0.25" />
            </pattern>
            <pattern id="hatch" width="12" height="12" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#ea580c" strokeWidth="1" strokeOpacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <path d="M 0 350 Q 300 320 600 360 T 1200 340 T 1800 370" fill="none" stroke="#78350f" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M 0 520 Q 400 550 800 510 T 1600 540" fill="none" stroke="#d97706" strokeWidth="3" />
        </svg>
      </div>

      {/* Top Banner */}
      <header className="relative z-10 w-full px-6 py-5 flex items-center justify-between border-b border-neutral-800/80 bg-neutral-950/70 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-tech font-bold text-lg">
            Ł
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-amber-500/80 font-mono">
              Inwestycja Strategiczna PKP PLK & Miasto Łódź
            </div>
            <div className="text-sm font-semibold text-neutral-200">
              Łódzki Węzeł Kolejowy • Program Budowy Tunelu Średnicowego
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-6 text-xs text-neutral-400 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            TBM KATARZYNA Ø13.04m
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            TBM FAUSTYNA Ø8.76m
          </span>
        </div>
      </header>

      {/* Center Stage: Title Lockup & Emblem */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-8 flex flex-col items-center text-center my-auto">
        {/* Custom SVG Cutterhead Emblem */}
        <div className="relative mb-6">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-dashed border-amber-500/40 p-2 flex items-center justify-center shadow-2xl shadow-amber-500/10 animate-[spin_60s_linear_infinite]">
            <svg viewBox="0 0 100 100" className="w-full h-full text-amber-500 drop-shadow">
              {/* Giant Cutterhead Disk */}
              <circle cx="50" cy="50" r="44" fill="#171717" stroke="#f59e0b" strokeWidth="2.5" />
              {/* Cutting Spokes */}
              <line x1="50" y1="6" x2="50" y2="94" stroke="#f59e0b" strokeWidth="3" />
              <line x1="6" y1="50" x2="94" y2="50" stroke="#f59e0b" strokeWidth="3" />
              <line x1="19" y1="19" x2="81" y2="81" stroke="#d97706" strokeWidth="2" />
              <line x1="19" y1="81" x2="81" y2="19" stroke="#d97706" strokeWidth="2" />
              {/* Roller Cutters */}
              <circle cx="50" cy="24" r="5" fill="#f59e0b" />
              <circle cx="50" cy="76" r="5" fill="#f59e0b" />
              <circle cx="24" cy="50" r="5" fill="#f59e0b" />
              <circle cx="76" cy="50" r="5" fill="#f59e0b" />
              <circle cx="32" cy="32" r="4" fill="#fbbf24" />
              <circle cx="68" cy="68" r="4" fill="#fbbf24" />
              <circle cx="32" cy="68" r="4" fill="#fbbf24" />
              <circle cx="68" cy="32" r="4" fill="#fbbf24" />
              {/* Central Hub */}
              <circle cx="50" cy="50" r="12" fill="#0a0a0a" stroke="#f59e0b" strokeWidth="2" />
              <circle cx="50" cy="50" r="4" fill="#ef4444" />
            </svg>
          </div>
          {/* Badge */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-500 text-neutral-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded tracking-widest font-mono shadow-md">
            SYMULATOR GÓRNICZY
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl font-black font-tech tracking-tight text-neutral-50 mb-3 drop-shadow-md">
          PODZIEMNA <span className="text-amber-400">ŁÓDŹ</span>
        </h1>
        <p className="text-lg sm:text-xl font-medium text-neutral-300 max-w-2xl mb-4">
          Operacja Tunel Średnicowy: Zarządzaj Tarczami TBM, Logistyką Ruchu Miejskiego i Ocal Zabytkowe Kamienice
        </p>

        {/* Real Historical Context Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left w-full max-w-3xl mb-8">
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-lg p-3.5 hover:border-amber-500/40 transition-colors">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs mb-1">
              <HardHat className="w-4 h-4 text-amber-400" />
              TARCZE TBM
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Pilotuj potężną <strong>Katarzynę</strong> (Ø13m) oraz zwrotną <strong>Faustynę</strong> (Ø8.7m). Równoważ ciśnienie płuczki bentonitowej, by nie zapadał się grunt pod ul. Zieloną i 1 Maja.
            </p>
          </div>

          <div className="bg-neutral-900/80 border border-neutral-800 rounded-lg p-3.5 hover:border-cyan-500/40 transition-colors">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs mb-1">
              <TrainFront className="w-4 h-4 text-cyan-400" />
              LOGISTYKA & MIASTO
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Zarządzaj objazdami, uruchamiaj linie zastępcze <strong>MPK Z-linie</strong> i koordynuj transport 10-tonowych segmentów tubingowych przez centrum Łodzi.
            </p>
          </div>

          <div className="bg-neutral-900/80 border border-neutral-800 rounded-lg p-3.5 hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs mb-1">
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
              SKARGI & ZLECENIA
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Rozwiązuj nocne skargi lokatorów na drżące kryształy, wykonuj skany georadarowe i zbieraj granty UE, by sfinansować budowę!
            </p>
          </div>
        </div>

        {/* Prestige & Achievements Highlights */}
        {(goldenShieldShards > 0 || unlockedAchievementsCount > 0) && (
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
            {goldenShieldShards > 0 && (
              <div className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold flex items-center gap-2 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>Złote Kawałki Tarczy: {goldenShieldShards} szt. (+{goldenShieldShards * 5}% budżetu startowego)</span>
              </div>
            )}
            {unlockedAchievementsCount > 0 && (
              <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold flex items-center gap-2">
                <span>🏅 Osiągnięcia Dzielnic: {unlockedAchievementsCount} / 5 odblokowane</span>
              </div>
            )}
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            data-start="true"
            onClick={handleStartClick}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-lg font-tech rounded-lg shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 active:scale-95 transition-all cursor-pointer"
          >
            <span>ROZPOCZNIJ PRACE GÓRNICZE</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>

          {onOpenSaveLoad && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenSaveLoad();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-cyan-500 text-neutral-200 hover:text-cyan-400 font-mono text-sm rounded-lg transition-all cursor-pointer"
            >
              <HardDrive className="w-4 h-4 text-cyan-400" />
              <span>WCZYTAJ ZAPIS Z DYSKU (.JSON)</span>
            </button>
          )}
        </div>

        <div className="mt-4 text-xs text-neutral-500 font-mono">
          Naciśnij <kbd className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">Enter</kbd> lub <kbd className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">Spacja</kbd> aby rozpocząć
        </div>
      </main>

      {/* Footer Info */}
      <footer className="relative z-10 w-full px-6 py-4 border-t border-neutral-800/80 bg-neutral-950/80 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-mono gap-2">
        <div>
          Trasa: <span className="text-neutral-400">Łódź Fabryczna ── Śródmieście ── Polesie ── Koziny ── Kaliska / Żabieniec</span>
        </div>
        <div>
          Fundusze Spójności UE • Program Operacyjny Infrastruktura i Środowisko
        </div>
      </footer>
    </div>
  );
};
