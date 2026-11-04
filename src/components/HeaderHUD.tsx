/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Coins,
  Calendar,
  Gauge,
  Car,
  HeartHandshake,
  Building2,
  Play,
  Pause,
  FastForward,
  Volume2,
  VolumeX,
  AlertTriangle,
  Skull,
  Sparkles,
  ClipboardList,
  Clock,
  Layers,
  CheckCircle,
  Award,
  Shield,
  HardDrive,
} from 'lucide-react';
import { GameSpeed, GameState } from '../game/types';
import { sound } from '../game/audio';

interface HeaderHUDProps {
  state: GameState;
  onSetSpeed: (speed: GameSpeed) => void;
  onToggleMute: () => void;
  isMuted: boolean;
  unresolvedComplaintsCount: number;
  onOpenAnthropology: () => void;
  onResumePlanning?: () => void;
  onOpenDeferredEvents?: () => void;
  onOpenAchievements?: () => void;
  onOpenSaveLoad?: () => void;
  volume?: number;
  onSetVolume?: (vol: number) => void;
}

export const HeaderHUD: React.FC<HeaderHUDProps> = ({
  state,
  onSetSpeed,
  onToggleMute,
  isMuted,
  unresolvedComplaintsCount,
  onOpenAnthropology,
  onResumePlanning,
  onOpenDeferredEvents,
  onOpenAchievements,
  onOpenSaveLoad,
  volume = sound.volume,
  onSetVolume,
}) => {
  const totalMeters = Math.round(
    state.tbmKatarzyna.currentDistanceMeters + state.tbmFaustyna.currentDistanceMeters
  );
  const totalTargetMeters =
    state.tbmKatarzyna.targetDistanceMeters + state.tbmFaustyna.targetDistanceMeters;
  const progressPercent = Math.min(100, Math.round((totalMeters / totalTargetMeters) * 100));

  const budgetMillions = (state.budgetPLN / 1_000_000).toFixed(1);

  const trustColor =
    state.publicTrustPercent > 60
      ? 'text-emerald-400'
      : state.publicTrustPercent > 30
      ? 'text-amber-400'
      : 'text-rose-400 animate-pulse';

  const integrityColor =
    state.structuralIntegrityPercent > 70
      ? 'text-emerald-400'
      : state.structuralIntegrityPercent > 40
      ? 'text-amber-400'
      : 'text-rose-400 animate-pulse';

  const trafficColor =
    state.trafficFlowPercent > 70
      ? 'text-emerald-400'
      : state.trafficFlowPercent > 45
      ? 'text-amber-400'
      : 'text-rose-400';

  const canIdentifyBones =
    state.historicalBonesCollected >= state.bonesRequiredForIdentification ||
    state.pendingIdentificationChoices !== null;

  const nearestDeferredTime =
    state.deferredEvents.length > 0
      ? Math.min(...state.deferredEvents.map((de) => de.deferredMinutesLeft)).toFixed(1)
      : null;

  return (
    <header className="w-full bg-neutral-900 border-b border-neutral-800 text-neutral-100 select-none z-20 shadow-md">
      {/* 1. Planning Mode Top Banner */}
      {state.isPlanningMode && (
        <div className="bg-gradient-to-r from-cyan-950 via-neutral-900 to-cyan-950 border-b border-cyan-500/40 px-4 py-2 flex flex-wrap items-center justify-between gap-3 animate-pulse">
          <div className="flex items-center gap-2.5 text-cyan-300 font-mono text-xs">
            <ClipboardList className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <strong>TRYB PLANOWANIA INŻYNIERYJNEGO (PAUZA):</strong> Czas gry wstrzymany. Skonfiguruj parametry TBM, trasy objazdów i technologie.
            </span>
          </div>

          {onResumePlanning && (
            <button
              type="button"
              onClick={onResumePlanning}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-tech font-bold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Zastosuj i Wznów (1 min wdrożenia)</span>
            </button>
          )}
        </div>
      )}

      {/* 2. Transition Countdown Notice */}
      {state.transitionSecondsRemaining > 0 && !state.isPlanningMode && (
        <div className="bg-amber-950/70 border-b border-amber-500/40 px-4 py-1.5 flex items-center justify-between text-xs font-mono text-amber-300">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 animate-spin text-amber-400" />
            <span>
              Wdrażanie procedur inżynieryjnych: <strong>Pozostało {state.transitionSecondsRemaining}s</strong> czasu gry
            </span>
          </div>
          <span className="text-[10px] text-amber-400/80">Parametry w trakcie kalibracji</span>
        </div>
      )}

      {/* Main Telemetry Header Bar */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        {/* Left: Branding & Calendar */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="font-tech font-bold tracking-wider text-neutral-100 text-sm hidden sm:inline">
              ŁÓDŹ TUNEL ŚREDNICOWY
            </span>
          </div>

          <div className="flex items-center gap-2 bg-neutral-950 px-3 py-1 rounded border border-neutral-800">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <div className="text-xs font-mono">
              <span className="text-neutral-400">Dzień: </span>
              <span className="font-bold text-amber-400 tabular-nums">
                {Math.floor(state.day)}
              </span>
              <span className="text-neutral-500"> / {state.maxDays}</span>
            </div>
          </div>
        </div>

        {/* Center: Tabular Telemetry */}
        <div className="flex flex-wrap items-center gap-3.5 text-xs font-mono">
          {/* Budget */}
          <div
            className={`flex items-center gap-2 bg-neutral-950 px-3 py-1 rounded border ${
              state.budgetPLN < 10_000_000
                ? 'border-rose-500/80 bg-rose-950/30'
                : 'border-neutral-800'
            }`}
          >
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <div>
              <div className="text-[10px] text-neutral-400 uppercase leading-none">Budżet</div>
              <div className="font-bold text-amber-300 text-sm tabular-nums">
                {budgetMillions}{' '}
                <span className="text-[10px] font-normal text-neutral-400">mln PLN</span>
              </div>
            </div>
          </div>

          {/* Excavated Progress */}
          <div className="flex items-center gap-2 bg-neutral-950 px-3 py-1 rounded border border-neutral-800">
            <Gauge className="w-3.5 h-3.5 text-cyan-400" />
            <div>
              <div className="text-[10px] text-neutral-400 uppercase leading-none">
                Wydrążono ({progressPercent}%)
              </div>
              <div className="font-bold text-cyan-300 text-sm tabular-nums">
                {totalMeters}{' '}
                <span className="text-[10px] font-normal text-neutral-400">/ {totalTargetMeters} m</span>
              </div>
            </div>
          </div>

          {/* Tenements */}
          <div className="flex items-center gap-2 bg-neutral-950 px-3 py-1 rounded border border-neutral-800">
            <Building2 className={`w-3.5 h-3.5 ${integrityColor}`} />
            <div>
              <div className="text-[10px] text-neutral-400 uppercase leading-none">
                Kamienice
              </div>
              <div className={`font-bold text-sm tabular-nums ${integrityColor}`}>
                {state.structuralIntegrityPercent}%
              </div>
            </div>
          </div>

          {/* Public Trust */}
          <div className="flex items-center gap-2 bg-neutral-950 px-3 py-1 rounded border border-neutral-800">
            <HeartHandshake className={`w-3.5 h-3.5 ${trustColor}`} />
            <div>
              <div className="text-[10px] text-neutral-400 uppercase leading-none">Zaufanie Łodzian</div>
              <div className={`font-bold text-sm tabular-nums ${trustColor}`}>
                {state.publicTrustPercent}%
              </div>
            </div>
          </div>

          {/* Traffic */}
          <div className="flex items-center gap-2 bg-neutral-950 px-3 py-1 rounded border border-neutral-800">
            <Car className={`w-3.5 h-3.5 ${trafficColor}`} />
            <div>
              <div className="text-[10px] text-neutral-400 uppercase leading-none">Płynność MPK</div>
              <div className={`font-bold text-sm tabular-nums ${trafficColor}`}>
                {state.trafficFlowPercent}%
              </div>
            </div>
          </div>

          {/* Deferred Events Button/Badge */}
          {state.deferredEvents.length > 0 && onOpenDeferredEvents && (
            <button
              type="button"
              onClick={onOpenDeferredEvents}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 transition-all cursor-pointer animate-pulse"
              title="Kliknij, aby otworzyć listę odłożonych incydentów"
            >
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold">
                Odłożone: {state.deferredEvents.length}
              </span>
              <span className="text-[10px] text-amber-400/80">({nearestDeferredTime}m)</span>
            </button>
          )}

          {/* Historical Bones & Anthropology Counter */}
          <button
            type="button"
            onClick={onOpenAnthropology}
            title={canIdentifyBones ? 'Kliknij by przeprowadzić identyfikację szczątków!' : 'Zbierz 12 kości historycznych, aby zidentyfikować człowieka'}
            className={`flex items-center gap-2 px-3 py-1 rounded border transition-all cursor-pointer ${
              canIdentifyBones
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 animate-pulse shadow-md'
                : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Skull className="w-3.5 h-3.5 text-amber-400" />
            <div>
              <div className="text-[10px] uppercase leading-none">
                {canIdentifyBones ? 'Lab UŁ: Gotowe!' : 'Kości Dawnej Łodzi'}
              </div>
              <div className="font-bold text-sm tabular-nums">
                {state.historicalBonesCollected}{' '}
                <span className="text-[10px] font-normal text-neutral-500">/ {state.bonesRequiredForIdentification}</span>
              </div>
            </div>
          </button>

          {/* Discovered Gold Indicator */}
          {state.historicalGoldDiscoveredPLN > 0 && (
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/40 text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>
                Skarb: +{(state.historicalGoldDiscoveredPLN / 1_000_000).toFixed(0)}M
              </span>
            </div>
          )}

          {/* District Achievements Button */}
          {onOpenAchievements && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenAchievements();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-950 border border-neutral-800 text-neutral-300 hover:border-amber-500/50 hover:text-amber-300 transition-all cursor-pointer"
              title="Osiągnięcia Dzielnic Łodzi (stałe pasywne bonusy)"
            >
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <div>
                <div className="text-[10px] uppercase leading-none text-neutral-400">Dzielnice</div>
                <div className="font-bold text-xs font-mono text-amber-300">
                  {state.districtAchievements.filter((a) => a.unlocked).length} / {state.districtAchievements.length}
                </div>
              </div>
            </button>
          )}

          {/* Golden Shield Shards Prestige Counter */}
          {state.goldenShieldShards > 0 && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/50 text-amber-300 shadow-sm"
              title={`Złote Kawałki Tarczy (Prestiż): +${state.goldenShieldShards * 5}% do budżetu startowego`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              <div>
                <div className="text-[10px] uppercase leading-none text-amber-400">Złote Tarcze</div>
                <div className="font-bold text-xs font-mono text-amber-300">
                  {state.goldenShieldShards} szt.
                </div>
              </div>
            </div>
          )}

          {/* Unresolved Complaints */}
          {unresolvedComplaintsCount > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 animate-pulse">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span className="font-bold">{unresolvedComplaintsCount} skarg</span>
            </div>
          )}
        </div>

        {/* Right: Speed & Mute */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-neutral-950 rounded border border-neutral-800 p-0.5">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onSetSpeed(state.speed === 0 ? 1 : 0);
              }}
              className={`p-1.5 rounded text-xs transition-colors cursor-pointer ${
                state.speed === 0 ? 'bg-amber-500 text-neutral-950 font-bold' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              {state.speed === 0 ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onSetSpeed(1);
              }}
              className={`px-2 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                state.speed === 1 ? 'bg-neutral-800 text-amber-400 font-bold' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              1x
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onSetSpeed(2);
              }}
              className={`px-2 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                state.speed === 2 ? 'bg-neutral-800 text-amber-400 font-bold' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              2x
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onSetSpeed(5);
              }}
              className={`px-2 py-1 rounded text-xs font-mono transition-colors cursor-pointer flex items-center gap-0.5 ${
                state.speed === 5 ? 'bg-amber-500 text-neutral-950 font-bold' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <FastForward className="w-3 h-3" />
              5x
            </button>
          </div>

          {/* Volume & Audio Controls (Quiet Defaults) */}
          <div className="hidden sm:flex items-center gap-1.5 bg-neutral-950 px-2 py-1 rounded border border-neutral-800 text-[11px] font-mono">
            <button
              type="button"
              onClick={onToggleMute}
              title={isMuted ? 'Wyłącz wyciszenie' : 'Wycisz dźwięki i muzykę'}
              className="text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
            </button>
            <input
              type="range"
              min="0"
              max="0.4"
              step="0.02"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                sound.setVolume(val);
                if (onSetVolume) onSetVolume(val);
              }}
              className="w-14 h-1 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
              title={`Głośność: ${Math.round((isMuted ? 0 : volume) * 200)}% (Cicha)`}
            />
            <span className="text-[10px] text-neutral-400 w-6 text-right">
              {isMuted ? 'Mute' : `${Math.round(volume * 200)}%`}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            className="sm:hidden p-1.5 rounded bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
          </button>

          {/* Local Save / Load Disk Button */}
          {onOpenSaveLoad && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenSaveLoad();
              }}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-200 text-xs font-mono font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
              title="Zapisz lub wczytaj stan gry z pliku na dysku"
            >
              <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Zapis/Odczyt</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
