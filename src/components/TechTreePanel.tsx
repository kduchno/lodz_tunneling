/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TechUpgrade } from '../game/types';
import {
  FlaskConical,
  Sparkles,
  Lock,
  CheckCircle2,
  Clock,
  Coins,
  Cpu,
  Layers,
  Volume2,
  Car,
  ShieldCheck,
  Disc,
} from 'lucide-react';
import { sound } from '../game/audio';

interface TechTreePanelProps {
  techTree: TechUpgrade[];
  budgetPLN: number;
  onStartResearch: (techId: string) => void;
}

export const TechTreePanel: React.FC<TechTreePanelProps> = ({
  techTree,
  budgetPLN,
  onStartResearch,
}) => {
  const activeResearch = techTree.find((t) => t.status === 'researching');
  const completedCount = techTree.filter((t) => t.status === 'completed').length;

  const getCategoryIcon = (category: TechUpgrade['category']) => {
    switch (category) {
      case 'tbm_mechanics':
        return <Disc className="w-4 h-4 text-amber-400" />;
      case 'geology_scanners':
        return <Layers className="w-4 h-4 text-cyan-400" />;
      case 'noise_acoustics':
        return <Volume2 className="w-4 h-4 text-indigo-400" />;
      case 'traffic_its':
        return <Car className="w-4 h-4 text-emerald-400" />;
      case 'worker_safety':
        return <ShieldCheck className="w-4 h-4 text-rose-400" />;
      default:
        return <Cpu className="w-4 h-4 text-amber-400" />;
    }
  };

  const getCategoryName = (category: TechUpgrade['category']) => {
    switch (category) {
      case 'tbm_mechanics':
        return 'Mechanika TBM';
      case 'geology_scanners':
        return 'Skanery Geologiczne';
      case 'noise_acoustics':
        return 'Akustyka & Wibracje';
      case 'traffic_its':
        return 'Ruch Drogowy ITS';
      case 'worker_safety':
        return 'BHP & Śluzy Górnicze';
      default:
        return 'B+R Inżynieria';
    }
  };

  const handleStart = (techId: string, costPLN: number) => {
    if (budgetPLN < costPLN || activeResearch) {
      sound.playAlert();
      return;
    }
    sound.playPayout();
    onStartResearch(techId);
  };

  return (
    <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 select-none shadow-xl flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-tech font-bold text-base text-neutral-100">
                Centrum Badawczo-Rozwojowe (B+R) & Technologie Górnicze
              </h2>
              <span className="text-xs px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-mono">
                Politechnika Łódzka & PKP PLK
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono">
              Inwestuj w diamentowe dyski, radary 3D przodka, tłumiki drgań i inteligentny ruch ITS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
            <span className="text-neutral-400">Opracowane: </span>
            <span className="font-bold text-emerald-400 text-sm tabular-nums">
              {completedCount} / {techTree.length}
            </span>
          </div>
        </div>
      </div>

      {/* Active Research Progress Banner */}
      {activeResearch && (
        <div className="bg-neutral-950 border border-amber-500/50 rounded-xl p-4 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="font-tech font-bold text-xs text-amber-400 uppercase tracking-wide">
                Trwają Badania Laboratoryjne:
              </span>
              <span className="font-bold text-neutral-100 text-sm">{activeResearch.name}</span>
            </div>
            <span className="text-xs font-mono text-amber-400 font-bold">
              {activeResearch.progressDays.toFixed(1)} / {activeResearch.durationDays} dni (
              {Math.min(
                100,
                Math.round((activeResearch.progressDays / activeResearch.durationDays) * 100)
              )}
              %)
            </span>
          </div>

          <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-300"
              style={{
                width: `${Math.min(
                  100,
                  (activeResearch.progressDays / activeResearch.durationDays) * 100
                )}%`,
              }}
            />
          </div>
          <div className="text-[11px] font-mono text-neutral-400">
            Efekt po wdrożeniu: <span className="text-emerald-400">{activeResearch.benefitsSummary}</span>
          </div>
        </div>
      )}

      {/* Tech Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {techTree.map((tech) => {
          const isCompleted = tech.status === 'completed';
          const isResearching = tech.status === 'researching';
          const isLocked = tech.status === 'locked';
          const canAfford = budgetPLN >= tech.costPLN && !activeResearch;

          return (
            <div
              key={tech.id}
              className={`rounded-xl p-4 border flex flex-col justify-between transition-all ${
                isCompleted
                  ? 'bg-emerald-950/20 border-emerald-500/40'
                  : isResearching
                  ? 'bg-amber-950/20 border-amber-500/60 ring-1 ring-amber-500/30'
                  : isLocked
                  ? 'bg-neutral-950/40 border-neutral-850 opacity-60'
                  : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <div>
                {/* Header: Category & Tier */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                    {getCategoryIcon(tech.category)}
                    <span>{getCategoryName(tech.category)}</span>
                  </div>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase border ${
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : isResearching
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : isLocked
                        ? 'bg-neutral-800 text-neutral-500 border-neutral-700'
                        : 'bg-neutral-800 text-neutral-300 border-neutral-700'
                    }`}
                  >
                    Tier {tech.tier}
                  </span>
                </div>

                {/* Tech Title */}
                <h3 className="font-tech font-bold text-sm text-neutral-100 mb-1.5 leading-snug">
                  {tech.name}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-3">
                  {tech.description}
                </p>

                {/* Benefit Pill */}
                <div className="bg-neutral-900/90 rounded-lg p-2.5 border border-neutral-800 mb-3">
                  <div className="text-[10px] font-mono text-neutral-500 uppercase font-bold mb-0.5">
                    Wymierne Korzyści:
                  </div>
                  <div className="text-xs font-mono font-semibold text-emerald-400">
                    {tech.benefitsSummary}
                  </div>
                </div>
              </div>

              {/* Action Button & Cost */}
              <div className="pt-2 border-t border-neutral-900">
                <div className="flex items-center justify-between text-xs font-mono mb-2.5">
                  <span className="flex items-center gap-1 text-neutral-400">
                    <Clock className="w-3.5 h-3.5 text-neutral-500" />
                    {tech.durationDays} dni
                  </span>
                  <span className="font-bold text-amber-400">
                    -{(tech.costPLN / 1_000_000).toFixed(2)} mln PLN
                  </span>
                </div>

                {isCompleted ? (
                  <div className="w-full py-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Wdrożono do TBM i Miasta
                  </div>
                ) : isResearching ? (
                  <div className="w-full py-2 px-3 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold flex items-center justify-center gap-2 animate-pulse">
                    <Clock className="w-4 h-4" />
                    Badania w toku...
                  </div>
                ) : isLocked ? (
                  <div className="w-full py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-500 text-xs font-mono flex items-center justify-center gap-2 cursor-not-allowed">
                    <Lock className="w-3.5 h-3.5" />
                    Wymaga technologii Tier 1
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => handleStart(tech.id, tech.costPLN)}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-tech font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      !canAfford
                        ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                        : 'bg-amber-500 hover:bg-amber-400 text-neutral-950 shadow-md active:scale-95'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Rozpocznij Badania B+R</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
