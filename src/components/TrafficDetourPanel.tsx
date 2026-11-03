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
      desc: 'Zielona fala dla 10-tonowych naczep z segmentami obudowy tunelu.',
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
              Integracja Ruchu Miejskiego & Organizacja Objazdów
            </h2>
            <p className="text-xs text-neutral-400 font-mono">
              Zarządzanie newralgicznymi arteriami Łodzi nad trasą tarcz TBM Katarzyna i Faustyna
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

          return (
            <div
              key={street.id}
              className={`bg-neutral-950 rounded-lg p-3.5 border transition-all ${
                isHighlighted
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

              {/* Corridor Telemetry Bars */}
              <div className="grid grid-cols-2 gap-3 mb-3 text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[11px] text-neutral-400 mb-1">
                    <span>Zatłoczenie Jezdni:</span>
                    <span
                      className={`font-bold ${
                        street.congestionPercent > 65
                          ? 'text-rose-400'
                          : street.congestionPercent > 40
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {street.congestionPercent}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        street.congestionPercent > 65
                          ? 'bg-rose-500'
                          : street.congestionPercent > 40
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${street.congestionPercent}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-neutral-400 mb-1">
                    <span>Zadowolenie Pasażerów:</span>
                    <span className="font-bold text-neutral-200">{street.commuterSatisfaction}%</span>
                  </div>
                  <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 transition-all"
                      style={{ width: `${street.commuterSatisfaction}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Mode Selectors */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-900">
                {modeOptions.map((opt) => {
                  const isActive = street.mode === opt.mode;

                  return (
                    <button
                      key={opt.mode}
                      type="button"
                      title={opt.desc}
                      onClick={() => handleModeChange(street.id, opt.mode)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-mono font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-amber-500 text-neutral-950 font-bold shadow'
                          : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200 border border-neutral-800'
                      }`}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
