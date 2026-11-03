/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StreetCorridor } from '../game/types';
import {
  Car,
  Bus,
  AlertTriangle,
  Truck,
  ShieldCheck,
  Ban,
  ArrowRightLeft,
  Navigation,
  ShieldAlert,
  Flame,
  Siren,
} from 'lucide-react';
import { sound } from '../game/audio';

interface TrafficDetourPanelProps {
  streets: StreetCorridor[];
  trafficFlowPercent: number;
  onSetStreetMode: (streetId: string, mode: StreetCorridor['mode']) => void;
  selectedStreetId?: string;
}

export const TrafficDetourPanel: React.FC<TrafficDetourPanelProps> = ({
  streets,
  trafficFlowPercent,
  onSetStreetMode,
  selectedStreetId,
}) => {
  const modeOptions: {
    mode: StreetCorridor['mode'];
    label: string;
    icon: React.ReactNode;
    desc: string;
  }[] = [
    {
      mode: 'normal',
      label: 'Standard',
      icon: <Car className="w-3.5 h-3.5" />,
      desc: 'Pełna przepustowość aut i tramwajów MPK. Brak dodatkowych kosztów.',
    },
    {
      mode: 'police_patrol_detour',
      label: 'Patrol Policji & Objazd',
      icon: <Siren className="w-3.5 h-3.5 text-blue-400" />,
      desc: 'Radiowozy KMP Łódź kierują ruchem ręcznie. Płynność +20%, brak zatorów.',
    },
    {
      mode: 'risky_open_corridor',
      label: 'Przejazd na Własne Ryzyko',
      icon: <ShieldAlert className="w-3.5 h-3.5 text-rose-500 animate-pulse" />,
      desc: 'Celowe niezablokowanie drogi! Zadowolenie 100%, ale wysokie ryzyko katastrofy / tąpnięcia jezdni.',
    },
    {
      mode: 'lane_reduction',
      label: 'Zwężenie',
      icon: <ArrowRightLeft className="w-3.5 h-3.5" />,
      desc: 'Ruch wahadłowy / 1 pas. Ułatwia dojazd sprzętu.',
    },
    {
      mode: 'tram_bypass_zlines',
      label: 'Linia Zastępcza Z',
      icon: <Bus className="w-3.5 h-3.5 text-amber-400" />,
      desc: 'Wstrzymanie tramwajów nad przodkiem, szybkie autobusy zastępcze Z-linie.',
    },
    {
      mode: 'full_detour',
      label: 'Pełny Objazd',
      icon: <Ban className="w-3.5 h-3.5 text-rose-400" />,
      desc: 'Całkowite zamknięcie jezdni. Chroni spękane piwnice zabytków.',
    },
    {
      mode: 'logistics_priority',
      label: 'Korytarz Tubingów',
      icon: <Truck className="w-3.5 h-3.5 text-emerald-400" />,
      desc: 'Zielona fala dla naczep z 10-tonowymi segmentami obudowy tunelu.',
    },
  ];

  const handleModeChange = (streetId: string, mode: StreetCorridor['mode']) => {
    sound.playClick();
    onSetStreetMode(streetId, mode);
  };

  return (
    <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 select-none shadow-xl flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Navigation className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-tech font-bold text-base text-neutral-100">
              Integracja Ruchu Miejskiego, Objazdy & Patrole Policji
            </h2>
            <p className="text-xs text-neutral-400 font-mono">
              Zarządzanie newralgicznymi arteriami Łodzi nad przodkiem tarcz Katarzyna i Faustyna
            </p>
          </div>
        </div>

        {/* Global Traffic Flow Indicator */}
        <div className="flex items-center gap-3 bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
          <Car className="w-4 h-4 text-neutral-400" />
          <div className="text-xs font-mono">
            <span className="text-neutral-400">Średnia Płynność MPK: </span>
            <span
              className={`font-bold text-sm ${
                trafficFlowPercent > 70
                  ? 'text-emerald-400'
                  : trafficFlowPercent > 45
                  ? 'text-amber-400'
                  : 'text-rose-400'
              }`}
            >
              {trafficFlowPercent}%
            </span>
          </div>
        </div>
      </div>

      {/* Street Corridors Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {streets.map((street) => {
          const isHighlighted = selectedStreetId === street.id;
          const isRiskyOpen = street.mode === 'risky_open_corridor';
          const isPolicePatrol = street.mode === 'police_patrol_detour';

          return (
            <div
              key={street.id}
              className={`bg-neutral-950 rounded-lg p-3.5 border transition-all ${
                isRiskyOpen
                  ? 'border-rose-500/80 bg-rose-950/20 ring-1 ring-rose-500/50'
                  : isPolicePatrol
                  ? 'border-blue-500/80 bg-blue-950/20 ring-1 ring-blue-500/40'
                  : isHighlighted
                  ? 'border-amber-500 ring-1 ring-amber-500/40 bg-neutral-950'
                  : 'border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {/* Corridor Title & Area */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-tech font-bold text-sm text-neutral-200">
                    {street.name}
                  </h3>
                  <div className="text-[11px] text-neutral-400 font-mono flex items-center gap-1.5 mt-0.5">
                    <span>Strefa: {street.surfaceArea}</span>
                    <span>•</span>
                    <span className="text-amber-400/90">{street.connectedStation}</span>
                  </div>
                </div>

                {/* Risk Badge */}
                <div className="flex flex-col items-end">
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase border ${
                      street.riskOfSubsidence > 60
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                        : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    }`}
                  >
                    Ryzyko Osiadania: {street.riskOfSubsidence}%
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono mt-1">
                    Koszt objazdu: {(street.detourCostPerDay / 1000).toFixed(0)}k PLN/dzień
                  </span>
                </div>
              </div>

              {/* Risky Open Warning Banner */}
              {isRiskyOpen && (
                <div className="mb-3 p-2 rounded-lg bg-rose-950/60 border border-rose-500/60 flex items-center justify-between text-xs font-mono text-rose-300">
                  <span className="flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
                    Brak blokady! Ryzyko katastrofy drogowej: {street.collapseRiskPercent || 35}% na dobę
                  </span>
                  <span className="text-[10px] text-neutral-300">Zadowolenie aut: 100%</span>
                </div>
              )}

              {/* Police Patrol Banner */}
              {isPolicePatrol && (
                <div className="mb-3 p-2 rounded-lg bg-blue-950/60 border border-blue-500/60 flex items-center justify-between text-xs font-mono text-blue-300">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Siren className="w-4 h-4 text-blue-400" />
                    Patrol Policji KMP Łódź kieruje objazdem manualnie
                  </span>
                  <span className="text-[10px] text-blue-200">Korki zredukowane</span>
                </div>
              )}

              {/* Corridor Telemetry Bars */}
              <div className="grid grid-cols-2 gap-3 mb-3 text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[11px] text-neutral-400 mb-1">
                    <span>Kongestia (Korki):</span>
                    <span
                      className={`font-bold ${
                        street.congestionPercent > 70
                          ? 'text-rose-400'
                          : street.congestionPercent > 40
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {Math.round(street.congestionPercent)}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        street.congestionPercent > 70
                          ? 'bg-rose-500'
                          : street.congestionPercent > 40
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min(100, street.congestionPercent)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-neutral-400 mb-1">
                    <span>Zadowolenie Kierowców:</span>
                    <span
                      className={`font-bold ${
                        street.commuterSatisfaction > 60
                          ? 'text-emerald-400'
                          : street.commuterSatisfaction > 35
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {Math.round(street.commuterSatisfaction)}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        street.commuterSatisfaction > 60
                          ? 'bg-emerald-500'
                          : street.commuterSatisfaction > 35
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, street.commuterSatisfaction)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Mode Selection Buttons */}
              <div className="border-t border-neutral-900 pt-2.5">
                <span className="text-[10px] text-neutral-500 uppercase font-mono block mb-1.5">
                  Tryb Organizacji Ruchu:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {modeOptions.map((opt) => {
                    const isSelected = street.mode === opt.mode;

                    return (
                      <button
                        key={opt.mode}
                        type="button"
                        onClick={() => handleModeChange(street.id, opt.mode)}
                        title={opt.desc}
                        className={`p-2 rounded border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? opt.mode === 'risky_open_corridor'
                              ? 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold shadow'
                              : opt.mode === 'police_patrol_detour'
                              ? 'bg-blue-500/20 border-blue-500 text-blue-300 font-bold shadow'
                              : 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow'
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-xs font-tech">
                          {opt.icon}
                          <span className="truncate">{opt.label}</span>
                        </div>
                        <span className="text-[9px] text-neutral-500 line-clamp-1 mt-1 font-mono">
                          {opt.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
