/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LogMessage, Milestone, TBMState } from '../game/types';
import {
  Trophy,
  Radio,
  CheckCircle2,
  Clock,
  Coins,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
} from 'lucide-react';

interface MilestonesAndLogsProps {
  milestones: Milestone[];
  logs: LogMessage[];
  tbmKatarzyna: TBMState;
  tbmFaustyna: TBMState;
}

export const MilestonesAndLogs: React.FC<MilestonesAndLogsProps> = ({
  milestones,
  logs,
  tbmKatarzyna,
  tbmFaustyna,
}) => {
  const [logFilter, setLogFilter] = useState<'all' | 'warning' | 'success'>('all');

  const filteredLogs = logs.filter((log) => {
    if (logFilter === 'warning') return log.type === 'warning' || log.type === 'danger';
    if (logFilter === 'success') return log.type === 'success';
    return true;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
      {/* 1. EU Co-Financing & Breakthrough Milestones */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 select-none shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <h2 className="font-tech font-bold text-sm text-neutral-100 uppercase tracking-wide">
                Kamienie Milowe & Transze Unijne (CEF / POIiŚ)
              </h2>
            </div>
            <span className="text-[11px] font-mono text-emerald-400 font-bold">
              {milestones.filter((m) => m.completed).length} / {milestones.length} Ukończone
            </span>
          </div>

          <div className="space-y-2.5">
            {milestones.map((milestone) => {
              const currentMeters =
                milestone.id === 'm2_faustyna_branch_1'
                  ? tbmFaustyna.currentDistanceMeters
                  : tbmKatarzyna.currentDistanceMeters;

              const progressPct = Math.min(
                100,
                Math.round((currentMeters / milestone.requiredMeters) * 100)
              );

              return (
                <div
                  key={milestone.id}
                  className={`rounded-lg p-3 border transition-all ${
                    milestone.completed
                      ? 'bg-emerald-950/20 border-emerald-500/40 text-neutral-200'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      {milestone.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 text-amber-500/70 shrink-0" />
                      )}
                      <div>
                        <div
                          className={`font-tech font-bold text-xs ${
                            milestone.completed ? 'text-emerald-300' : 'text-neutral-200'
                          }`}
                        >
                          {milestone.title}
                        </div>
                        <div className="text-[10px] text-neutral-400 font-mono">
                          Stacja docelowa: {milestone.stationName}
                        </div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs">
                      <span
                        className={
                          milestone.completed
                            ? 'text-emerald-400 font-bold'
                            : 'text-amber-400 font-bold'
                        }
                      >
                        +{(milestone.rewardPLN / 1_000_000).toFixed(0)} mln PLN
                      </span>
                      {milestone.completed && (
                        <div className="text-[9px] text-emerald-500 uppercase font-bold">
                          WYPŁACONO
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress bar if not completed */}
                  {!milestone.completed && (
                    <div className="mt-2">
                      <div className="flex justify-between text-[10px] font-mono text-neutral-400 mb-0.5">
                        <span>Postęp tarczy:</span>
                        <span>
                          {currentMeters}m / {milestone.requiredMeters}m ({progressPct}%)
                        </span>
                      </div>
                      <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-neutral-800/80 mt-3 text-[11px] text-neutral-400 font-mono flex items-center justify-between">
          <span>Łączna pula dotacji unijnej: 91 mln PLN</span>
          <span className="text-amber-400">Termin: 180 dni</span>
        </div>
      </div>

      {/* 2. Dispatch Radio Logs */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 select-none shadow-xl flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              <h2 className="font-tech font-bold text-sm text-neutral-100 uppercase tracking-wide">
                Dziennik Łączności & Raporty Budowy
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setLogFilter('all')}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  logFilter === 'all'
                    ? 'bg-neutral-800 text-neutral-200 font-bold'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Wszystkie
              </button>
              <button
                type="button"
                onClick={() => setLogFilter('warning')}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  logFilter === 'warning'
                    ? 'bg-rose-950/60 text-rose-300 font-bold border border-rose-500/30'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Alerty
              </button>
              <button
                type="button"
                onClick={() => setLogFilter('success')}
                className={`px-2 py-0.5 rounded cursor-pointer ${
                  logFilter === 'success'
                    ? 'bg-emerald-950/60 text-emerald-300 font-bold border border-emerald-500/30'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                Sukcesy
              </button>
            </div>
          </div>

          {/* Logs scrollable container */}
          <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
            {filteredLogs.map((log) => {
              const badgeColor =
                log.type === 'danger'
                  ? 'bg-rose-500/10 border-rose-500/40 text-rose-300'
                  : log.type === 'warning'
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                  : log.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                  : 'bg-neutral-800/60 border-neutral-700 text-neutral-300';

              return (
                <div
                  key={log.id}
                  className={`p-2.5 rounded-lg border text-xs font-mono flex items-start gap-2.5 ${badgeColor}`}
                >
                  <div className="text-[10px] text-neutral-400 shrink-0 font-bold pt-0.5">
                    D{log.day} {log.timestamp}
                  </div>
                  <div className="leading-relaxed text-[11px] flex-1">{log.text}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 text-[10px] text-neutral-500 font-mono flex items-center justify-between mt-2 border-t border-neutral-800/60">
          <span>Łączność cyfrowa TETRA / PKP Polskie Linie Kolejowe</span>
          <span>Kanał: DYSPOZYTORNIA_LODZ</span>
        </div>
      </div>
    </div>
  );
};
