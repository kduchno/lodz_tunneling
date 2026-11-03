/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DeferredEvent } from '../game/types';
import {
  Clock,
  AlertTriangle,
  ArrowRight,
  Hourglass,
  X,
  Sparkles,
} from 'lucide-react';
import { sound } from '../game/audio';

interface DeferredEventsModalProps {
  deferredEvents: DeferredEvent[];
  budgetPLN: number;
  isOpen: boolean;
  onClose: () => void;
  onResolveDeferredChoice: (eventIndex: number, choiceIndex: number) => void;
}

export const DeferredEventsModal: React.FC<DeferredEventsModalProps> = ({
  deferredEvents,
  budgetPLN,
  isOpen,
  onClose,
  onResolveDeferredChoice,
}) => {
  if (!isOpen || deferredEvents.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fadeIn">
      <div className="w-full max-w-3xl bg-neutral-900 border border-amber-500/60 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-neutral-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-tech font-bold text-neutral-100">
                Kolejka Odłożonych Decyzji Terenowych ({deferredEvents.length})
              </h2>
              <p className="text-xs text-neutral-400 font-mono">
                Decyzje odłożone w czasie. Każda minuta zwłoki nalicza +10% do strat i kosztów.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of deferred events */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {deferredEvents.map((de, eventIdx) => {
            const penaltyPct = Math.round(de.minutesDeferred * 10);
            const penaltyMult = 1 + de.minutesDeferred * 0.1;

            return (
              <div
                key={de.event.id + eventIdx}
                className="bg-neutral-950 rounded-xl p-4 border border-neutral-800 hover:border-amber-500/40 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      {de.event.location}
                    </span>
                    <h3 className="font-tech font-bold text-base text-neutral-100">
                      {de.event.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="flex items-center gap-1 text-rose-400 font-bold bg-rose-950/40 px-2 py-0.5 rounded border border-rose-500/40">
                      <Hourglass className="w-3.5 h-3.5" />
                      Kara: +{penaltyPct}%
                    </span>
                    <span className="text-amber-400 font-bold bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/40">
                      Pozostało: {de.deferredMinutesLeft.toFixed(1)} min
                    </span>
                  </div>
                </div>

                <p className="text-xs text-neutral-300 mb-3">{de.event.description}</p>

                {/* Choices for this event */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {de.event.choices.map((choice, choiceIdx) => {
                    const actualCost = Math.round(choice.costPLN * penaltyMult);
                    const canAfford = budgetPLN >= actualCost;

                    return (
                      <button
                        key={choiceIdx}
                        type="button"
                        disabled={!canAfford}
                        onClick={() => {
                          sound.playClick();
                          onResolveDeferredChoice(eventIdx, choiceIdx);
                        }}
                        className={`p-2.5 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${
                          !canAfford
                            ? 'opacity-40 cursor-not-allowed bg-neutral-900 border-neutral-800'
                            : 'bg-neutral-900 hover:bg-neutral-850 border-neutral-800 hover:border-amber-500/60 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-tech font-bold text-xs text-neutral-200">
                            {choice.label}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        </div>
                        <p className="text-[11px] text-neutral-400 line-clamp-1 mb-1.5">
                          {choice.description}
                        </p>
                        <div className="flex items-center justify-between text-[10px] font-mono border-t border-neutral-800/80 pt-1 text-neutral-400">
                          <span className={actualCost > 0 ? 'text-amber-400 font-bold' : ''}>
                            {actualCost > 0 ? `-${(actualCost / 1000).toFixed(0)}k PLN` : '0 PLN'}
                          </span>
                          <span className={choice.delayDays > 0 ? 'text-rose-400' : 'text-emerald-400'}>
                            {choice.delayDays > 0 ? `+${Math.round(choice.delayDays * penaltyMult)}d` : '0d opóźn.'}
                          </span>
                          <span className={choice.publicTrustChange >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400'}>
                            {choice.publicTrustChange >= 0 ? '+' : ''}
                            {choice.publicTrustChange < 0 ? Math.round(choice.publicTrustChange * penaltyMult) : choice.publicTrustChange}% zauf.
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
