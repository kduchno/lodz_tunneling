/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { DynamicEvent } from '../game/types';
import {
  AlertOctagon,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Flame,
  CloudRain,
  Wrench,
  Clock4,
  Hourglass,
} from 'lucide-react';
import { sound } from '../game/audio';

interface DynamicEventModalProps {
  event: DynamicEvent | null;
  budgetPLN: number;
  minutesDeferred?: number;
  deferredMinutesLeft?: number;
  onResolveChoice: (choiceIndex: number) => void;
  onDeferEvent?: () => void;
  canDefer?: boolean;
}

export const DynamicEventModal: React.FC<DynamicEventModalProps> = ({
  event,
  budgetPLN,
  minutesDeferred = 0,
  deferredMinutesLeft = 10,
  onResolveChoice,
  onDeferEvent,
  canDefer = true,
}) => {
  useEffect(() => {
    if (event) {
      sound.playAlert();
    }
  }, [event]);

  if (!event) return null;

  const penaltyMultiplier = 1 + minutesDeferred * 0.1;

  const getCategoryBadge = (category: DynamicEvent['category']) => {
    switch (category) {
      case 'geological_surprise':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold uppercase">
            <Flame className="w-3.5 h-3.5" />
            Niespodzianka Geologiczna
          </span>
        );
      case 'equipment_failure':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold uppercase">
            <Wrench className="w-3.5 h-3.5" />
            Awaria Sprzętu Górniczego
          </span>
        );
      case 'external_factor':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold uppercase">
            <CloudRain className="w-3.5 h-3.5" />
            Czynnik Zewnętrzny & Pogoda
          </span>
        );
      case 'urban_vermin':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/25 border border-rose-500/50 text-rose-300 text-xs font-mono font-bold uppercase animate-pulse">
            <ShieldAlert className="w-3.5 h-3.5" />
            Plaga Gryzoni (Żubardź)
          </span>
        );
      case 'historical_discovery':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400 text-amber-300 text-xs font-mono font-bold uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Skarb & Szczątki Dawnej Łodzi
          </span>
        );
      default:
        return null;
    }
  };

  const handleSelectChoice = (idx: number, costPLN: number) => {
    const actualCost = Math.round(costPLN * penaltyMultiplier);
    if (budgetPLN < actualCost) {
      sound.playAlert();
      return;
    }
    sound.playPayout();
    onResolveChoice(idx);
  };

  const handleDefer = () => {
    if (onDeferEvent) {
      sound.playClick();
      onDeferEvent();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fadeIn">
      <div className="w-full max-w-2xl bg-neutral-900 border border-amber-500/60 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-neutral-100 max-h-[92vh] overflow-y-auto">
        {/* Urgent Glow Accent */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between gap-3 border-b border-neutral-800 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 shrink-0">
              <AlertOctagon className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                {getCategoryBadge(event.category)}
                <span className="text-xs font-mono text-neutral-400">Pilny Raport Terenowy</span>
              </div>
              <h2 className="text-xl font-black font-tech text-neutral-100 mt-0.5">
                {event.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Deferred Warning if already postponed */}
        {minutesDeferred > 0 && (
          <div className="mb-3 p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/50 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-rose-300">
              <Hourglass className="w-4 h-4 text-rose-400 animate-spin" />
              <span>
                Incydent odłożony: <strong>{minutesDeferred.toFixed(1)} min</strong> temu.
                Kara za zwłokę: <strong>+{Math.round((penaltyMultiplier - 1) * 100)}%</strong> do kosztów i strat.
              </span>
            </div>
            <span className="text-amber-400 font-bold whitespace-nowrap">
              Pozostało {Math.max(0, deferredMinutesLeft).toFixed(1)} min
            </span>
          </div>
        )}

        {/* Location & Details */}
        <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono mb-3 bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Lokalizacja w Łodzi: </span>
          <span className="text-neutral-200 font-semibold">{event.location}</span>
        </div>

        <p className="text-sm text-neutral-300 leading-relaxed mb-5 bg-neutral-950/70 p-3.5 rounded-xl border border-neutral-800/80">
          {event.description}
        </p>

        {/* Choice Decisions */}
        <div className="text-xs font-mono text-neutral-400 uppercase font-bold mb-2">
          Wybierz Działanie Inżynieryjne:
        </div>

        <div className="grid grid-cols-1 gap-2.5 mb-4">
          {event.choices.map((choice, idx) => {
            const actualCost = Math.round(choice.costPLN * penaltyMultiplier);
            const actualDelay = Math.round(choice.delayDays * penaltyMultiplier);
            const actualTrust = choice.publicTrustChange < 0
              ? Math.round(choice.publicTrustChange * penaltyMultiplier)
              : choice.publicTrustChange;
            const actualWear = Math.round((choice.cutterWearChange || 0) * penaltyMultiplier);

            const canAfford = budgetPLN >= actualCost;

            return (
              <button
                key={idx}
                type="button"
                disabled={!canAfford}
                onClick={() => handleSelectChoice(idx, choice.costPLN)}
                className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                  !canAfford
                    ? 'opacity-50 cursor-not-allowed bg-neutral-950 border-neutral-800'
                    : 'bg-neutral-950 hover:bg-neutral-850 border-neutral-800 hover:border-amber-500/70 shadow-md group'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <div className="font-tech font-bold text-sm text-neutral-100 group-hover:text-amber-400 transition-colors">
                    {choice.label}
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-400 transition-transform group-hover:translate-x-1 shrink-0" />
                </div>

                <p className="text-xs text-neutral-400 mb-2.5 leading-snug">
                  {choice.description}
                </p>

                {/* Consequences Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-neutral-900 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-neutral-500">Koszt:</span>
                    <div
                      className={`font-bold ${
                        actualCost > 0 ? 'text-amber-400' : 'text-neutral-400'
                      }`}
                    >
                      {actualCost > 0 ? `-${(actualCost / 1000).toFixed(0)}k PLN` : '0 PLN'}
                      {minutesDeferred > 0 && choice.costPLN > 0 && (
                        <span className="text-[9px] text-rose-400 ml-1 font-normal">
                          (+{Math.round((penaltyMultiplier - 1) * 100)}%)
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-500">Opóźnienie:</span>
                    <div
                      className={`font-bold ${
                        actualDelay > 0 ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      {actualDelay > 0 ? `+${actualDelay} dni` : 'Brak opóźnień'}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-500">Zaufanie Łodzian:</span>
                    <div
                      className={`font-bold ${
                        actualTrust >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {actualTrust >= 0 ? '+' : ''}
                      {actualTrust}%
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-500">Stan Kamienic / TBM:</span>
                    <div
                      className={`font-bold ${
                        choice.structuralIntegrityChange > 0
                          ? 'text-emerald-400'
                          : actualWear > 0
                          ? 'text-rose-400'
                          : 'text-neutral-300'
                      }`}
                    >
                      {choice.structuralIntegrityChange > 0
                        ? `+${choice.structuralIntegrityChange}% ocalenia`
                        : actualWear > 0
                        ? `+${actualWear}% zużycia`
                        : 'Stabilnie'}
                    </div>
                  </div>
                </div>

                {Boolean((choice.goldFoundPLN && choice.goldFoundPLN > 0) || (choice.bonesFound && choice.bonesFound > 0)) && (
                  <div className="mt-2 pt-1.5 border-t border-neutral-900 flex flex-wrap gap-3 text-xs font-mono">
                    {Boolean(choice.goldFoundPLN && choice.goldFoundPLN > 0) && (
                      <span className="text-amber-300 font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        Złoto do Budżetu: +{((choice.goldFoundPLN || 0) / 1_000_000).toFixed(1)} mln PLN (nagroda stała)
                      </span>
                    )}
                    {Boolean(choice.bonesFound && choice.bonesFound > 0) && (
                      <span className="text-cyan-300 font-bold flex items-center gap-1">
                        🦴 Szczątki do Badań: +{choice.bonesFound} kości (do identyfikacji)
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Defer Event Section */}
        {canDefer && onDeferEvent && (
          <div className="pt-3 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-[11px] text-neutral-400 font-mono flex items-center gap-1.5">
              <Clock4 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>
                Możesz odłożyć ten incydent o maks. <strong>10 minut</strong>. Za każdą minutę zwłoki kary wzrastają o +10%.
              </span>
            </div>

            <button
              type="button"
              onClick={handleDefer}
              className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-amber-400 border border-amber-500/40 rounded-xl font-tech font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Odłóż Decyzję (Maks 10 min)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
