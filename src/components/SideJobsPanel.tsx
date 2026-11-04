/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SideJob } from '../game/types';
import {
  Briefcase,
  Coins,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Radar,
  Building2,
  Cable,
  Hammer,
  Landmark,
} from 'lucide-react';
import { sound } from '../game/audio';

interface SideJobsPanelProps {
  sideJobs: SideJob[];
  budgetPLN: number;
  onStartJob: (jobId: string) => void;
}

export const SideJobsPanel: React.FC<SideJobsPanelProps> = ({
  sideJobs,
  budgetPLN,
  onStartJob,
}) => {
  const availableJobs = sideJobs.filter((j) => j.status === 'available');
  const inProgressJobs = sideJobs.filter((j) => j.status === 'in_progress');
  const completedJobs = sideJobs.filter((j) => j.status === 'completed');

  const getCategoryIcon = (category: SideJob['category']) => {
    switch (category) {
      case 'georadar_scan':
        return <Radar className="w-4 h-4 text-cyan-400" />;
      case 'historic_underpinning':
        return <Building2 className="w-4 h-4 text-amber-400" />;
      case 'utility_conduit':
        return <Cable className="w-4 h-4 text-emerald-400" />;
      case 'boulder_fracture':
        return <Hammer className="w-4 h-4 text-rose-400" />;
      case 'archaeological_salvage':
        return <Landmark className="w-4 h-4 text-indigo-400" />;
      default:
        return <Briefcase className="w-4 h-4 text-amber-400" />;
    }
  };

  const handleStart = (jobId: string, costPLN: number) => {
    if (budgetPLN < costPLN) {
      sound.playAlert();
      return;
    }
    sound.playPayout();
    onStartJob(jobId);
  };

  return (
    <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 select-none shadow-xl flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-tech font-bold text-base text-neutral-100">
                Kontrakty Pomocnicze & Dodatkowy Budżet Inwestycyjny
              </h2>
              <span className="text-xs px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-mono">
                Granty UE & Zlecenia Miejskie
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono">
              Wykonuj skanowania georadarowe, wzmacniaj zabytki i montuj magistrale miejskie, by pozyskać miliony na budowę!
            </p>
          </div>
        </div>

        {/* Counter */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
            <span className="text-neutral-400">W Realizacji: </span>
            <span className="font-bold text-amber-400 text-sm tabular-nums">
              {inProgressJobs.length}
            </span>
          </div>
          <div className="bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800 hidden sm:block">
            <span className="text-neutral-400">Ukończone: </span>
            <span className="font-bold text-emerald-400 text-sm tabular-nums">
              {completedJobs.length}
            </span>
          </div>
        </div>
      </div>

      {/* In Progress Contracts (if any) */}
      {inProgressJobs.length > 0 && (
        <div>
          <div className="text-xs font-mono text-amber-400 uppercase font-semibold mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Trwające Prace Specjalistyczne:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
            {inProgressJobs.map((job) => {
              const totalMin = job.durationMinutes || (job.durationDays * 4);
              const currentMin = job.progressMinutes || 0;
              const pct = Math.min(100, Math.round((currentMin / totalMin) * 100));

              return (
                <div
                  key={job.id}
                  className="bg-neutral-950 rounded-lg p-3.5 border border-amber-500/40 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-neutral-900 border border-neutral-800">
                        {getCategoryIcon(job.category)}
                      </div>
                      <div>
                        <div className="font-tech font-bold text-xs text-neutral-200">
                          {job.title}
                        </div>
                        <div className="text-[10px] text-neutral-400 font-mono">
                          Zleceniodawca: {job.client}
                        </div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs text-emerald-400 font-bold">
                      +{(job.rewardPLN / 1_000_000).toFixed(2)} mln PLN
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 mb-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      Postęp prac specjalistycznych:
                    </span>
                    <span className="text-amber-400 font-bold">
                      {currentMin.toFixed(1)} / {totalMin} min ({pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Available Side Jobs */}
      <div>
        <div className="text-xs font-mono text-neutral-400 uppercase font-semibold mb-2">
          Dostępne Zlecenia Do Podjęcia:
        </div>

        {availableJobs.length === 0 ? (
          <div className="bg-neutral-950/60 border border-neutral-800 rounded-lg p-6 text-center text-xs text-neutral-400">
            Wszystkie bieżące kontrakty zostały zakontraktowane. Kolejne zlecenia wpłyną od Miasta Łodzi i Konserwatora Zabytków w miarę upływu dni budowy.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {availableJobs.map((job) => {
              const canAfford = budgetPLN >= job.costPLN;
              const netProfit = job.rewardPLN - job.costPLN;

              return (
                <div
                  key={job.id}
                  className="bg-neutral-950 rounded-xl p-3.5 border border-neutral-800 hover:border-neutral-700 flex flex-col justify-between transition-all"
                >
                  <div>
                    {/* Top Header */}
                    <div className="flex items-start gap-2.5 mb-2">
                      <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 shrink-0">
                        {getCategoryIcon(job.category)}
                      </div>
                      <div>
                        <h3 className="font-tech font-bold text-xs text-neutral-200 leading-tight">
                          {job.title}
                        </h3>
                        <p className="text-[10px] text-neutral-400 font-mono mt-0.5">
                          {job.client}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed mb-3">
                      {job.description}
                    </p>
                  </div>

                  {/* Financial & Duration Metrics */}
                  <div className="pt-2 border-t border-neutral-900">
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-3">
                      <div>
                        <div className="text-[10px] text-neutral-500">Wkład Własny:</div>
                        <div className="font-bold text-amber-400">
                          -{(job.costPLN / 1_000_000).toFixed(2)} mln PLN
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-neutral-500">Wypłata Po Sukcesie:</div>
                        <div className="font-bold text-emerald-400">
                          +{(job.rewardPLN / 1_000_000).toFixed(2)} mln PLN
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-2.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        Czas: {job.durationMinutes || (job.durationDays * 4)} min
                      </span>
                      <span className="text-emerald-400 font-semibold">
                        Zysk netto: +{(netProfit / 1_000_000).toFixed(2)} mln PLN
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => handleStart(job.id, job.costPLN)}
                      className={`w-full py-2 px-3 rounded-lg text-xs font-tech font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        !canAfford
                          ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-neutral-950 shadow-md'
                      }`}
                    >
                      <span>Podpisz Kontrakt</span>
                      <span>(-{(job.costPLN / 1_000_000).toFixed(2)} mln PLN)</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
