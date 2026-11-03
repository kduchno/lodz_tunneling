/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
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
  Filter,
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
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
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
        return 'Akustyka & Drgania';
      case 'traffic_its':
        return 'Ruch Drogowy ITS';
      case 'worker_safety':
        return 'BHP & Śluzy';
      default:
        return 'B+R Inżynieria';
    }
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const handleStart = (techId: string, costPLN: number) => {
    if (budgetPLN < costPLN || activeResearch) {
      sound.playAlert();
      return;
    }
    sound.playPayout();
    onStartResearch(techId);
  };

  const filteredTech = selectedCategory === 'all'
    ? techTree
    : techTree.filter((t) => t.category === selectedCategory);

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
                Centrum Badawczo-Rozwojowe B+R (20 Technologii)
              </h2>
              <span className="text-xs px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-mono">
                Politechnika Łódzka & PKP PLK
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono">
              Badania trwają od kilkunastu minut do paru godzin gry, zapewniając stałe ulepszenia maszyn i miasta
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
            <span className="text-neutral-400">Wdrożone technologie: </span>
            <span className="font-bold text-emerald-400 text-sm tabular-nums">
              {completedCount} / {techTree.length}
            </span>
          </div>
        </div>
      </div>

      {/* Active Research Progress Banner */}
      {activeResearch && (
        <div className="bg-neutral-950 border border-amber-500/50 rounded-xl p-4 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="font-tech font-bold text-xs text-amber-400 uppercase tracking-wide">
                Trwają Badania Laboratoryjne:
              </span>
              <span className="font-bold text-neutral-100 text-sm">{activeResearch.name}</span>
            </div>
            <span className="text-xs font-mono text-amber-400 font-bold">
              {Math.floor(activeResearch.progressMinutes || 0)} / {activeResearch.durationMinutes || 30} min (
              {Math.min(
                100,
                Math.round(
                  ((activeResearch.progressMinutes || 0) /
                    (activeResearch.durationMinutes || 30)) *
                    100
                )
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
                  ((activeResearch.progressMinutes || 0) /
                    (activeResearch.durationMinutes || 30)) *
                    100
                )}%`,
              }}
            />
          </div>
          <div className="text-[11px] font-mono text-neutral-400 flex items-center justify-between">
            <span>Efekt po zakończeniu: <strong className="text-emerald-400">{activeResearch.benefitsSummary}</strong></span>
            {activeResearch.effects.catastropheRiskReductionPct && (
              <span className="text-cyan-400 font-bold">Redukcja ryzyka tąpnięć: -{activeResearch.effects.catastropheRiskReductionPct}%</span>
            )}
          </div>
        </div>
      )}

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-mono">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0 font-bold ${
            selectedCategory === 'all'
              ? 'bg-amber-500 text-neutral-950 shadow'
              : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          Wszystkie ({techTree.length})
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('tbm_mechanics')}
          className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'tbm_mechanics'
              ? 'bg-amber-500 text-neutral-950 font-bold shadow'
              : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          Mechanika TBM (4)
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('geology_scanners')}
          className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'geology_scanners'
              ? 'bg-amber-500 text-neutral-950 font-bold shadow'
              : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          Skanery Geologiczne (4)
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('noise_acoustics')}
          className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'noise_acoustics'
              ? 'bg-amber-500 text-neutral-950 font-bold shadow'
              : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          Akustyka & Drgania (4)
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('traffic_its')}
          className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'traffic_its'
              ? 'bg-amber-500 text-neutral-950 font-bold shadow'
              : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          Ruch Drogowy ITS (4)
        </button>
        <button
          type="button"
          onClick={() => setSelectedCategory('worker_safety')}
          className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'worker_safety'
              ? 'bg-amber-500 text-neutral-950 font-bold shadow'
              : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          BHP & Bezpieczeństwo (4)
        </button>
      </div>

      {/* Grid of Upgrades */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {filteredTech.map((tech) => {
          const isCompleted = tech.status === 'completed';
          const isResearching = tech.status === 'researching';
          const isLocked = tech.status === 'locked';
          const canAfford = budgetPLN >= tech.costPLN;
          const isAvailable = tech.status === 'available';

          const durationText = formatDuration(tech.durationMinutes || Math.round(tech.durationDays * 24 * 60));

          return (
            <div
              key={tech.id}
              className={`p-3.5 rounded-xl border flex flex-col justify-between transition-all relative overflow-hidden ${
                isCompleted
                  ? 'bg-emerald-950/20 border-emerald-500/40 text-neutral-200'
                  : isResearching
                  ? 'bg-amber-950/30 border-amber-500 shadow-md ring-1 ring-amber-500/50'
                  : isLocked
                  ? 'bg-neutral-950/40 border-neutral-850 text-neutral-500 opacity-60'
                  : 'bg-neutral-950 border-neutral-800 hover:border-neutral-700 text-neutral-300'
              }`}
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between gap-1.5 mb-2">
                  <div className="flex items-center gap-1.5">
                    {getCategoryIcon(tech.category)}
                    <span className="text-[10px] font-mono text-neutral-400 uppercase">
                      Poziom {tech.tier} · {getCategoryName(tech.category)}
                    </span>
                  </div>

                  {isCompleted && (
                    <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      <CheckCircle2 className="w-3 h-3" />
                      Wdrożone
                    </span>
                  )}
                  {isResearching && (
                    <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded animate-pulse">
                      Badania...
                    </span>
                  )}
                  {isLocked && (
                    <span className="flex items-center gap-1 text-[10px] font-mono text-neutral-500">
                      <Lock className="w-3 h-3" />
                      Zablokowane
                    </span>
                  )}
                </div>

                <h3 className="font-tech font-bold text-sm text-neutral-100 mb-1 leading-snug">
                  {tech.name}
                </h3>
                <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                  {tech.description}
                </p>
              </div>

              {/* Bottom Specs & Action */}
              <div>
                <div className="p-2 rounded-lg bg-neutral-900/80 border border-neutral-800/80 mb-3 text-[11px] font-mono text-emerald-400">
                  <span className="text-neutral-500 block text-[9px] uppercase">Wymierne Korzyści:</span>
                  {tech.benefitsSummary}
                  {tech.effects.catastropheRiskReductionPct && (
                    <span className="text-cyan-400 block text-[10px] font-bold mt-0.5">
                      ✓ -{tech.effects.catastropheRiskReductionPct}% ryzyka katastrofy jezdni
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-neutral-900">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-neutral-500">Koszt B+R:</span>
                    <span className="font-bold text-amber-300">
                      {(tech.costPLN / 1000).toFixed(0)}k PLN
                    </span>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-neutral-500">Czas Badań:</span>
                    <span className="text-neutral-300 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-neutral-500" />
                      {durationText}
                    </span>
                  </div>
                </div>

                {isAvailable && (
                  <button
                    type="button"
                    disabled={!canAfford || Boolean(activeResearch)}
                    onClick={() => handleStart(tech.id, tech.costPLN)}
                    className={`w-full mt-3 py-2 px-3 rounded-lg text-xs font-tech font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      !canAfford || activeResearch
                        ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                        : 'bg-amber-500 hover:bg-amber-400 text-neutral-950 shadow-md'
                    }`}
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    Rozpocznij Badania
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
