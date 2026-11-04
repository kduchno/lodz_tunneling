/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { GameOverReason, GameState } from '../game/types';
import {
  Trophy,
  XCircle,
  Play,
  RotateCcw,
  Building,
  Coins,
  Gauge,
  HeartHandshake,
  TrainFront,
  Sparkles,
  ClipboardList,
  X,
} from 'lucide-react';
import { sound } from '../game/audio';

interface GameStatusModalProps {
  state: GameState;
  onResume: () => void;
  onRestart: () => void;
  onReturnToTitle: () => void;
  onEnterPlanningMode?: () => void;
  onPrestigeReset?: () => void;
}

export const GameStatusModal: React.FC<GameStatusModalProps> = ({
  state,
  onResume,
  onRestart,
  onReturnToTitle,
  onEnterPlanningMode,
  onPrestigeReset,
}) => {
  const isGameOver = state.status === 'gameover';
  const isPaused = state.status === 'paused' && !state.isPlanningMode;
  const isVictory = isGameOver && state.gameOverReason === 'victory';

  useEffect(() => {
    if (isVictory) {
      sound.playFanfare();
    } else if (isGameOver) {
      sound.playAlert();
    }
  }, [isGameOver, isVictory]);

  if (!isGameOver && !isPaused) return null;

  const totalMeters = Math.round(
    state.tbmKatarzyna.currentDistanceMeters + state.tbmFaustyna.currentDistanceMeters
  );
  const totalRings = state.tbmKatarzyna.ringsInstalled + state.tbmFaustyna.ringsInstalled;

  // Grade calculation for victory
  let grade = 'B';
  if (state.publicTrustPercent >= 80 && state.structuralIntegrityPercent >= 85) {
    grade = 'A+';
  } else if (state.publicTrustPercent >= 65 && state.structuralIntegrityPercent >= 70) {
    grade = 'A';
  } else if (state.publicTrustPercent >= 50) {
    grade = 'B';
  } else {
    grade = 'C';
  }

  const getDefeatDescription = (reason?: GameOverReason) => {
    switch (reason) {
      case 'bankruptcy':
        return 'Wyczerpano fundusze inwestycyjne! Budżet wszedł na minus, a brak środków na wypłaty dla górników i zakup tubingów zablokował place budowy. Nie udało się ukończyć projektu w ramach budżetu.';
      case 'building_collapse':
        return 'Katastrofa budowlana! Zbyt małe ciśnienie w komorze bentonitowej doprowadziło do tąpnięcia gruntu i spękań zabytkowych kamienic przy ul. 1 Maja i Zielonej. Nadzór budowlany wydał bezwzględny zakaz drążenia.';
      case 'public_revolt':
        return 'Bunt mieszkańców i przedsiębiorców Łodzi! Blokady ulic Piotrkowska i Zachodnia oraz lawina pozwów sądowych wymusiły zerwanie kontraktu przez Urząd Miasta.';
      case 'deadline_missed':
        return 'Przekroczono nieprzekraczalny unijny termin rozliczenia inwestycji (180 dni)! Komisja Europejska cofnęła dofinansowanie 91 mln PLN.';
      default:
        return 'Misja drążenia tunelu zakończyła się niepowodzeniem.';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fadeIn">
      <div className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-neutral-100">
        {/* Background Accent glow */}
        <div
          className={`absolute -top-24 -left-24 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-20 ${
            isVictory
              ? 'bg-amber-400'
              : isPaused
              ? 'bg-cyan-500'
              : 'bg-rose-500'
          }`}
        />

        {/* 1. PAUSE MODAL */}
        {isPaused && (
          <div className="text-center relative">
            {/* Quick close into planning mode */}
            {onEnterPlanningMode && (
              <button
                type="button"
                onClick={onEnterPlanningMode}
                className="absolute top-0 right-0 p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
                title="Zamknij okno i przejdź do trybu planowania"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto mb-3">
              <Play className="w-6 h-6 fill-current" />
            </div>
            <h2 className="text-2xl font-black font-tech tracking-wide text-neutral-100 mb-1">
              GRA WSTRZYMANA
            </h2>
            <p className="text-xs text-neutral-400 font-mono mb-6">
              Prace drążeniowe i ruch miejski zostały tymczasowo zatrzymane.
            </p>

            <div className="flex flex-col gap-2.5 max-w-xs mx-auto">
              <button
                type="button"
                onClick={onResume}
                className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold font-tech rounded-lg text-sm transition-all cursor-pointer shadow-lg"
              >
                Wznów Prace (Spacja)
              </button>

              {onEnterPlanningMode && (
                <button
                  type="button"
                  onClick={onEnterPlanningMode}
                  className="w-full py-2.5 px-4 bg-cyan-600/30 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/50 font-tech font-bold text-xs rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ClipboardList className="w-4 h-4 text-cyan-400" />
                  Tryb Planowania Inżynieryjnego (Zamknij)
                </button>
              )}

              <button
                type="button"
                onClick={onRestart}
                className="w-full py-2.5 px-4 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-mono text-xs rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Zacznij Od Nowa
              </button>
              <button
                type="button"
                onClick={onReturnToTitle}
                className="w-full py-2 px-4 text-neutral-400 hover:text-neutral-200 font-mono text-xs cursor-pointer"
              >
                Powrót do Menu Głównego
              </button>
            </div>
          </div>
        )}

        {/* 2. VICTORY MODAL (Cały tunel wykopany + budżet na plusie) */}
        {isGameOver && isVictory && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-amber-400 flex items-center justify-center mx-auto mb-3 shadow-xl shadow-amber-500/30 animate-bounce">
              <Trophy className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              ŁÓDŹ POŁĄCZONA POD ZIEMIĄ!
            </div>

            <h2 className="text-3xl font-black font-tech text-neutral-100 mb-1">
              WIELKI SUKCES GÓRNICZY!
            </h2>
            <p className="text-xs text-neutral-300 leading-relaxed max-w-md mx-auto mb-4">
              Cały tunel został pomyślnie wykopany, a budżet inwestycyjny pozostał dodatni! Tarcze <strong>Katarzyna</strong> i <strong>Faustyna</strong> połączyły stacje Łódź Fabryczna, Śródmieście, Polesie i Kaliska.
            </p>

            {/* Golden Cutterhead Shard Reward Box */}
            <div className="bg-gradient-to-r from-amber-950/80 via-neutral-950 to-amber-950/80 border-2 border-amber-500/60 rounded-xl p-4 mb-5 text-center shadow-lg shadow-amber-500/20 relative overflow-hidden">
              <div className="flex items-center justify-center gap-2 text-amber-400 font-tech font-black text-sm uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                <span>NAGRODA PRESTIŻU: ZŁOTY KAWAŁEK TARCZY!</span>
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              </div>
              <p className="text-xs text-amber-200/90 font-mono mb-2">
                Zdobywasz <strong>+1 Złoty Kawałek Tarczy TBM</strong>! Łącznie posiadasz:{' '}
                <span className="text-amber-400 font-bold text-sm underline">
                  {(state.goldenShieldShards || 0) + 1} szt.
                </span>
              </p>
              <div className="text-[11px] text-neutral-400 font-mono">
                Każdy złoty kawałek tarczy daje stały bonus +5% do budżetu startowego przy każdym kolejnym resecie gry.
              </div>
            </div>

            {/* Performance Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 text-left font-mono">
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                <div className="text-[10px] text-neutral-500">Ocena Projektu</div>
                <div className="text-xl font-black text-amber-400 font-tech">{grade}</div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                <div className="text-[10px] text-neutral-500">Czas Realizacji</div>
                <div className="text-sm font-bold text-neutral-200">
                  {Math.floor(state.day)} dni
                </div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                <div className="text-[10px] text-neutral-500">Zaufanie Miasta</div>
                <div className="text-sm font-bold text-emerald-400">
                  {state.publicTrustPercent}%
                </div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                <div className="text-[10px] text-neutral-500">Pozostały Budżet</div>
                <div className="text-sm font-bold text-emerald-400">
                  +{(state.budgetPLN / 1_000_000).toFixed(1)}M PLN
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                data-start="true"
                onClick={onPrestigeReset || onRestart}
                className="w-full py-3.5 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-neutral-950 font-black font-tech text-base rounded-xl transition-all cursor-pointer shadow-xl shadow-amber-500/30 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5 fill-current" />
                <span>ODBIERZ ZŁOTY KAWAŁEK TARCZY I ZACZNIJ OD NOWA (RESET PRESTIŻU)</span>
              </button>

              <button
                type="button"
                onClick={onReturnToTitle}
                className="w-full py-2 px-4 text-neutral-400 hover:text-neutral-200 font-mono text-xs cursor-pointer"
              >
                Powrót do Menu Głównego
              </button>
            </div>
          </div>
        )}

        {/* 3. GAME OVER / DEFEAT MODAL (Porażka / Bankructwo - brak złotego kawałka tarczy) */}
        {isGameOver && !isVictory && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/50 text-rose-400 flex items-center justify-center mx-auto mb-3 shadow-xl shadow-rose-500/20">
              <XCircle className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono font-bold uppercase mb-2">
              WSTRZYMANIE KONTRAKTU
            </div>

            <h2 className="text-2xl font-black font-tech text-rose-200 mb-2">
              PROJEKT PRZERWANY
            </h2>
            <p className="text-xs text-neutral-300 leading-relaxed max-w-md mx-auto mb-4">
              {getDefeatDescription(state.gameOverReason)}
            </p>

            <div className="bg-rose-950/30 border border-rose-500/30 rounded-lg p-3 mb-5 text-xs font-mono text-rose-300">
              ⚠️ <strong>Nie udało się ukończyć tunelu w ramach budżetu.</strong> Nie otrzymujesz złotego kawałka tarczy. Możesz zacząć grę od nowa.
            </div>

            {/* Progress reached before collapse */}
            <div className="grid grid-cols-3 gap-2 mb-6 text-left font-mono text-xs">
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                <div className="text-[10px] text-neutral-500">Wydrążono:</div>
                <div className="font-bold text-neutral-200">{totalMeters} m</div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                <div className="text-[10px] text-neutral-500">Tubingi:</div>
                <div className="font-bold text-neutral-200">{totalRings} szt.</div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-lg border border-neutral-800">
                <div className="text-[10px] text-neutral-500">Dni na Budowie:</div>
                <div className="font-bold text-amber-400">{Math.floor(state.day)} d</div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                data-start="true"
                onClick={onRestart}
                className="w-full py-3.5 px-6 bg-rose-600 hover:bg-rose-500 text-neutral-100 font-bold font-tech text-base rounded-xl transition-all cursor-pointer shadow-xl shadow-rose-600/30 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                ZACZNIJ GRĘ OD NOWA
              </button>
              <button
                type="button"
                onClick={onReturnToTitle}
                className="w-full py-2 px-4 text-neutral-400 hover:text-neutral-200 font-mono text-xs cursor-pointer"
              >
                Powrót do Menu Głównego
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

