/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TBMState } from '../game/types';
import {
  Wrench,
  RotateCw,
  Gauge,
  Sliders,
  AlertTriangle,
  CheckCircle2,
  Disc,
  Play,
  Pause,
  Layers,
  Sparkles,
} from 'lucide-react';
import { sound } from '../game/audio';

interface TBMControlPanelProps {
  tbm: TBMState;
  budgetPLN: number;
  onUpdateTBM: (updates: Partial<Pick<TBMState, 'rpm' | 'thrustPressureBar' | 'slurryPressureBar' | 'status'>>) => void;
  onMaintenance: () => void;
}

export const TBMControlPanel: React.FC<TBMControlPanelProps> = ({
  tbm,
  budgetPLN,
  onUpdateTBM,
  onMaintenance,
}) => {
  const isKatarzyna = tbm.id === 'katarzyna';

  // Pressure delta vs ideal balance
  const pressureDelta = tbm.slurryPressureBar - tbm.targetSlurryBar;
  const isPressureBalanced = Math.abs(pressureDelta) <= 0.3;
  const isPressureWarning = Math.abs(pressureDelta) > 0.6;

  const handleRPMChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    sound.playDrillHum(val);
    onUpdateTBM({ rpm: val });
  };

  const handleThrustChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    sound.playHydraulics();
    onUpdateTBM({ thrustPressureBar: val });
  };

  const handleSlurryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    sound.playClick();
    onUpdateTBM({ slurryPressureBar: val });
  };

  const toggleDrillStatus = () => {
    sound.playClick();
    if (tbm.status === 'drilling') {
      onUpdateTBM({ status: 'paused' });
    } else if (tbm.status === 'paused') {
      onUpdateTBM({ status: 'drilling' });
    }
  };

  const handleServiceClick = () => {
    sound.playHydraulics();
    onMaintenance();
  };

  const stratumLabels: Record<TBMState['currentStratum'], { name: string; hardness: string; color: string }> = {
    sandy_clay: { name: 'Piaski Pylaste & Glina', hardness: 'Umiarkowana', color: 'text-amber-400' },
    glacial_gravel: { name: 'Żwiry Polodowcowe', hardness: 'Podwyższona', color: 'text-orange-400' },
    dense_clay: { name: 'Iły Poznańskie (Spoiste)', hardness: 'Wysoka plastyczność', color: 'text-stone-300' },
    boulder_cluster: { name: 'Skupisko Głazów Narzutowych', hardness: 'BARDZO WYSOKA (Ryzyko)', color: 'text-rose-400' },
    groundwater_fault: { name: 'Uskok Wodonośny', hardness: 'Wysokie parcie wody', color: 'text-cyan-400' },
  };

  const stratumInfo = stratumLabels[tbm.currentStratum] || stratumLabels.sandy_clay;

  return (
    <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 select-none shadow-xl flex flex-col gap-4">
      {/* Header: Identity & Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center font-tech font-bold text-lg border ${
              isKatarzyna
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                : 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400'
            }`}
          >
            {isKatarzyna ? 'K' : 'F'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-tech font-bold text-base text-neutral-100">
                Pulpit Sterowniczy: {tbm.name}
              </h2>
              <span className="text-xs px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-mono">
                Ø {tbm.diameterMeters} m
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono">
              {isKatarzyna
                ? 'Tunel dwutorowy główny (Koziny ── Śródmieście ── Fabryczna)'
                : 'Tunele jednotorowe odgałęźne (Koziny ── Kaliska / Żabieniec)'}
            </p>
          </div>
        </div>

        {/* Drill Toggle Button */}
        <div className="flex items-center gap-2">
          {tbm.status !== 'maintenance' && (
            <button
              type="button"
              onClick={toggleDrillStatus}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                tbm.status === 'drilling'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                  : 'bg-emerald-500 text-neutral-950 hover:bg-emerald-400'
              }`}
            >
              {tbm.status === 'drilling' ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  Wstrzymaj Drążenie
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Uruchom Głowicę
                </>
              )}
            </button>
          )}

          <div
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase border ${
              tbm.status === 'drilling'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : tbm.status === 'maintenance'
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                : 'bg-neutral-800 border-neutral-700 text-neutral-300'
            }`}
          >
            {tbm.status === 'drilling' ? 'Wiercenie Aktywne' : tbm.status === 'maintenance' ? 'Serwis Hiperbaryczny' : 'Wstrzymana'}
          </div>
        </div>
      </div>

      {/* Main Grid: Parameters & Interactive Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Cutterhead Rotation (RPM) */}
        <div className="bg-neutral-950 p-3.5 rounded-lg border border-neutral-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-xs text-neutral-300 font-semibold">
              <RotateCw className="w-3.5 h-3.5 text-amber-400" />
              Obroty Tarczy (RPM)
            </span>
            <span className="text-sm font-mono font-bold text-amber-400 tabular-nums">
              {tbm.rpm.toFixed(1)} <span className="text-xs text-neutral-500 font-normal">obr/min</span>
            </span>
          </div>

          <input
            type="range"
            min="0.5"
            max="4.0"
            step="0.1"
            value={tbm.rpm}
            disabled={tbm.status === 'maintenance'}
            onChange={handleRPMChange}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
          />

          <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1">
            <span>0.5 (Spokojny)</span>
            <span>2.2 (Standard)</span>
            <span>4.0 (Agresywny)</span>
          </div>
          <p className="text-[11px] text-neutral-400 mt-2">
            Wyższe obroty zwiększają dobowy urobek, lecz potęgują drgania w kamienicach i zużycie dysków.
          </p>
        </div>

        {/* 2. Hydraulic Thrust Force (bar) */}
        <div className="bg-neutral-950 p-3.5 rounded-lg border border-neutral-800 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-xs text-neutral-300 font-semibold">
              <Gauge className="w-3.5 h-3.5 text-cyan-400" />
              Nacisk Siłowników
            </span>
            <span className="text-sm font-mono font-bold text-cyan-400 tabular-nums">
              {tbm.thrustPressureBar} <span className="text-xs text-neutral-500 font-normal">bar</span>
            </span>
          </div>

          <input
            type="range"
            min="15"
            max="55"
            step="1"
            value={tbm.thrustPressureBar}
            disabled={tbm.status === 'maintenance'}
            onChange={handleThrustChange}
            className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
          />

          <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1">
            <span>15 bar</span>
            <span>35 bar (Zalecane)</span>
            <span>55 bar</span>
          </div>
          <p className="text-[11px] text-neutral-400 mt-2">
            Siła docisku głowicy do przodka. Przy twardych głazach zbyt duży nacisk grozi pęknięciem ostrza.
          </p>
        </div>

        {/* 3. Bentonite Slurry Pressure (Crucial for Tenement Stability!) */}
        <div
          className={`p-3.5 rounded-lg border flex flex-col justify-between transition-colors ${
            isPressureWarning
              ? 'bg-rose-950/20 border-rose-500/50'
              : isPressureBalanced
              ? 'bg-neutral-950 border-neutral-800'
              : 'bg-amber-950/20 border-amber-500/40'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="flex items-center gap-1.5 text-xs text-neutral-300 font-semibold">
              <Sliders className="w-3.5 h-3.5 text-emerald-400" />
              Płuczka Bentonitowa
            </span>
            <div className="text-right">
              <span
                className={`text-sm font-mono font-bold tabular-nums ${
                  isPressureWarning ? 'text-rose-400' : isPressureBalanced ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {tbm.slurryPressureBar.toFixed(1)} bar
              </span>
              <span className="text-[10px] text-neutral-400 ml-1 font-mono">
                (Cel: {tbm.targetSlurryBar.toFixed(1)})
              </span>
            </div>
          </div>

          <input
            type="range"
            min="1.4"
            max="4.2"
            step="0.1"
            value={tbm.slurryPressureBar}
            disabled={tbm.status === 'maintenance'}
            onChange={handleSlurryChange}
            className={`w-full cursor-pointer h-1.5 bg-neutral-800 rounded-lg ${
              isPressureWarning ? 'accent-rose-500' : 'accent-emerald-500'
            }`}
          />

          <div className="flex justify-between text-[10px] font-mono mt-1">
            <span className="text-rose-400">Osiadanie (&lt;2.2)</span>
            <span className="text-emerald-400 font-bold">Równowaga (2.8)</span>
            <span className="text-amber-400">Wypchnięcie (&gt;3.4)</span>
          </div>
          <p className="text-[11px] text-neutral-400 mt-2">
            Równoważy parcie górotworu i wód gruntowych pod kamienicami na ul. Zielonej i Gdańskiej.
          </p>
        </div>
      </div>

      {/* Secondary Bar: Cutter Wear, Maintenance & Geological Strata */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        {/* Cutter Wear Gauge */}
        <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="flex items-center gap-1.5 font-semibold text-neutral-300">
              <Disc className="w-3.5 h-3.5 text-neutral-400" />
              Zużycie Dysków Tnących
            </span>
            <span
              className={`font-mono font-bold ${
                tbm.cutterWearPercent > 80
                  ? 'text-rose-400'
                  : tbm.cutterWearPercent > 50
                  ? 'text-amber-400'
                  : 'text-neutral-200'
              }`}
            >
              {Math.round(tbm.cutterWearPercent)}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden mb-2">
            <div
              className={`h-full transition-all duration-300 ${
                tbm.cutterWearPercent > 80
                  ? 'bg-rose-500'
                  : tbm.cutterWearPercent > 50
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${tbm.cutterWearPercent}%` }}
            />
          </div>

          <button
            type="button"
            onClick={handleServiceClick}
            disabled={tbm.status === 'maintenance' || budgetPLN < 850_000 || tbm.cutterWearPercent < 15}
            className={`w-full py-1.5 px-3 rounded text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              tbm.status === 'maintenance'
                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                : tbm.cutterWearPercent >= 60
                ? 'bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold'
                : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-300'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            {tbm.status === 'maintenance'
              ? 'Wymiana dysków w toku...'
              : 'Wymień Dyski Skrawające (850 tys. PLN)'}
          </button>
        </div>

        {/* Current Geological Stratum */}
        <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
          <div className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5 mb-1">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            Rozpoznany Przodek Geologiczny
          </div>
          <div>
            <div className={`text-sm font-bold font-tech ${stratumInfo.color}`}>
              {stratumInfo.name}
            </div>
            <div className="text-[11px] text-neutral-400 font-mono mt-0.5">
              Twardość gruntu: <span className="text-neutral-200">{stratumInfo.hardness}</span>
            </div>
          </div>
          <div className="text-[10px] text-neutral-500 font-mono mt-2">
            Rejon przodka: {tbm.currentDistanceMeters}m / {tbm.targetDistanceMeters}m
          </div>
        </div>

        {/* Production Metrics */}
        <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
          <div className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            Statystyki Odcinka
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div>
              <div className="text-[10px] text-neutral-500">Zainstalowane Tubingi:</div>
              <div className="text-sm font-bold text-neutral-200 tabular-nums">
                {tbm.ringsInstalled} pierścieni
              </div>
            </div>
            <div>
              <div className="text-[10px] text-neutral-500">Wybrany Urobek:</div>
              <div className="text-sm font-bold text-neutral-200 tabular-nums">
                {(tbm.soilExtractedTons / 1000).toFixed(1)}k ton
              </div>
            </div>
          </div>
          <div className="text-[10px] text-emerald-400 font-mono mt-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Zgodność z unijną dyrektywą TEN-T
          </div>
        </div>
      </div>
    </div>
  );
};
