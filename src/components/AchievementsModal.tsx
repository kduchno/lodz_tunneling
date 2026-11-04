/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DistrictAchievement } from '../game/types';
import {
  Award,
  X,
  CheckCircle,
  Building2,
  Landmark,
  Drill,
  Coins,
  Factory,
  Sparkles,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { sound } from '../game/audio';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  achievements: DistrictAchievement[];
  goldenShieldShards: number;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
  achievements,
  goldenShieldShards,
}) => {
  if (!isOpen) return null;

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const getDistrictIcon = (id: DistrictAchievement['id']) => {
    switch (id) {
      case 'baluty':
        return <Building2 className="w-5 h-5 text-amber-400" />;
      case 'srodmiescie':
        return <Landmark className="w-5 h-5 text-cyan-400" />;
      case 'polesie':
        return <Drill className="w-5 h-5 text-emerald-400" />;
      case 'widzew':
        return <Coins className="w-5 h-5 text-indigo-400" />;
      case 'gorna':
        return <Factory className="w-5 h-5 text-rose-400" />;
      default:
        return <Award className="w-5 h-5 text-amber-400" />;
    }
  };

  const getDistrictColor = (id: DistrictAchievement['id'], unlocked: boolean) => {
    if (!unlocked) return 'border-neutral-800 bg-neutral-950/80';
    switch (id) {
      case 'baluty':
        return 'border-amber-500/60 bg-amber-950/20 shadow-amber-500/10';
      case 'srodmiescie':
        return 'border-cyan-500/60 bg-cyan-950/20 shadow-cyan-500/10';
      case 'polesie':
        return 'border-emerald-500/60 bg-emerald-950/20 shadow-emerald-500/10';
      case 'widzew':
        return 'border-indigo-500/60 bg-indigo-950/20 shadow-indigo-500/10';
      case 'gorna':
        return 'border-rose-500/60 bg-rose-950/20 shadow-rose-500/10';
      default:
        return 'border-amber-500/60 bg-neutral-900';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none animate-fadeIn">
      <div className="w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black font-tech text-neutral-100">
                  OSIĄGNIĘCIA DZIELNIC ŁODZI
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">
                  {unlockedCount} / {achievements.length} Odblokowane
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-mono">
                Każda z 5 historycznych dzielnic oferuje unikalny stały bonus pasywny (max +5%)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prestige Shards Highlight Bar */}
        <div className="px-6 py-2.5 bg-gradient-to-r from-amber-950/40 via-neutral-900 to-amber-950/40 border-b border-neutral-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Złote Kawałki Tarczy (Prestiż): <strong>{goldenShieldShards} szt.</strong>
            </span>
          </div>
          <div className="text-[11px] text-neutral-400">
            {goldenShieldShards > 0
              ? `Bonus startowy do nowej budowy: +${goldenShieldShards * 5}% budżetu poczatkowego`
              : 'Wykop cały tunel z dodatnim budżetem, aby zdobyć Złoty Kawałek Tarczy!'}
          </div>
        </div>

        {/* Achievements List */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 gap-3.5">
            {achievements.map((ach) => {
              const cardColor = getDistrictColor(ach.id, ach.unlocked);

              return (
                <div
                  key={ach.id}
                  className={`p-4 rounded-xl border transition-all ${cardColor} shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4`}
                >
                  {/* Left: Icon & Title & Description */}
                  <div className="flex items-start gap-3.5 max-w-xl">
                    <div className="p-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 shrink-0 mt-0.5">
                      {getDistrictIcon(ach.id)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                          Dzielnica {ach.districtName}
                        </span>
                        {ach.unlocked && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                            <CheckCircle className="w-3 h-3" />
                            Odblokowane
                          </span>
                        )}
                      </div>
                      <h3 className="font-tech font-bold text-sm text-neutral-100 mb-1">
                        {ach.title}
                      </h3>
                      <p className="text-xs text-neutral-300 mb-2 leading-relaxed">
                        {ach.description}
                      </p>
                      <div className="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                        <span className="text-neutral-500">Wymóg:</span>
                        <span>{ach.requirementText}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Bonus Badge & Progress */}
                  <div className="md:w-60 shrink-0 flex flex-col justify-center border-t md:border-t-0 md:border-l border-neutral-800/80 pt-3 md:pt-0 md:pl-4">
                    <div className="mb-2">
                      <div className="text-[10px] uppercase font-mono text-neutral-400 mb-1">
                        Pasywny Bonus (Max 5%):
                      </div>
                      <div
                        className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1.5 ${
                          ach.unlocked
                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-sm'
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                        }`}
                      >
                        <TrendingUp className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                        <span>{ach.statBoostLabel}</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-[10px] font-mono text-neutral-400 mb-1">
                        <span>Postęp:</span>
                        <span className={ach.unlocked ? 'text-emerald-400 font-bold' : 'text-neutral-300'}>
                          {ach.currentProgressText} ({ach.progressPercent}%)
                        </span>
                      </div>
                      <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            ach.unlocked
                              ? 'bg-emerald-500'
                              : 'bg-gradient-to-r from-amber-500 to-amber-400'
                          }`}
                          style={{ width: `${ach.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950/90 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="text-neutral-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Wszystkie odblokowane bonusy sumują się i działają pasywnie w tle rozgrywki.</span>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-tech font-bold text-xs rounded-lg transition-colors cursor-pointer"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
};
