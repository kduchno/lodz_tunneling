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
  Droplets,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { sound } from '../game/audio';

interface TBMControlPanelProps {
  tbm: TBMState;
  budgetPLN: number;
  onUpdateTBM: (
    updates: Partial<
      Pick<
        TBMState,
        | 'rpm'
        | 'thrustPressureBar'
        | 'slurryPressureBar'
        | 'status'
        | 'foamInjectionActive'
        | 'foamRateLitersMin'
        | 'groutPressureBar'
        | 'hyperbaricMode'
        | 'torqueMode'
      >
    >
  ) => void;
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

  const handleFoamRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    sound.playClick();
    onUpdateTBM({ foamRateLitersMin: val });
  };

  const handleGroutPressureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    sound.playClick();
    onUpdateTBM({ groutPressureBar: val });
  };

  const toggleFoamInjection = () => {
    sound.playClick();
    onUpdateTBM({ foamInjectionActive: !tbm.foamInjectionActive });
  };

  const toggleTorqueMode = () => {
    sound.playClick();
    onUpdateTBM({
      torqueMode: tbm.torqueMode === 'cruise' ? 'high_torque' : 'cruise',
    });
  };

  const toggleHyperbaric = () => {
    sound.playClick();
    onUpdateTBM({ hyperbaricMode: !tbm.hyperbaricMode });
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

  const stratumLabels: Record<
    TBMState['currentStratum'],
    { name: string; hardness: string; color: string }
  > = {
    sandy_clay: {
      name: 'Piaski Pylaste & Glina',
      hardness: 'Umiarkowana',
      color: 'text-amber-400',
    },
    glacial_gravel: {
      name: 'Żwiry Polodowcowe',
      hardness: 'Podwyższona',
      color: 'text-orange-400',
    },
    dense_clay: {
      name: 'Iły Poznańskie (Spoiste)',
      hardness: 'Wysoka plastyczność',
      color: 'text-stone-300',
    },
    boulder_cluster: {
      name: 'Skupisko Głazów Narzutowych',
      hardness: 'BARDZO WYSOKA (Ryzyko)',
      color: 'text-rose-400',
    },
    groundwater_fault: {
      name: 'Uskok Wodonośny',
      hardness: 'Wysokie parcie wody',
      color: 'text-cyan-400',
    },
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

        {/* Drill Toggle & Status Badge */}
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
            {tbm.status === 'drilling'
              ? 'Wiercenie Aktywne'
              : tbm.status === 'maintenance'
              ? 'Serwis Hiperbaryczny'
              : 'Wstrzymana'}
          </div>
        </div>
      </div>

      {/* Primary Parameters: RPM, Thrust, Bentonite Slurry */}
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
            <span>4.0 (Maksimum)</span>
          </div>
          <p className="text-[11px] text-neutral-400 mt-2">
            Wyższe obroty zwiększają prędkość drążenia, lecz potęgują drgania pod kamienicami.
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
            Siła docisku do przodka. Przy twardych głazach zbyt duży nacisk grozi pęknięciem ostrza.
          </p>
        </div>

        {/* 3. Bentonite Slurry Pressure */}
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
                  isPressureWarning
                    ? 'text-rose-400'
                    : isPressureBalanced
                    ? 'text-emerald-400'
                    : 'text-amber-400'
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
            Równoważy parcie górotworu i wód gruntowych pod kamienicami na ul. 1 Maja i Zielonej.
          </p>
        </div>
      </div>

      {/* Advanced Machine Controls Section (Foam conditioning, Grouting Injection, Torque Gear) */}
      <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-neutral-850 pb-2">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-tech font-bold uppercase text-neutral-200">
              Zaawansowane Systemy Kondycjonowania & Napędu Głowicy
            </span>
          </div>
          <span className="text-[10px] font-mono text-neutral-400">
            Optymalizacja drążenia w trudnych łódzkich gruntach
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* A. Foam & Polymer Conditioning */}
          <div className="bg-neutral-900/80 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 text-xs text-neutral-300 font-semibold">
                <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                Piana Polimerowa
              </span>
              <button
                type="button"
                onClick={toggleFoamInjection}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer transition-colors ${
                  tbm.foamInjectionActive
                    ? 'bg-cyan-500 text-neutral-950'
                    : 'bg-neutral-800 text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {tbm.foamInjectionActive ? 'Wtrysk Włączony' : 'Wyłączony'}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs font-mono mb-1">
              <span className="text-[10px] text-neutral-400">Dozowanie:</span>
              <span className="text-cyan-300 font-bold">{tbm.foamRateLitersMin} L/min</span>
            </div>

            <input
              type="range"
              min="0"
              max="120"
              step="5"
              value={tbm.foamRateLitersMin}
              disabled={!tbm.foamInjectionActive || tbm.status === 'maintenance'}
              onChange={handleFoamRateChange}
              className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
            />

            <p className="text-[10px] text-neutral-400 mt-2">
              Zmniejsza tarcie urobku i zużycie dysków o 40%, zapobiega zaklejaniu tarczy w iłach poznańskich.
            </p>
          </div>

          {/* B. Tail Void Grout Injection Pressure */}
          <div className="bg-neutral-900/80 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 text-xs text-neutral-300 font-semibold">
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                Iniekcja Zaobudowy (Grouting)
              </span>
              <span className="text-xs font-mono font-bold text-amber-400">
                {tbm.groutPressureBar.toFixed(1)} bar
              </span>
            </div>

            <input
              type="range"
              min="1.5"
              max="5.0"
              step="0.1"
              value={tbm.groutPressureBar}
              disabled={tbm.status === 'maintenance'}
              onChange={handleGroutPressureChange}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-neutral-800 rounded-lg"
            />

            <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1">
              <span>1.5 bar (Min)</span>
              <span>2.8 bar (Optymalne)</span>
              <span>5.0 bar (Wysokie)</span>
            </div>
            <p className="text-[10px] text-neutral-400 mt-2">
              Wypełnianie zaprawą cementowo-bentonitową pustki pierścieniowej za tubingami. Chroni kamienice przed mikrotąpnięciem.
            </p>
          </div>

          {/* C. Torque Mode & Hyperbaric Controls */}
          <div className="bg-neutral-900/80 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-neutral-300 font-semibold">Przekładnia Momentu</span>
              <button
                type="button"
                onClick={toggleTorqueMode}
                className={`px-2.5 py-1 rounded text-xs font-mono font-bold cursor-pointer transition-colors ${
                  tbm.torqueMode === 'high_torque'
                    ? 'bg-amber-500 text-neutral-950 shadow'
                    : 'bg-neutral-800 text-neutral-300 hover:text-neutral-100'
                }`}
              >
                {tbm.torqueMode === 'high_torque' ? 'Wysoki Moment (Głazy)' : 'Rejsowy (Cruise)'}
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-neutral-800 mt-1">
              <span className="text-xs text-neutral-400">Śluza Hiperbaryczna</span>
              <button
                type="button"
                onClick={toggleHyperbaric}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer transition-colors ${
                  tbm.hyperbaricMode
                    ? 'bg-rose-500 text-neutral-100'
                    : 'bg-neutral-800 text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {tbm.hyperbaricMode ? 'Śluza Pod Ciśnieniem' : 'Śluza Otwarta'}
              </button>
            </div>

            <p className="text-[10px] text-neutral-400 mt-2">
              Wysoki moment rozkrusza głazy narzutowe kosztem większego poboru energii i wolniejszego posuwu.
            </p>
          </div>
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

          <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden mb-2">
            <div
              className={`h-full transition-all duration-300 ${
                tbm.cutterWearPercent > 80
                  ? 'bg-rose-500'
                  : tbm.cutterWearPercent > 50
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${Math.min(100, tbm.cutterWearPercent)}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono">
            <span>Dystans głowicy:</span>
            <span className="font-bold text-neutral-200">{tbm.currentDistanceMeters} m</span>
          </div>
        </div>

        {/* Geological Stratum Indicator */}
        <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="flex items-center gap-1.5 font-semibold text-neutral-300">
              <Layers className="w-3.5 h-3.5 text-neutral-400" />
              Warstwa Gruntu Przodka
            </span>
            <span className="text-[10px] font-mono text-neutral-500">Radar 3D</span>
          </div>

          <div className="my-1">
            <div className={`font-tech font-bold text-sm ${stratumInfo.color}`}>
              {stratumInfo.name}
            </div>
            <div className="text-[11px] text-neutral-400 font-mono">
              Opór urabiania: {stratumInfo.hardness}
            </div>
          </div>

          <div className="text-[10px] text-neutral-500 font-mono">
            {tbm.currentStratum === 'boulder_cluster' && (
              <span className="text-rose-400 font-bold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Uwaga na twardy granit skandynawski!
              </span>
            )}
            {tbm.currentStratum === 'groundwater_fault' && (
              <span className="text-cyan-400 font-bold flex items-center gap-1">
                <Droplets className="w-3 h-3" />
                Podwyższone ciśnienie wód naporowych!
              </span>
            )}
            {tbm.currentStratum !== 'boulder_cluster' && tbm.currentStratum !== 'groundwater_fault' && (
              <span>Warunki geologiczne stabilne.</span>
            )}
          </div>
        </div>

        {/* Maintenance / Service Button */}
        <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="flex items-center gap-1.5 font-semibold text-neutral-300">
              <Wrench className="w-3.5 h-3.5 text-neutral-400" />
              Serwis Dysków & Wymiana
            </span>
            <span className="text-xs font-mono font-bold text-amber-400">
              850k PLN
            </span>
          </div>

          <p className="text-[11px] text-neutral-400 mb-2">
            Wymiana stępionych dysków tnących w komorze hiperbarycznej (zajmuje 1 dzień roboczy).
          </p>

          <button
            type="button"
            disabled={tbm.status === 'maintenance' || budgetPLN < 850_000}
            onClick={handleServiceClick}
            className={`w-full py-2 px-3 rounded-lg text-xs font-tech font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              tbm.status === 'maintenance'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : budgetPLN < 850_000
                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 hover:border-amber-500'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            {tbm.status === 'maintenance' ? 'Prace Serwisowe w Toku...' : 'Wyślij Ekipę Górniczą'}
          </button>
        </div>
      </div>
    </div>
  );
};
