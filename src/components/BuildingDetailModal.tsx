/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BuildingInfo } from '../game/types';
import {
  Building2,
  Calendar,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Activity,
  Wrench,
  X,
  Sparkles,
  Info,
} from 'lucide-react';
import { sound } from '../game/audio';

interface BuildingDetailModalProps {
  building: BuildingInfo | null;
  budgetPLN: number;
  onClose: () => void;
  onInstallSensor: (buildingId: string) => void;
  onReinforce: (buildingId: string) => void;
}

export const BuildingDetailModal: React.FC<BuildingDetailModalProps> = ({
  building,
  budgetPLN,
  onClose,
  onInstallSensor,
  onReinforce,
}) => {
  if (!building) return null;

  const canAffordSensor = budgetPLN >= 80_000 && !building.sensorsInstalled;
  const canAffordReinforce = budgetPLN >= 750_000 && !building.underpinningReinforced;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none animate-fadeIn">
      <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-700 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-neutral-100 flex flex-col gap-4">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header */}
        <div className="flex items-start gap-3 border-b border-neutral-800 pb-3 pr-8">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Karta Obiektu Zabytkowego
              </span>
              <span className="text-xs font-mono text-neutral-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                Rok budowy: <strong className="text-neutral-200">{building.yearBuilt} r.</strong>
              </span>
            </div>
            <h2 className="text-xl font-black font-tech text-neutral-100 leading-tight">
              {building.name}
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{building.address}</span>
            </div>
          </div>
        </div>

        {/* Architectural Style & Stability Gauge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800">
            <div className="text-[10px] text-neutral-500 uppercase font-semibold">Styl Architektoniczny</div>
            <div className="font-tech font-bold text-neutral-200 mt-0.5">
              {building.architecturalStyle}
            </div>
          </div>

          <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800 flex flex-col justify-between">
            <div className="flex justify-between text-[10px] text-neutral-500 uppercase font-semibold">
              <span>Stabilność Konstrukcyjna:</span>
              <span
                className={`font-bold ${
                  building.stabilityPercent > 80
                    ? 'text-emerald-400'
                    : building.stabilityPercent > 50
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
              >
                {building.stabilityPercent}%
              </span>
            </div>
            <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden mt-1.5">
              <div
                className={`h-full transition-all duration-500 ${
                  building.stabilityPercent > 80
                    ? 'bg-emerald-500'
                    : building.stabilityPercent > 50
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${building.stabilityPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Lore & Historical Context */}
        <div className="space-y-3">
          <div className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-800/80">
            <div className="text-xs font-tech font-bold text-amber-400 uppercase tracking-wide mb-1 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              Historia & Architektura Obiektu
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              {building.historyDescription}
            </p>
          </div>

          <div className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-800/80">
            <div className="text-xs font-tech font-bold text-cyan-400 uppercase tracking-wide mb-1 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              Wpływ Drążenia Tunelu Średnicowego
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              {building.engineeringSignificance}
            </p>
          </div>
        </div>

        {/* Protection & Engineering Actions */}
        <div className="pt-2 border-t border-neutral-800 flex flex-wrap gap-2.5 items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              {building.sensorsInstalled ? (
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ) : (
                <Activity className="w-4 h-4 text-neutral-500" />
              )}
              <span className={building.sensorsInstalled ? 'text-emerald-300' : 'text-neutral-500'}>
                Czujniki Sejsmiczne: {building.sensorsInstalled ? 'AKTYWNE' : 'BRAK'}
              </span>
            </span>

            <span className="flex items-center gap-1">
              {building.underpinningReinforced ? (
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ) : (
                <Wrench className="w-4 h-4 text-neutral-500" />
              )}
              <span
                className={
                  building.underpinningReinforced ? 'text-emerald-300' : 'text-neutral-500'
                }
              >
                Iniekcja Mikrocementu: {building.underpinningReinforced ? 'WYKONANA' : 'BRAK'}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!building.sensorsInstalled && (
              <button
                type="button"
                disabled={!canAffordSensor}
                onClick={() => {
                  sound.playClick();
                  onInstallSensor(building.id);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-tech font-bold transition-all cursor-pointer ${
                  !canAffordSensor
                    ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow'
                }`}
              >
                Zainstaluj Czujniki (-80k PLN)
              </button>
            )}

            {!building.underpinningReinforced && (
              <button
                type="button"
                disabled={!canAffordReinforce}
                onClick={() => {
                  sound.playHydraulics();
                  onReinforce(building.id);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-tech font-bold transition-all cursor-pointer ${
                  !canAffordReinforce
                    ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-amber-500 hover:bg-amber-400 text-neutral-950 shadow'
                }`}
              >
                Wzmocnij Fundamenty (-750k PLN)
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-mono text-xs cursor-pointer"
            >
              Zamknij
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
