/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CitizenComplaint, CitizenHelpJob } from '../game/types';
import {
  PhoneCall,
  MapPin,
  Clock,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  CheckCircle,
  Building,
  HeartHandshake,
  Users,
  Coins,
  Sparkles,
  Search,
  Hammer,
} from 'lucide-react';
import { sound } from '../game/audio';

interface CitizenHelplinePanelProps {
  complaints: CitizenComplaint[];
  citizenHelpJobs: CitizenHelpJob[];
  budgetPLN: number;
  publicTrustPercent: number;
  reputationHistory: { day: number; trust: number }[];
  onResolveComplaint: (complaintId: string, optionIndex: number) => void;
  onStartHelpJob: (helpJobId: string) => void;
}

export const CitizenHelplinePanel: React.FC<CitizenHelplinePanelProps> = ({
  complaints,
  citizenHelpJobs,
  budgetPLN,
  publicTrustPercent,
  reputationHistory,
  onResolveComplaint,
  onStartHelpJob,
}) => {
  const [subView, setSubView] = useState<'complaints' | 'help_jobs'>('complaints');

  const unresolvedComplaints = complaints.filter((c) => !c.resolved);
  const resolvedCount = complaints.filter((c) => c.resolved).length;

  const availableHelpJobs = citizenHelpJobs.filter((j) => j.status === 'available');
  const inProgressHelpJobs = citizenHelpJobs.filter((j) => j.status === 'in_progress');
  const completedHelpJobs = citizenHelpJobs.filter((j) => j.status === 'completed');

  const handleOptionClick = (complaintId: string, optionIndex: number, costPLN: number) => {
    if (budgetPLN < costPLN) {
      sound.playAlert();
      return;
    }
    sound.playRadioBeep();
    onResolveComplaint(complaintId, optionIndex);
  };

  const handleStartHelp = (helpJobId: string) => {
    sound.playPayout();
    onStartHelpJob(helpJobId);
  };

  return (
    <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 select-none shadow-xl flex flex-col gap-4">
      {/* Header with Sub-tabs and Satisfaction Overview */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-tech font-bold text-base text-neutral-100">
                Centrum Społeczne: Infolinia & Pomoc Mieszkańcom
              </h2>
              <span className="text-xs px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-mono">
                Łódzkie Dialogi
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono">
              Obsługuj zgłoszenia lokatorów, wysyłaj rzeczoznawców i podejmuj zadania pomocowe dla zysku i reputacji
            </p>
          </div>
        </div>

        {/* Sub-view switcher buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setSubView('complaints');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              subView === 'complaints'
                ? 'bg-amber-500 text-neutral-950 shadow'
                : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Skargi i Interwencje</span>
            {unresolvedComplaints.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px]">
                {unresolvedComplaints.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setSubView('help_jobs');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              subView === 'help_jobs'
                ? 'bg-amber-500 text-neutral-950 shadow'
                : 'bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Zadania Pomocy Łodzianom</span>
            {availableHelpJobs.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-600 text-white text-[10px]">
                {availableHelpJobs.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Satisfaction Index Bar & History Mini Sparkline */}
      <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-3">
          <span className="text-neutral-400">Wskaźnik Zaufania Społecznego:</span>
          <span
            className={`text-base font-tech font-bold tabular-nums ${
              publicTrustPercent > 65
                ? 'text-emerald-400'
                : publicTrustPercent > 40
                ? 'text-amber-400'
                : 'text-rose-400'
            }`}
          >
            {publicTrustPercent}%
          </span>
          <span className="text-[11px] text-neutral-500">
            {publicTrustPercent > 75
              ? '(Wysokie poparcie łodzian)'
              : publicTrustPercent > 45
              ? '(Neutralne nastroje miejskie)'
              : '(Groźba blokad i protestów!)'}
          </span>
        </div>

        {/* History trend dots */}
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-neutral-500 mr-1">Trend:</span>
          {reputationHistory.slice(-12).map((item, idx) => (
            <div
              key={idx}
              title={`Dzień ${item.day}: ${item.trust}% zaufania`}
              className={`w-2 rounded-full transition-all ${
                item.trust > 65 ? 'bg-emerald-500' : item.trust > 40 ? 'bg-amber-500' : 'bg-rose-500'
              }`}
              style={{ height: `${Math.max(6, (item.trust / 100) * 16)}px` }}
            />
          ))}
        </div>
      </div>

      {/* 1. CITIZEN COMPLAINTS SUB-VIEW */}
      {subView === 'complaints' && (
        <>
          {unresolvedComplaints.length === 0 ? (
            <div className="bg-neutral-950/70 border border-neutral-800 rounded-lg p-8 text-center flex flex-col items-center justify-center">
              <CheckCircle className="w-10 h-10 text-emerald-500/60 mb-2" />
              <h3 className="font-tech font-bold text-neutral-200 text-sm">
                Wszystkie bieżące skargi mieszkańców zostały rozwiązane!
              </h3>
              <p className="text-xs text-neutral-400 max-w-md mt-1">
                Lokalna społeczność docenia szybki czas reakcji i pakiety ochronne.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {unresolvedComplaints.map((ticket) => {
                const isCritical = ticket.severity === 'critical' || ticket.urgencyDaysLeft <= 1;

                return (
                  <div
                    key={ticket.id}
                    className={`bg-neutral-950 rounded-xl p-4 border transition-all ${
                      isCritical
                        ? 'border-rose-500/80 bg-rose-950/10 ring-1 ring-rose-500/30'
                        : 'border-neutral-800 hover:border-neutral-700'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold font-tech text-neutral-200 text-sm">
                            {ticket.residentName}
                          </span>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold border ${
                              ticket.severity === 'high' || ticket.severity === 'critical'
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            }`}
                          >
                            Priorytet: {ticket.severity}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-amber-400" />
                          <span>{ticket.address}</span>
                          <span>•</span>
                          <span className="text-neutral-500">Dzielnica {ticket.district}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-mono bg-neutral-900 px-2.5 py-1 rounded border border-neutral-800">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>Czas na reakcję: </span>
                        <span className="font-bold text-amber-400 tabular-nums">
                          {ticket.urgencyDaysLeft.toFixed(1)} dni
                        </span>
                      </div>
                    </div>

                    {/* Complaint Quote */}
                    <div className="bg-neutral-900/90 rounded-lg p-3 text-xs text-neutral-300 italic border border-neutral-800/80 mb-3 leading-relaxed">
                      {ticket.issue}
                    </div>

                    {/* Response Options */}
                    <div className="text-[11px] font-mono text-neutral-400 mb-1.5 uppercase font-semibold">
                      Wybierz Działanie Interwencyjne:
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {ticket.options.map((opt, idx) => {
                        const canAfford = budgetPLN >= opt.costPLN;

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={!canAfford}
                            onClick={() => handleOptionClick(ticket.id, idx, opt.costPLN)}
                            className={`p-2.5 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${
                              !canAfford
                                ? 'opacity-50 cursor-not-allowed bg-neutral-950 border-neutral-800'
                                : 'bg-neutral-900 hover:bg-neutral-850 border-neutral-800 hover:border-amber-500/50'
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-1.5 font-tech font-bold text-xs text-neutral-200 mb-1">
                                {opt.type === 'assessment_team' && (
                                  <Search className="w-3.5 h-3.5 text-cyan-400" />
                                )}
                                {opt.type === 'compensation' && (
                                  <Coins className="w-3.5 h-3.5 text-amber-400" />
                                )}
                                {opt.type === 'mitigation_works' && (
                                  <Hammer className="w-3.5 h-3.5 text-emerald-400" />
                                )}
                                <span>{opt.label}</span>
                              </div>
                              <p className="text-[11px] text-neutral-400 line-clamp-2 leading-snug">
                                {opt.description}
                              </p>
                            </div>

                            <div className="flex items-center justify-between text-[11px] font-mono pt-2 mt-2 border-t border-neutral-800/80">
                              <span
                                className={
                                  opt.costPLN > 0
                                    ? 'text-amber-400 font-bold'
                                    : 'text-neutral-500'
                                }
                              >
                                {opt.costPLN > 0
                                  ? `-${(opt.costPLN / 1000).toFixed(0)}k PLN`
                                  : '0 PLN'}
                              </span>
                              <span
                                className={
                                  opt.publicTrustChange >= 0
                                    ? 'text-emerald-400 font-bold'
                                    : 'text-rose-400 font-bold'
                                }
                              >
                                Zaufanie: {opt.publicTrustChange >= 0 ? '+' : ''}
                                {opt.publicTrustChange}%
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
          )}
        </>
      )}

      {/* 2. CITIZEN HELP JOBS SUB-VIEW */}
      {subView === 'help_jobs' && (
        <div className="space-y-4">
          {/* Active in-progress help jobs */}
          {inProgressHelpJobs.length > 0 && (
            <div>
              <div className="text-xs font-mono text-amber-400 uppercase font-semibold mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Realizowane Prace Społeczne:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {inProgressHelpJobs.map((job) => {
                  const totalMin = job.durationMinutes || (job.requiredDays * 4);
                  const currentMin = job.progressMinutes || 0;
                  const pct = Math.min(
                    100,
                    Math.round((currentMin / totalMin) * 100)
                  );

                  return (
                    <div
                      key={job.id}
                      className="bg-neutral-950 rounded-xl p-3.5 border border-amber-500/50"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="font-tech font-bold text-xs text-neutral-100">
                            {job.title}
                          </div>
                          <div className="text-[10px] text-neutral-400 font-mono">
                            Dla: {job.beneficiary} ({job.location})
                          </div>
                        </div>
                        <div className="text-right text-xs font-mono">
                          <span className="text-emerald-400 font-bold">
                            +{(job.budgetRewardPLN / 1_000_000).toFixed(2)}M
                          </span>
                          <span className="text-amber-400 ml-1">+{job.reputationBonusPct}%</span>
                        </div>
                      </div>

                      <div className="flex justify-between text-[11px] font-mono text-neutral-400 mb-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-400" />
                          Postęp prac brygady:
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

          {/* Available Help Jobs */}
          <div>
            <div className="text-xs font-mono text-neutral-400 uppercase font-semibold mb-2">
              Dostępne Zadania Pomocowe dla Społeczności Łodzi:
            </div>

            {availableHelpJobs.length === 0 ? (
              <div className="bg-neutral-950/60 border border-neutral-800 rounded-lg p-6 text-center text-xs text-neutral-400">
                Brak oczekujących zadań pomocy miejskiej. Nowe zlecenia pojawią się w kolejnych dniach.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {availableHelpJobs.map((job) => {
                  const jobMin = job.durationMinutes || (job.requiredDays * 4);
                  return (
                    <div
                      key={job.id}
                      className="bg-neutral-950 rounded-xl p-3.5 border border-neutral-800 hover:border-neutral-700 flex flex-col justify-between transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1.5 text-xs text-neutral-400 font-mono mb-1">
                          <div className="flex items-center gap-1 truncate">
                            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span className="truncate">{job.location}</span>
                          </div>
                          <span className="flex items-center gap-1 text-[11px] text-amber-400 bg-neutral-900 px-1.5 py-0.5 rounded border border-neutral-800 shrink-0">
                            <Clock className="w-3 h-3" />
                            {jobMin} min
                          </span>
                        </div>
                        <h3 className="font-tech font-bold text-xs text-neutral-100 mb-1">
                          {job.title}
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed mb-3">
                          {job.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-neutral-900">
                        <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2.5">
                          <div>
                            <div className="text-[10px] text-neutral-500">Budżet Miasta:</div>
                            <div className="font-bold text-emerald-400">
                              +{(job.budgetRewardPLN / 1_000_000).toFixed(2)} mln PLN
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-neutral-500">Wzrost Zaufania:</div>
                            <div className="font-bold text-cyan-400">
                              +{job.reputationBonusPct}%
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleStartHelp(job.id)}
                          className="w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-neutral-950 text-xs font-tech font-bold transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
                        >
                          <HeartHandshake className="w-3.5 h-3.5" />
                          <span>Wyślij Brygadę Pomocową ({jobMin} min)</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
