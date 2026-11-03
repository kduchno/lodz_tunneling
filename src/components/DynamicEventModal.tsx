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
} from 'lucide-react';
import { sound } from '../game/audio';

interface DynamicEventModalProps {
  event: DynamicEvent | null;
  budgetPLN: number;
  onResolveChoice: (choiceIndex: number) => void;
}

export const DynamicEventModal: React.FC<DynamicEventModalProps> = ({
  event,
  budgetPLN,
  onResolveChoice,
}) => {
  useEffect(() => {
    if (event) {
      sound.playAlert();
    }
  }, [event]);

  if (!event) return null;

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
    if (budgetPLN < costPLN) {
      sound.playAlert();
      return;
    }
    sound.playPayout();
    onResolveChoice(idx);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fadeIn">
      <div className="w-full max-w-2xl bg-neutral-900 border border-amber-500/60 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-neutral-100">
        {/* Urgent Glow Accent */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header */}
        <div className="flex items-center justify-between gap-3 border-b border-neutral-800 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400">
              <AlertOctagon className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                {getCategoryBadge(event.category)}
                <span className="text-xs font-mono text-neutral-400">Pilny Raport Terenowy</span>
              </div>
              <h2 className="text-xl font-black font-tech text-neutral-100 mt-0.5">
                {event.title}
              </h2>
            </div>
          </div>
        </div>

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

        <div className="grid grid-cols-1 gap-2.5">
          {event.choices.map((choice, idx) => {
            const canAfford = budgetPLN >= choice.costPLN;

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
                        choice.costPLN > 0 ? 'text-amber-400' : 'text-neutral-400'
                      }`}
                    >
                      {choice.costPLN > 0 ? `-${(choice.costPLN / 1000).toFixed(0)}k PLN` : '0 PLN'}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-500">Opóźnienie:</span>
                    <div
                      className={`font-bold ${
                        choice.delayDays > 0 ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      {choice.delayDays > 0 ? `+${choice.delayDays} dni` : 'Brak opóźnień'}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-500">Zaufanie Łodzian:</span>
                    <div
                      className={`font-bold ${
                        choice.publicTrustChange >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {choice.publicTrustChange >= 0 ? '+' : ''}
                      {choice.publicTrustChange}%
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-neutral-500">Stan Kamienic / TBM:</span>
                    <div
                      className={`font-bold ${
                        choice.structuralIntegrityChange > 0
                          ? 'text-emerald-400'
                          : choice.cutterWearChange > 0
                          ? 'text-rose-400'
                          : 'text-neutral-300'
                      }`}
                    >
                      {choice.structuralIntegrityChange > 0
                        ? `+${choice.structuralIntegrityChange}% ocalenia`
                        : choice.cutterWearChange > 0
                        ? `+${choice.cutterWearChange}% zużycia`
                        : 'Stabilnie'}
                    </div>
                  </div>
                </div>

                {Boolean((choice.goldFoundPLN && choice.goldFoundPLN > 0) || (choice.bonesFound && choice.bonesFound > 0)) && (
                  <div className="mt-2 pt-1.5 border-t border-neutral-900 flex flex-wrap gap-3 text-xs font-mono">
                    {Boolean(choice.goldFoundPLN && choice.goldFoundPLN > 0) && (
                      <span className="text-amber-300 font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        Złoto do Budżetu: +{((choice.goldFoundPLN || 0) / 1_000_000).toFixed(1)} mln PLN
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
      </div>
    </div>
  );
};
