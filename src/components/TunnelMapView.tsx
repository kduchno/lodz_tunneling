/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GameState, TBMState } from '../game/types';
import { Layers, MapPin, Eye, Compass, AlertOctagon, Sparkles, Building2, Info } from 'lucide-react';
import { sound } from '../game/audio';

interface TunnelMapViewProps {
  state: GameState;
  selectedTBM: 'katarzyna' | 'faustyna';
  onSelectTBM: (tbmId: 'katarzyna' | 'faustyna') => void;
  onSelectStreet: (streetId: string) => void;
  onSelectBuilding: (buildingId: string) => void;
}

export const TunnelMapView: React.FC<TunnelMapViewProps> = ({
  state,
  selectedTBM,
  onSelectTBM,
  onSelectStreet,
  onSelectBuilding,
}) => {
  const [viewMode, setViewMode] = useState<'cross_section' | 'urban_plan'>('cross_section');

  const { tbmKatarzyna, tbmFaustyna } = state;

  const katarzynaProgressPct = (tbmKatarzyna.currentDistanceMeters / tbmKatarzyna.targetDistanceMeters) * 100;
  const faustynaProgressPct = (tbmFaustyna.currentDistanceMeters / tbmFaustyna.targetDistanceMeters) * 100;

  const stationCoords = {
    koziny: { x: 160, name: 'Komora Koziny' },
    polesie: { x: 380, name: 'Łódź Polesie' },
    srodmiescie: { x: 680, name: 'Łódź Śródmieście' },
    fabryczna: { x: 920, name: 'Łódź Fabryczna' },
    kaliska: { x: 60, name: 'Łódź Kaliska' },
  };

  const katarzynaX = 160 + (katarzynaProgressPct / 100) * 760;
  const faustynaX = 60 + (faustynaProgressPct / 100) * 220;

  const handleBuildingClick = (buildingId: string) => {
    sound.playClick();
    onSelectBuilding(buildingId);
  };

  return (
    <div className="relative w-full bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl flex flex-col">
      {/* Top Map View Controls & Mode Toggle */}
      <div className="flex items-center justify-between px-4 py-2 bg-neutral-900/90 border-b border-neutral-800 text-xs">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-400" />
          <span className="font-tech font-bold tracking-wider text-neutral-200 uppercase">
            {viewMode === 'cross_section' ? 'Przekrój Geologiczny & Zabytki Łodzi' : 'Plan Przebiegu Tunelu & Ulice Łodzi'}
          </span>
          <span className="text-neutral-500 hidden md:inline">|</span>
          <span className="text-[11px] text-amber-400/90 hidden md:inline font-mono">
            💡 Kliknij na dowolny budynek, aby poznać jego historię, rok budowy i zabezpieczyć fundamenty!
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setViewMode('cross_section');
            }}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
              viewMode === 'cross_section'
                ? 'bg-amber-500 text-neutral-950 font-bold'
                : 'bg-neutral-800 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Przekrój Pionowy
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setViewMode('urban_plan');
            }}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
              viewMode === 'urban_plan'
                ? 'bg-amber-500 text-neutral-950 font-bold'
                : 'bg-neutral-800 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Ruch & Ulice
          </button>
        </div>
      </div>

      {/* Main Schematic Canvas SVG Container */}
      <div className="relative w-full overflow-x-auto min-h-[380px] sm:min-h-[420px] bg-[#0c0d10]">
        <svg
          viewBox="0 0 1000 420"
          className="w-full h-full min-w-[760px] select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="brickPattern" width="16" height="8" patternUnits="userSpaceOnUse">
              <rect width="16" height="8" fill="#78350f" />
              <line x1="0" y1="4" x2="16" y2="4" stroke="#451a03" strokeWidth="0.8" />
              <line x1="0" y1="0" x2="16" y2="0" stroke="#451a03" strokeWidth="0.8" />
              <line x1="8" y1="0" x2="8" y2="4" stroke="#451a03" strokeWidth="0.8" />
              <line x1="16" y1="4" x2="16" y2="8" stroke="#451a03" strokeWidth="0.8" />
            </pattern>

            <pattern id="sandPattern" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="#292524" />
              <circle cx="5" cy="5" r="1" fill="#78716c" opacity="0.4" />
              <circle cx="15" cy="12" r="1.2" fill="#a8a29e" opacity="0.3" />
              <circle cx="8" cy="16" r="0.8" fill="#78716c" opacity="0.5" />
            </pattern>

            <pattern id="clayPattern" width="24" height="24" patternUnits="userSpaceOnUse">
              <rect width="24" height="24" fill="#1c1917" />
              <line x1="0" y1="0" x2="24" y2="24" stroke="#44403c" strokeWidth="1" opacity="0.3" />
              <line x1="0" y1="12" x2="12" y2="24" stroke="#44403c" strokeWidth="1" opacity="0.3" />
              <line x1="12" y1="0" x2="24" y2="12" stroke="#44403c" strokeWidth="1" opacity="0.3" />
            </pattern>

            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#090a0f" />
              <stop offset="100%" stopColor="#1e1e24" />
            </linearGradient>
          </defs>

          {/* 1. SKY & SURFACE CITY SKYLINE (Y: 0 to 110) */}
          <rect x="0" y="0" width="1000" height="110" fill="url(#skyGrad)" />

          {/* Historic Łódź Architecture - Interactive Clickable Buildings */}
          <g id="surface_buildings">
            {/* 1. Żubardź & Koziny Worker Tenements (x: 120-190) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('zubardz_houses')}
            >
              <rect x="125" y="45" width="65" height="65" fill="url(#brickPattern)" stroke="#f59e0b" strokeWidth="1" opacity="0.9" />
              <rect x="135" y="55" width="8" height="12" fill="#fef08a" opacity="0.8" />
              <rect x="150" y="55" width="8" height="12" fill="#171717" />
              <rect x="165" y="55" width="8" height="12" fill="#fef08a" opacity="0.6" />
              <rect x="135" y="75" width="8" height="12" fill="#171717" />
              <rect x="150" y="75" width="8" height="12" fill="#fef08a" opacity="0.7" />
              <rect x="165" y="75" width="8" height="12" fill="#fef08a" opacity="0.9" />
              {/* Tooltip Pill */}
              <rect x="120" y="28" width="75" height="14" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="0.8" />
              <text x="124" y="38" fill="#fbbf24" fontSize="6.5" fontWeight="bold">ŻUBARDŹ (1905 r.)</text>
            </g>

            {/* 2. Manufaktura - Fabryka Poznańskiego (x: 335-415) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('manufaktura_ogrodowa')}
            >
              <rect x="335" y="30" width="80" height="80" fill="#881337" stroke="#fbbf24" strokeWidth="1" />
              <polygon points="335,30 375,10 415,30" fill="#4c0519" />
              <rect x="365" y="20" width="20" height="15" fill="#f59e0b" opacity="0.7" />
              <text x="345" y="95" fill="#fbcfe8" fontSize="8" fontFamily="sans-serif" fontWeight="bold">MANUFAKTURA</text>
              {/* Badge */}
              <rect x="338" y="10" width="74" height="13" rx="2" fill="#09090b" stroke="#fbbf24" strokeWidth="0.8" />
              <text x="342" y="19" fill="#fbbf24" fontSize="6" fontWeight="bold">POZNAŃSKI (1877 r.)</text>
            </g>

            {/* 3. Kamienica Mielczarskiego 14 (x: 480-545) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('mielczarskiego_14')}
            >
              <rect x="480" y="48" width="55" height="62" fill="url(#brickPattern)" stroke="#e2e8f0" strokeWidth="1" />
              <rect x="490" y="58" width="8" height="10" fill="#fef08a" opacity="0.8" />
              <rect x="505" y="58" width="8" height="10" fill="#fef08a" opacity="0.8" />
              <rect x="520" y="58" width="8" height="10" fill="#171717" />
              <rect x="490" y="74" width="8" height="10" fill="#171717" />
              <rect x="505" y="74" width="8" height="10" fill="#fef08a" opacity="0.8" />
              <rect x="520" y="74" width="8" height="10" fill="#fef08a" opacity="0.7" />
              {/* Badge */}
              <rect x="475" y="32" width="65" height="13" rx="2" fill="#09090b" stroke="#94a3b8" strokeWidth="0.8" />
              <text x="478" y="41" fill="#e2e8f0" fontSize="5.5" fontWeight="bold">MIELCZARSKIEGO (1902)</text>
            </g>

            {/* 4. Kamienica 1 Maja 16 (x: 560-625) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('1maja_16')}
            >
              <rect x="560" y="40" width="60" height="70" fill="url(#brickPattern)" stroke="#f43f5e" strokeWidth="1.2" />
              <rect x="570" y="50" width="8" height="12" fill="#fef08a" opacity="0.8" />
              <rect x="585" y="50" width="8" height="12" fill="#171717" />
              <rect x="600" y="50" width="8" height="12" fill="#fef08a" opacity="0.8" />
              <rect x="570" y="70" width="8" height="12" fill="#fef08a" opacity="0.7" />
              <rect x="585" y="70" width="8" height="12" fill="#fef08a" opacity="0.9" />
              <rect x="600" y="70" width="8" height="12" fill="#171717" />
              {/* Badge */}
              <rect x="555" y="24" width="70" height="13" rx="2" fill="#09090b" stroke="#f43f5e" strokeWidth="0.8" />
              <text x="560" y="33" fill="#fda4af" fontSize="5.5" fontWeight="bold">UL. 1 MAJA 16 (1908)</text>
            </g>

            {/* 5. Historic Tenement at Zielona 6 / Zachodnia (x: 640-730) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('zielona_6')}
            >
              <rect x="640" y="35" width="85" height="75" fill="url(#brickPattern)" stroke="#f59e0b" strokeWidth="1.5" />
              <polygon points="635,35 682,15 730,35" fill="#451a03" />
              <rect x="652" y="45" width="10" height="14" fill="#fef08a" opacity="0.8" />
              <rect x="670" y="45" width="10" height="14" fill="#fef08a" opacity="0.8" />
              <rect x="688" y="45" width="10" height="14" fill="#fef08a" opacity="0.7" />
              <rect x="706" y="45" width="10" height="14" fill="#171717" />
              <rect x="652" y="68" width="10" height="14" fill="#171717" />
              <rect x="670" y="68" width="10" height="14" fill="#fef08a" opacity="0.9" />
              <rect x="688" y="68" width="10" height="14" fill="#fef08a" opacity="0.7" />
              <rect x="706" y="68" width="10" height="14" fill="#fef08a" opacity="0.8" />

              {/* Sensor dot */}
              <circle
                cx="685"
                cy="88"
                r="4"
                fill={state.structuralIntegrityPercent > 70 ? '#10b981' : '#ef4444'}
                className="animate-ping"
              />
              <circle
                cx="685"
                cy="88"
                r="3"
                fill={state.structuralIntegrityPercent > 70 ? '#10b981' : '#ef4444'}
              />
              {/* Badge */}
              <rect x="642" y="2" width="80" height="13" rx="2" fill="#09090b" stroke="#f59e0b" strokeWidth="1" />
              <text x="648" y="11" fill="#fef08a" fontSize="6.5" fontWeight="bold">UL. ZIELONA 6 (1894)</text>
            </g>

            {/* 6. Piotrkowska 86 (x: 730-798) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('piotrkowska_86')}
            >
              <rect x="730" y="32" width="68" height="78" fill="url(#brickPattern)" stroke="#eab308" strokeWidth="1.2" />
              <polygon points="726,32 764,12 800,32" fill="#713f12" />
              <rect x="740" y="42" width="9" height="13" fill="#fef08a" opacity="0.9" />
              <rect x="755" y="42" width="9" height="13" fill="#fef08a" opacity="0.8" />
              <rect x="770" y="42" width="9" height="13" fill="#171717" />
              <rect x="740" y="65" width="9" height="13" fill="#171717" />
              <rect x="755" y="65" width="9" height="13" fill="#fef08a" opacity="0.8" />
              <rect x="770" y="65" width="9" height="13" fill="#fef08a" opacity="0.9" />
              {/* Badge */}
              <rect x="726" y="1" width="76" height="13" rx="2" fill="#09090b" stroke="#eab308" strokeWidth="0.8" />
              <text x="730" y="10" fill="#fef08a" fontSize="6" fontWeight="bold">PIOTRKOWSKA 86 (1889)</text>
            </g>

            {/* 7. Cerkiew św. Aleksandra Newskiego (x: 806-868) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('cerkiew_aleksandra')}
            >
              <rect x="806" y="45" width="62" height="65" fill="#451a03" stroke="#facc15" strokeWidth="1.2" />
              {/* Golden Byzantine Dome */}
              <path d="M 820 45 C 820 22, 854 22, 854 45 Z" fill="#eab308" stroke="#fde047" strokeWidth="1" />
              <line x1="837" y1="18" x2="837" y2="26" stroke="#fde047" strokeWidth="1.5" />
              <line x1="833" y1="21" x2="841" y2="21" stroke="#fde047" strokeWidth="1.5" />
              <rect x="830" y="60" width="14" height="20" rx="7" fill="#fef08a" opacity="0.7" />
              {/* Badge */}
              <rect x="804" y="6" width="68" height="13" rx="2" fill="#09090b" stroke="#facc15" strokeWidth="0.8" />
              <text x="808" y="15" fill="#fef08a" fontSize="5.5" fontWeight="bold">CERKIEW (1884 r.)</text>
            </g>

            {/* 8. Łódź Fabryczna Station (x: 875-995) */}
            <g
              className="cursor-pointer group"
              onClick={() => handleBuildingClick('fabryczna_terminal')}
            >
              <polygon points="875,110 895,45 985,45 995,110" fill="#0284c7" opacity="0.4" stroke="#38bdf8" strokeWidth="1.5" />
              <line x1="895" y1="45" x2="915" y2="110" stroke="#38bdf8" strokeWidth="1" opacity="0.6" />
              <line x1="935" y1="45" x2="945" y2="110" stroke="#38bdf8" strokeWidth="1" opacity="0.6" />
              <line x1="960" y1="45" x2="970" y2="110" stroke="#38bdf8" strokeWidth="1" opacity="0.6" />
              <text x="895" y="75" fill="#e0f2fe" fontSize="9" fontWeight="bold" fontFamily="sans-serif">DWORZEC FABRYCZNA</text>
              {/* Badge */}
              <rect x="885" y="28" width="90" height="13" rx="2" fill="#09090b" stroke="#38bdf8" strokeWidth="0.8" />
              <text x="890" y="37" fill="#bae6fd" fontSize="6" fontWeight="bold">NOWA FABRYCZNA (2016)</text>
            </g>
          </g>

          {/* Street Level Line (Y: 110) */}
          <line x1="0" y1="110" x2="1000" y2="110" stroke="#737373" strokeWidth="3" />

          {/* Surface Traffic & Detours */}
          <g id="surface_traffic">
            <rect x="0" y="110" width="1000" height="16" fill="#171717" />
            <line x1="0" y1="118" x2="1000" y2="118" stroke="#e5e5e5" strokeWidth="1" strokeDasharray="8 6" />

            {/* Yellow MPK Tram */}
            <g transform="translate(480, 96)">
              <rect x="0" y="0" width="48" height="14" rx="2" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
              <rect x="4" y="2" width="7" height="6" fill="#0284c7" />
              <rect x="14" y="2" width="7" height="6" fill="#0284c7" />
              <rect x="24" y="2" width="7" height="6" fill="#0284c7" />
              <rect x="34" y="2" width="7" height="6" fill="#0284c7" />
              <circle cx="10" cy="14" r="2.5" fill="#404040" />
              <circle cx="38" cy="14" r="2.5" fill="#404040" />
              <text x="18" y="10" fill="#000" fontSize="5" fontWeight="bold">MPK 12</text>
            </g>

            {/* Concrete Tubbing Flatbed Truck */}
            <g transform="translate(240, 98)">
              <rect x="0" y="2" width="16" height="10" rx="1" fill="#ea580c" />
              <rect x="18" y="0" width="30" height="12" fill="#52525b" />
              <circle cx="28" cy="6" r="4.5" fill="none" stroke="#d4d4d8" strokeWidth="2" />
              <circle cx="38" cy="6" r="4.5" fill="none" stroke="#d4d4d8" strokeWidth="2" />
              <circle cx="6" cy="12" r="2" fill="#18181b" />
              <circle cx="24" cy="12" r="2" fill="#18181b" />
              <circle cx="42" cy="12" r="2" fill="#18181b" />
            </g>
          </g>

          {/* 2. GEOLOGICAL STRATA */}
          <rect x="0" y="126" width="1000" height="74" fill="url(#sandPattern)" />
          <text x="15" y="145" fill="#a8a29e" fontSize="9" fontFamily="monospace" opacity="0.7">
            [WARSTWA I] Piaski pylaste & gliny zwałowe (0-10m)
          </text>

          <rect x="0" y="200" width="1000" height="90" fill="#1f1d1d" opacity="0.9" />
          <ellipse cx="280" cy="245" rx="14" ry="10" fill="#71717a" stroke="#52525b" strokeWidth="1.5" />
          <ellipse cx="510" cy="265" rx="18" ry="12" fill="#71717a" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 2" />
          <ellipse cx="730" cy="235" rx="12" ry="9" fill="#71717a" stroke="#52525b" strokeWidth="1" />
          <text x="15" y="220" fill="#fbbf24" fontSize="9" fontFamily="monospace" opacity="0.7">
            [WARSTWA II] Piaski polodowcowe & głazy narzutowe (granit skandynawski)
          </text>

          <rect x="0" y="290" width="1000" height="130" fill="url(#clayPattern)" />
          <text x="15" y="315" fill="#78716c" fontSize="9" fontFamily="monospace" opacity="0.7">
            [WARSTWA III] Zwięzłe iły poznańskie i pliocenu (18-35m p.p.t.)
          </text>

          {/* 3. STATIONS & SHAFTS */}
          {/* Koziny */}
          <g transform={`translate(${stationCoords.koziny.x - 30}, 160)`}>
            <rect x="0" y="0" width="60" height="180" fill="#18181b" stroke="#71717a" strokeWidth="2" strokeDasharray="4 2" />
            <text x="5" y="20" fill="#e5e5e5" fontSize="8" fontWeight="bold">KOZINY</text>
            <text x="5" y="32" fill="#a1a1aa" fontSize="6">Komora Rozjazdowa</text>
          </g>

          {/* Polesie */}
          <g transform={`translate(${stationCoords.polesie.x - 35}, 160)`}>
            <rect
              x="0"
              y="0"
              width="70"
              height="150"
              fill={tbmKatarzyna.currentDistanceMeters >= 750 ? '#064e3b' : '#1e1b4b'}
              stroke={tbmKatarzyna.currentDistanceMeters >= 750 ? '#10b981' : '#6366f1'}
              strokeWidth="2"
            />
            <text x="8" y="20" fill="#e0e7ff" fontSize="9" fontWeight="bold">ŁÓDŹ POLESIE</text>
            <text x="8" y="32" fill="#a5b4fc" fontSize="6">Stacja Manufaktura</text>
            {tbmKatarzyna.currentDistanceMeters >= 750 && (
              <text x="8" y="70" fill="#34d399" fontSize="8" fontWeight="bold">✓ PRZEBICIE</text>
            )}
          </g>

          {/* Śródmieście */}
          <g transform={`translate(${stationCoords.srodmiescie.x - 40}, 170)`}>
            <rect
              x="0"
              y="0"
              width="80"
              height="160"
              fill={tbmKatarzyna.currentDistanceMeters >= 1750 ? '#064e3b' : '#312e81'}
              stroke={tbmKatarzyna.currentDistanceMeters >= 1750 ? '#10b981' : '#818cf8'}
              strokeWidth="2"
            />
            <text x="6" y="20" fill="#e0e7ff" fontSize="9" fontWeight="bold">ŁÓDŹ ŚRÓDMIEŚCIE</text>
            <text x="6" y="32" fill="#a5b4fc" fontSize="6">Przystanek Centralny</text>
            {tbmKatarzyna.currentDistanceMeters >= 1750 && (
              <text x="6" y="80" fill="#34d399" fontSize="8" fontWeight="bold">✓ PRZEBICIE</text>
            )}
          </g>

          {/* Fabryczna */}
          <g transform={`translate(${stationCoords.fabryczna.x - 45}, 170)`}>
            <rect
              x="0"
              y="0"
              width="90"
              height="170"
              fill={tbmKatarzyna.currentDistanceMeters >= 2750 ? '#064e3b' : '#0c4a6e'}
              stroke={tbmKatarzyna.currentDistanceMeters >= 2750 ? '#10b981' : '#38bdf8'}
              strokeWidth="2.5"
            />
            <text x="8" y="22" fill="#f0f9ff" fontSize="9" fontWeight="bold">ŁÓDŹ FABRYCZNA</text>
            <text x="8" y="34" fill="#bae6fd" fontSize="6">Główny Węzeł Podziemny</text>
          </g>

          {/* 4. TUNNEL TUBES */}
          <path
            d={`M 160 270 Q ${160 + (katarzynaX - 160) * 0.5} ${265} ${katarzynaX} ${272}`}
            fill="none"
            stroke="#d4d4d8"
            strokeWidth="26"
            strokeLinecap="butt"
          />
          <path
            d={`M 160 270 Q ${160 + (katarzynaX - 160) * 0.5} ${265} ${katarzynaX} ${272}`}
            fill="none"
            stroke="#171717"
            strokeWidth="20"
            strokeLinecap="butt"
          />
          <path
            d={`M 160 268 Q ${160 + (katarzynaX - 160) * 0.5} ${263} ${katarzynaX} ${270}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />

          {/* 5. TBM KATARZYNA */}
          <g
            id="tbm_katarzyna_group"
            transform={`translate(${katarzynaX}, 272)`}
            className="cursor-pointer"
            onClick={() => onSelectTBM('katarzyna')}
          >
            <circle
              cx="14"
              cy="0"
              r="22"
              fill={tbmKatarzyna.slurryPressureBar < 2.0 ? '#ef4444' : '#f59e0b'}
              opacity="0.25"
              className={tbmKatarzyna.status === 'drilling' ? 'animate-pulse' : ''}
            />
            <rect
              x="-24"
              y="-15"
              width="36"
              height="30"
              rx="3"
              fill={selectedTBM === 'katarzyna' ? '#ea580c' : '#d97706'}
              stroke="#fbbf24"
              strokeWidth={selectedTBM === 'katarzyna' ? '2.5' : '1.5'}
            />
            <g transform="translate(12, 0)">
              <circle cx="0" cy="0" r="15" fill="#171717" stroke="#f59e0b" strokeWidth="2" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#f59e0b" strokeWidth="2" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#f59e0b" strokeWidth="2" />
              <circle cx="0" cy="0" r="4" fill="#ef4444" />
            </g>
            <rect x="-38" y="-32" width="76" height="15" rx="3" fill="#09090b" stroke="#f59e0b" strokeWidth="1" />
            <text x="-34" y="-21" fill="#fef08a" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
              KATARZYNA Ø13m
            </text>
          </g>

          {/* 6. FAUSTYNA */}
          <path
            d={`M 60 360 L ${faustynaX} ${360 - (faustynaProgressPct / 100) * 40}`}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="16"
          />
          <path
            d={`M 60 360 L ${faustynaX} ${360 - (faustynaProgressPct / 100) * 40}`}
            fill="none"
            stroke="#09090b"
            strokeWidth="11"
          />
          <g
            id="tbm_faustyna_group"
            transform={`translate(${faustynaX}, ${360 - (faustynaProgressPct / 100) * 40})`}
            className="cursor-pointer"
            onClick={() => onSelectTBM('faustyna')}
          >
            <rect
              x="-18"
              y="-10"
              width="26"
              height="20"
              rx="2"
              fill={selectedTBM === 'faustyna' ? '#0284c7' : '#0369a1'}
              stroke="#38bdf8"
              strokeWidth={selectedTBM === 'faustyna' ? '2.5' : '1.5'}
            />
            <circle cx="8" cy="0" r="10" fill="#171717" stroke="#38bdf8" strokeWidth="1.5" />
            <rect x="-30" y="-24" width="60" height="13" rx="2" fill="#09090b" stroke="#38bdf8" strokeWidth="1" />
            <text x="-26" y="-14" fill="#bae6fd" fontSize="7" fontWeight="bold" fontFamily="sans-serif">
              FAUSTYNA Ø8.7m
            </text>
          </g>
        </svg>
      </div>

      {/* Quick TBM Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-3 bg-neutral-900 border-t border-neutral-800">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onSelectTBM('katarzyna');
          }}
          className={`flex items-center justify-between p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
            selectedTBM === 'katarzyna'
              ? 'bg-amber-500/10 border-amber-500 text-neutral-100 shadow-md'
              : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:border-neutral-700'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-tech font-bold text-amber-400 text-xs">
              K
            </div>
            <div>
              <div className="text-xs font-bold font-tech text-neutral-200">
                TBM Katarzyna (Duża Tarcza Ø 13,04 m)
              </div>
              <div className="text-[11px] text-neutral-400 font-mono">
                Postęp: <span className="text-amber-400 font-bold">{tbmKatarzyna.currentDistanceMeters}m</span> / {tbmKatarzyna.targetDistanceMeters}m ({Math.round(katarzynaProgressPct)}%)
              </div>
            </div>
          </div>
          <div className="text-right font-mono text-[11px]">
            <span
              className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                tbmKatarzyna.status === 'drilling'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}
            >
              {tbmKatarzyna.status === 'drilling' ? 'Wiercenie' : 'Postój / Serwis'}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onSelectTBM('faustyna');
          }}
          className={`flex items-center justify-between p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
            selectedTBM === 'faustyna'
              ? 'bg-cyan-500/10 border-cyan-500 text-neutral-100 shadow-md'
              : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:border-neutral-700'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center font-tech font-bold text-cyan-400 text-xs">
              F
            </div>
            <div>
              <div className="text-xs font-bold font-tech text-neutral-200">
                TBM Faustyna (Mała Tarcza Ø 8,76 m)
              </div>
              <div className="text-[11px] text-neutral-400 font-mono">
                Postęp: <span className="text-cyan-400 font-bold">{tbmFaustyna.currentDistanceMeters}m</span> / {tbmFaustyna.targetDistanceMeters}m ({Math.round(faustynaProgressPct)}%)
              </div>
            </div>
          </div>
          <div className="text-right font-mono text-[11px]">
            <span
              className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                tbmFaustyna.status === 'drilling'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}
            >
              {tbmFaustyna.status === 'drilling' ? 'Wiercenie' : 'Postój / Serwis'}
            </span>
          </div>
        </button>
      </div>

      {/* Interactive Historic Buildings Strip / Lore & Engineering Inspector */}
      <div className="bg-neutral-950/95 border-t border-neutral-800 p-3 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-tech font-bold uppercase tracking-wider text-neutral-200">
              Zabytkowe Kamienice & Obiekty na Trasie Drążenia ({state.buildings.length})
            </span>
          </div>
          <span className="text-[11px] font-mono text-amber-400/90 hidden sm:inline">
            🔍 Kliknij dowolną kartę, aby otworzyć historię obiektu, rok budowy i wzmocnić fundamenty
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {state.buildings.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleBuildingClick(b.id)}
              className="p-2.5 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-500/80 transition-all text-left flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-amber-500/10"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span className="text-amber-400 font-bold bg-amber-500/10 px-1 rounded border border-amber-500/20">
                    {b.yearBuilt} r.
                  </span>
                  <span
                    className={`font-bold tabular-nums ${
                      b.stabilityPercent > 80
                        ? 'text-emerald-400'
                        : b.stabilityPercent > 50
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {b.stabilityPercent}%
                  </span>
                </div>
                <div className="text-xs font-tech font-bold text-neutral-200 group-hover:text-amber-300 line-clamp-1 leading-snug">
                  {b.name}
                </div>
              </div>

              <div className="mt-2 pt-1.5 border-t border-neutral-800/80 flex items-center justify-between text-[9px] font-mono text-neutral-400">
                <span>{b.sensorsInstalled ? '✓ Sensor' : 'Brak'}</span>
                <span className="text-amber-400 group-hover:translate-x-0.5 transition-transform font-bold">
                  Karta →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
