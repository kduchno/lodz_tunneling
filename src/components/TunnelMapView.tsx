/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GameState, TBMState } from '../game/types';
import {
  Layers,
  MapPin,
  Eye,
  Compass,
  AlertOctagon,
  Sparkles,
  Building2,
  Info,
  Navigation,
  Siren,
  ShieldAlert,
  Cpu,
} from 'lucide-react';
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
  const [tbmFilter, setTbmFilter] = useState<'all' | 'katarzyna' | 'faustyna'>('all');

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

  const handleStreetClick = (streetId: string) => {
    sound.playClick();
    onSelectStreet(streetId);
  };

  return (
    <div className="relative w-full bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl flex flex-col">
      {/* Top Map View Controls & Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 text-xs gap-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-amber-400" />
          <span className="font-tech font-bold tracking-wider text-neutral-100 uppercase">
            {viewMode === 'cross_section'
              ? 'Przekrój Inżynieryjny 2D · Geologia & Zabytki Łodzi'
              : 'Wektorowy Plan Miasta GIS · Ulice, Objazdy & Obie Tarcze TBM'}
          </span>
          <span className="text-neutral-600 hidden md:inline">|</span>
          <span className="text-[11px] text-amber-400/90 hidden md:inline font-mono">
            💡 {viewMode === 'cross_section' ? 'Kliknij budynek lub tarczę TBM, aby sprawdzić stan' : 'Na planie GIS widoczne są obie tarcze: Katarzyna i Faustyna'}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* TBM Filter (All / Katarzyna / Faustyna) */}
          <div className="flex items-center bg-neutral-950 rounded-lg border border-neutral-800 p-0.5 text-[11px] font-mono">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setTbmFilter('all');
              }}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                tbmFilter === 'all' ? 'bg-neutral-800 text-amber-400 font-bold' : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Wszystkie (2)
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setTbmFilter('katarzyna');
                onSelectTBM('katarzyna');
              }}
              className={`px-2 py-1 rounded transition-colors cursor-pointer flex items-center gap-1 ${
                tbmFilter === 'katarzyna' ? 'bg-amber-500 text-neutral-950 font-bold' : 'text-amber-400/80 hover:text-amber-300'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Katarzyna
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setTbmFilter('faustyna');
                onSelectTBM('faustyna');
              }}
              className={`px-2 py-1 rounded transition-colors cursor-pointer flex items-center gap-1 ${
                tbmFilter === 'faustyna' ? 'bg-cyan-500 text-neutral-950 font-bold' : 'text-cyan-400/80 hover:text-cyan-300'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Faustyna
            </button>
          </div>

          {/* Mode Switcher */}
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setViewMode('cross_section');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              viewMode === 'cross_section'
                ? 'bg-amber-500 text-neutral-950 font-bold shadow-md'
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
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              viewMode === 'urban_plan'
                ? 'bg-amber-500 text-neutral-950 font-bold shadow-md'
                : 'bg-neutral-800 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Plan Miasta GIS
          </button>
        </div>
      </div>

      {/* Main Schematic Canvas SVG Container */}
      <div className="relative w-full overflow-x-auto min-h-[400px] sm:min-h-[440px] bg-[#090b10]">
        {viewMode === 'cross_section' ? (
          <svg
            viewBox="0 0 1000 440"
            className="w-full h-full min-w-[760px] select-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Gradients for Geological Layers */}
              <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0a0f1d" />
                <stop offset="60%" stopColor="#131b2e" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              <linearGradient id="layer1Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#292524" />
                <stop offset="100%" stopColor="#1c1917" />
              </linearGradient>

              <linearGradient id="layer2Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1c1917" />
                <stop offset="50%" stopColor="#292524" />
                <stop offset="100%" stopColor="#171513" />
              </linearGradient>

              <linearGradient id="layer3Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#111827" />
                <stop offset="100%" stopColor="#030712" />
              </linearGradient>

              <linearGradient id="waterTableGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.25" />
              </linearGradient>

              <linearGradient id="laserBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.3" />
              </linearGradient>

              <linearGradient id="cutterheadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#78350f" />
              </linearGradient>

              <linearGradient id="tbmBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#374151" />
                <stop offset="50%" stopColor="#1f2937" />
                <stop offset="100%" stopColor="#111827" />
              </linearGradient>

              <pattern id="lodzBrickPattern" width="12" height="6" patternUnits="userSpaceOnUse">
                <rect width="12" height="6" fill="#881337" />
                <line x1="0" y1="3" x2="12" y2="3" stroke="#4c0519" strokeWidth="0.8" />
                <line x1="0" y1="0" x2="12" y2="0" stroke="#4c0519" strokeWidth="0.8" />
                <line x1="6" y1="0" x2="6" y2="3" stroke="#4c0519" strokeWidth="0.8" />
                <line x1="12" y1="3" x2="12" y2="6" stroke="#4c0519" strokeWidth="0.8" />
              </pattern>

              <pattern id="lightBrickPattern" width="12" height="6" patternUnits="userSpaceOnUse">
                <rect width="12" height="6" fill="#78350f" />
                <line x1="0" y1="3" x2="12" y2="3" stroke="#451a03" strokeWidth="0.8" />
                <line x1="0" y1="0" x2="12" y2="0" stroke="#451a03" strokeWidth="0.8" />
                <line x1="6" y1="0" x2="6" y2="3" stroke="#451a03" strokeWidth="0.8" />
              </pattern>

              <pattern id="strataGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.04" />
              </pattern>
            </defs>

            {/* 1. SKY & CITY ATMOSPHERE (Y: 0 to 110) */}
            <rect x="0" y="0" width="1000" height="110" fill="url(#skyGrad)" />
            <rect x="0" y="0" width="1000" height="110" fill="url(#strataGrid)" />

            {/* Distant industrial skyline silhouettes (Łódź textile factory chimneys & spires) */}
            <g opacity="0.25">
              <rect x="30" y="55" width="22" height="55" fill="#475569" />
              <rect x="38" y="25" width="6" height="30" fill="#475569" />
              <rect x="220" y="45" width="45" height="65" fill="#475569" />
              <polygon points="220,45 242,20 265,45" fill="#475569" />
              <rect x="440" y="35" width="8" height="75" fill="#475569" />
              <rect x="620" y="40" width="30" height="70" fill="#475569" />
              <rect x="850" y="30" width="28" height="80" fill="#475569" />
            </g>

            {/* Historic Łódź Architecture - Interactive Clickable Buildings */}
            <g id="surface_buildings">
              {/* 1. Żubardź & Koziny Worker Tenements (x: 125-190) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('zubardz_houses')}
              >
                <rect x="125" y="42" width="68" height="68" rx="2" fill="url(#lightBrickPattern)" stroke="#f59e0b" strokeWidth="1.2" />
                <rect x="125" y="40" width="68" height="4" fill="#451a03" />
                {/* Windows */}
                <rect x="134" y="50" width="9" height="12" rx="1" fill="#fef08a" opacity="0.9" />
                <rect x="150" y="50" width="9" height="12" rx="1" fill="#0f172a" />
                <rect x="166" y="50" width="9" height="12" rx="1" fill="#fef08a" opacity="0.8" />
                <rect x="134" y="70" width="9" height="12" rx="1" fill="#0f172a" />
                <rect x="150" y="70" width="9" height="12" rx="1" fill="#fef08a" opacity="0.85" />
                <rect x="166" y="70" width="9" height="12" rx="1" fill="#fef08a" opacity="0.9" />
                <rect x="150" y="90" width="10" height="20" fill="#292524" />
                {/* Modern Tag */}
                <rect x="120" y="24" width="78" height="15" rx="3" fill="#09090b" stroke="#f59e0b" strokeWidth="1" />
                <text x="124" y="34.5" fill="#fbbf24" fontSize="7" fontWeight="bold" fontFamily="monospace">ŻUBARDŹ (1905)</text>
              </g>

              {/* 2. Manufaktura - Fabryka Poznańskiego (x: 335-415) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('manufaktura_ogrodowa')}
              >
                <rect x="330" y="28" width="88" height="82" rx="2" fill="url(#lodzBrickPattern)" stroke="#fbbf24" strokeWidth="1.5" />
                <polygon points="330,28 374,8 418,28" fill="#4c0519" />
                {/* Arched Factory Windows */}
                <rect x="340" y="38" width="10" height="16" rx="5" fill="#fef08a" opacity="0.8" />
                <rect x="358" y="38" width="10" height="16" rx="5" fill="#fef08a" opacity="0.8" />
                <rect x="376" y="38" width="10" height="16" rx="5" fill="#fef08a" opacity="0.8" />
                <rect x="394" y="38" width="10" height="16" rx="5" fill="#fef08a" opacity="0.8" />
                {/* Factory Clock */}
                <circle cx="374" cy="22" r="5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
                {/* Factory Chimney */}
                <rect x="412" y="12" width="6" height="30" fill="#78350f" stroke="#451a03" />
                {/* Modern Tag */}
                <rect x="334" y="6" width="80" height="15" rx="3" fill="#09090b" stroke="#fbbf24" strokeWidth="1" />
                <text x="338" y="16.5" fill="#fbbf24" fontSize="7" fontWeight="bold" fontFamily="monospace">MANUFAKTURA 1877</text>
              </g>

              {/* 3. Kamienica Mielczarskiego 14 (x: 480-545) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('mielczarskiego_14')}
              >
                <rect x="480" y="44" width="58" height="66" rx="1.5" fill="url(#lightBrickPattern)" stroke="#94a3b8" strokeWidth="1.2" />
                <rect x="478" y="42" width="62" height="3" fill="#334155" />
                <rect x="488" y="52" width="8" height="11" fill="#fef08a" opacity="0.85" />
                <rect x="504" y="52" width="8" height="11" fill="#fef08a" opacity="0.85" />
                <rect x="520" y="52" width="8" height="11" fill="#0f172a" />
                <rect x="488" y="70" width="8" height="11" fill="#0f172a" />
                <rect x="504" y="70" width="8" height="11" fill="#fef08a" opacity="0.9" />
                <rect x="520" y="70" width="8" height="11" fill="#fef08a" opacity="0.8" />
                {/* Modern Tag */}
                <rect x="475" y="27" width="68" height="14" rx="3" fill="#09090b" stroke="#94a3b8" strokeWidth="1" />
                <text x="478" y="37" fill="#e2e8f0" fontSize="6.5" fontWeight="bold" fontFamily="monospace">MIELCZARSKIEGO</text>
              </g>

              {/* 4. Kamienica 1 Maja 16 (x: 560-625) - High Risk Point */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('1maja_16')}
              >
                <rect x="560" y="36" width="64" height="74" rx="2" fill="url(#lodzBrickPattern)" stroke="#f43f5e" strokeWidth="1.5" />
                <polygon points="560,36 592,18 624,36" fill="#3f1d24" />
                {/* Structural crack warning effect */}
                <line x1="588" y1="36" x2="594" y2="72" stroke="#ef4444" strokeWidth="1.2" strokeDasharray="3 2" />
                <rect x="570" y="46" width="9" height="13" fill="#fef08a" opacity="0.8" />
                <rect x="588" y="46" width="9" height="13" fill="#0f172a" />
                <rect x="606" y="46" width="9" height="13" fill="#fef08a" opacity="0.8" />
                <rect x="570" y="68" width="9" height="13" fill="#fef08a" opacity="0.75" />
                <rect x="588" y="68" width="9" height="13" fill="#fef08a" opacity="0.85" />
                <rect x="606" y="68" width="9" height="13" fill="#0f172a" />
                {/* Modern Tag */}
                <rect x="555" y="19" width="74" height="14" rx="3" fill="#09090b" stroke="#f43f5e" strokeWidth="1" />
                <text x="560" y="29" fill="#fda4af" fontSize="6.5" fontWeight="bold" fontFamily="monospace">1 MAJA 16 (1908)</text>
              </g>

              {/* 5. Zielona 6 / Zachodnia (x: 645-725) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('zielona_6')}
              >
                <rect x="645" y="32" width="76" height="78" rx="2" fill="url(#lightBrickPattern)" stroke="#f59e0b" strokeWidth="1.5" />
                <polygon points="642,32 683,12 724,32" fill="#451a03" />
                {/* Mansard roof balconies */}
                <line x1="655" y1="58" x2="675" y2="58" stroke="#ca8a04" strokeWidth="1.5" />
                <line x1="695" y1="58" x2="715" y2="58" stroke="#ca8a04" strokeWidth="1.5" />
                <rect x="658" y="44" width="12" height="14" fill="#fef08a" opacity="0.8" />
                <rect x="698" y="44" width="12" height="14" fill="#fef08a" opacity="0.8" />
                <rect x="658" y="68" width="12" height="14" fill="#fef08a" opacity="0.85" />
                <rect x="698" y="68" width="12" height="14" fill="#0f172a" />
                {/* Active Seismic Sensor Pulsing Rings */}
                <circle cx="683" cy="85" r="7" fill="none" stroke="#10b981" strokeWidth="1" opacity="0.5" className="animate-ping" />
                <circle cx="683" cy="85" r="3.5" fill="#10b981" />
                {/* Modern Tag */}
                <rect x="644" y="2" width="78" height="14" rx="3" fill="#09090b" stroke="#f59e0b" strokeWidth="1" />
                <text x="649" y="12" fill="#fef08a" fontSize="6.5" fontWeight="bold" fontFamily="monospace">ZIELONA 6 (1894)</text>
              </g>

              {/* 6. Piotrkowska 86 - Gutenberg Tenement (x: 735-800) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('piotrkowska_86')}
              >
                <rect x="735" y="30" width="65" height="80" rx="2" fill="url(#lodzBrickPattern)" stroke="#eab308" strokeWidth="1.2" />
                <polygon points="732,30 767,10 802,30" fill="#713f12" />
                {/* Neo-Gothic Turret */}
                <polygon points="735,30 745,14 755,30" fill="#ca8a04" />
                <polygon points="782,30 792,14 802,30" fill="#ca8a04" />
                <rect x="746" y="42" width="10" height="14" fill="#fef08a" opacity="0.9" />
                <rect x="772" y="42" width="10" height="14" fill="#fef08a" opacity="0.9" />
                <rect x="746" y="66" width="10" height="14" fill="#0f172a" />
                <rect x="772" y="66" width="10" height="14" fill="#fef08a" opacity="0.85" />
                {/* Modern Tag */}
                <rect x="732" y="0" width="72" height="14" rx="3" fill="#09090b" stroke="#eab308" strokeWidth="1" />
                <text x="736" y="9.5" fill="#fef08a" fontSize="6" fontWeight="bold" fontFamily="monospace">PIOTRKOWSKA 86</text>
              </g>

              {/* 7. Cerkiew św. Aleksandra Newskiego (x: 810-870) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('cerkiew_aleksandra')}
              >
                <rect x="810" y="44" width="60" height="66" rx="2" fill="#451a03" stroke="#facc15" strokeWidth="1.2" />
                {/* Gilded Byzantine Dome with metallic gradient */}
                <path d="M 822 44 C 822 20, 858 20, 858 44 Z" fill="url(#cutterheadGrad)" stroke="#fde047" strokeWidth="1.2" />
                <line x1="840" y1="16" x2="840" y2="25" stroke="#fde047" strokeWidth="1.8" />
                <line x1="835" y1="19" x2="845" y2="19" stroke="#fde047" strokeWidth="1.8" />
                <rect x="832" y="58" width="16" height="22" rx="8" fill="#fef08a" opacity="0.75" />
                {/* Modern Tag */}
                <rect x="806" y="5" width="68" height="14" rx="3" fill="#09090b" stroke="#facc15" strokeWidth="1" />
                <text x="810" y="15" fill="#fef08a" fontSize="6.5" fontWeight="bold" fontFamily="monospace">CERKIEW 1884</text>
              </g>

              {/* 8. Łódź Fabryczna Station Glass/Steel Canopy (x: 880-995) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleBuildingClick('fabryczna_terminal')}
              >
                <polygon points="880,110 900,42 985,42 995,110" fill="#0369a1" opacity="0.35" stroke="#38bdf8" strokeWidth="1.5" />
                {/* Architectural Spaceframe Triangles */}
                <line x1="900" y1="42" x2="920" y2="110" stroke="#38bdf8" strokeWidth="1.2" opacity="0.7" />
                <line x1="940" y1="42" x2="950" y2="110" stroke="#38bdf8" strokeWidth="1.2" opacity="0.7" />
                <line x1="965" y1="42" x2="975" y2="110" stroke="#38bdf8" strokeWidth="1.2" opacity="0.7" />
                <line x1="900" y1="75" x2="985" y2="75" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 2" />
                <text x="895" y="72" fill="#e0f2fe" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif">DWORZEC FABRYCZNA</text>
                {/* Modern Tag */}
                <rect x="888" y="24" width="92" height="14" rx="3" fill="#09090b" stroke="#38bdf8" strokeWidth="1" />
                <text x="892" y="34" fill="#bae6fd" fontSize="6.5" fontWeight="bold" fontFamily="monospace">FABRYCZNA (2016)</text>
              </g>
            </g>

            {/* Surface Street Line & Asphalt (Y: 110) */}
            <rect x="0" y="110" width="1000" height="18" fill="#18181b" />
            <line x1="0" y1="110" x2="1000" y2="110" stroke="#3f3f46" strokeWidth="2" />
            <line x1="0" y1="119" x2="1000" y2="119" stroke="#fbbf24" strokeWidth="1" strokeDasharray="10 8" />

            {/* Surface Traffic Vehicles */}
            <g id="surface_traffic_layer">
              {/* Modern MPK Low-Floor Tram with Pantograph */}
              <g transform="translate(470, 93)">
                <line x1="0" y1="0" x2="52" y2="0" stroke="#64748b" strokeWidth="0.8" />
                {/* Pantograph */}
                <polyline points="20,0 26,-7 32,0" fill="none" stroke="#94a3b8" strokeWidth="1" />
                <rect x="0" y="0" width="52" height="16" rx="3" fill="#ca8a04" stroke="#eab308" strokeWidth="1" />
                <rect x="4" y="3" width="8" height="7" rx="1" fill="#0284c7" />
                <rect x="15" y="3" width="8" height="7" rx="1" fill="#0284c7" />
                <rect x="26" y="3" width="8" height="7" rx="1" fill="#0284c7" />
                <rect x="37" y="3" width="8" height="7" rx="1" fill="#0284c7" />
                <circle cx="10" cy="16" r="2.5" fill="#27272a" />
                <circle cx="42" cy="16" r="2.5" fill="#27272a" />
                <text x="18" y="12" fill="#000" fontSize="5" fontWeight="bold" fontFamily="monospace">MPK ŁÓDŹ 12</text>
              </g>

              {/* Police Patrol Car with Flashing Blue LED */}
              {state.streets.some((s) => s.mode === 'police_patrol_detour') && (
                <g transform="translate(630, 97)">
                  <rect x="0" y="2" width="28" height="11" rx="2" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1" />
                  <rect x="5" y="0" width="18" height="5" rx="1" fill="#172554" />
                  <circle cx="14" cy="-2" r="2.5" fill="#3b82f6" className="animate-ping" />
                  <circle cx="14" cy="-2" r="1.5" fill="#93c5fd" />
                  <circle cx="6" cy="13" r="2" fill="#0f172a" />
                  <circle cx="22" cy="13" r="2" fill="#0f172a" />
                  <text x="7" y="8" fill="#fff" fontSize="4.5" fontWeight="bold">POLICJA</text>
                </g>
              )}

              {/* Concrete Tubbing Flatbed Truck */}
              <g transform="translate(230, 96)">
                <rect x="0" y="3" width="16" height="11" rx="1" fill="#ea580c" />
                <rect x="18" y="1" width="34" height="13" rx="1" fill="#3f3f46" />
                {/* Precast Rings on bed */}
                <circle cx="28" cy="7" r="5" fill="none" stroke="#e4e4e7" strokeWidth="2" />
                <circle cx="42" cy="7" r="5" fill="none" stroke="#e4e4e7" strokeWidth="2" />
                <circle cx="6" cy="14" r="2.2" fill="#09090b" />
                <circle cx="24" cy="14" r="2.2" fill="#09090b" />
                <circle cx="44" cy="14" r="2.2" fill="#09090b" />
              </g>
            </g>

            {/* 2. GEOLOGICAL STRATA LAYERS */}
            {/* Layer I: Sandy Clay & Moraine Fill (0-10m) */}
            <rect x="0" y="128" width="1000" height="72" fill="url(#layer1Grad)" />
            <text x="15" y="146" fill="#a8a29e" fontSize="9" fontFamily="monospace" opacity="0.8">
              [STRATA I] 0-10m p.p.t. · Piaski pylaste, nasypy antropogeniczne & gliny zwałowe
            </text>

            {/* Groundwater Aquifer Wave Overlay */}
            <path
              d="M 0 196 Q 250 190, 500 196 T 1000 196 L 1000 204 L 0 204 Z"
              fill="url(#waterTableGrad)"
            />
            <text x="15" y="193" fill="#38bdf8" fontSize="8" fontFamily="monospace" opacity="0.9">
              ≋ Zwierciadło wód naporowych (Poziom piezometryczny)
            </text>

            {/* Layer II: Glacial gravels & Scandinavian Erratics (10-22m) */}
            <rect x="0" y="200" width="1000" height="92" fill="url(#layer2Grad)" />
            <text x="15" y="218" fill="#fbbf24" fontSize="9" fontFamily="monospace" opacity="0.8">
              [STRATA II] 10-22m p.p.t. · Żwiry polodowcowe & głazy narzutowe (granit skandynawski)
            </text>

            {/* Embedded Granite Boulders with high-res styling */}
            <g id="boulder_cluster_erratics">
              <ellipse cx="280" cy="248" rx="16" ry="11" fill="#52525b" stroke="#71717a" strokeWidth="1.5" />
              <ellipse cx="276" cy="244" rx="6" ry="4" fill="#a1a1aa" opacity="0.4" />

              <ellipse cx="510" cy="268" rx="20" ry="13" fill="#52525b" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 2" />
              <ellipse cx="505" cy="264" rx="8" ry="4" fill="#f87171" opacity="0.3" />
              <text x="475" y="292" fill="#f87171" fontSize="7" fontFamily="monospace">Głaz Ø 2.4m</text>

              <ellipse cx="735" cy="240" rx="14" ry="10" fill="#52525b" stroke="#71717a" strokeWidth="1.5" />
              <ellipse cx="732" cy="237" rx="5" ry="3" fill="#a1a1aa" opacity="0.4" />
            </g>

            {/* Layer III: Poznań & Pliocene Stiff Clays (22-40m) */}
            <rect x="0" y="292" width="1000" height="148" fill="url(#layer3Grad)" />
            <text x="15" y="312" fill="#71717a" fontSize="9" fontFamily="monospace" opacity="0.8">
              [STRATA III] 22-40m p.p.t. · Zwięzłe iły poznańskie i pliocenu (Wysoka plastyczność)
            </text>

            {/* 3. UNDERGROUND STATIONS & SHAFTS */}
            {/* Koziny Junction Chamber */}
            <g transform={`translate(${stationCoords.koziny.x - 30}, 150)`}>
              <rect x="0" y="0" width="60" height="195" rx="3" fill="#0f172a" stroke="#64748b" strokeWidth="2" strokeDasharray="4 2" />
              <rect x="4" y="4" width="52" height="18" fill="#1e293b" />
              <text x="8" y="16" fill="#f8fafc" fontSize="8" fontWeight="bold">KOZINY</text>
              <text x="8" y="34" fill="#94a3b8" fontSize="6.5">Komora Rozjazdowa</text>
            </g>

            {/* Łódź Polesie Station */}
            <g transform={`translate(${stationCoords.polesie.x - 35}, 150)`}>
              <rect
                x="0"
                y="0"
                width="70"
                height="165"
                rx="3"
                fill={tbmKatarzyna.currentDistanceMeters >= 750 ? '#064e3b' : '#1e1b4b'}
                stroke={tbmKatarzyna.currentDistanceMeters >= 750 ? '#10b981' : '#6366f1'}
                strokeWidth="2"
              />
              <rect x="4" y="4" width="62" height="20" fill="#312e81" opacity="0.6" />
              <text x="8" y="18" fill="#e0e7ff" fontSize="8.5" fontWeight="bold">ŁÓDŹ POLESIE</text>
              <text x="8" y="35" fill="#a5b4fc" fontSize="6.5">Stacja Manufaktura</text>
              {tbmKatarzyna.currentDistanceMeters >= 750 && (
                <text x="8" y="80" fill="#34d399" fontSize="8.5" fontWeight="bold">✓ PRZEBICIE</text>
              )}
            </g>

            {/* Łódź Śródmieście Station */}
            <g transform={`translate(${stationCoords.srodmiescie.x - 40}, 160)`}>
              <rect
                x="0"
                y="0"
                width="80"
                height="175"
                rx="3"
                fill={tbmKatarzyna.currentDistanceMeters >= 1750 ? '#064e3b' : '#1e1b4b'}
                stroke={tbmKatarzyna.currentDistanceMeters >= 1750 ? '#10b981' : '#818cf8'}
                strokeWidth="2"
              />
              <rect x="4" y="4" width="72" height="20" fill="#312e81" opacity="0.6" />
              <text x="6" y="18" fill="#e0e7ff" fontSize="8.5" fontWeight="bold">ŚRÓDMIEŚCIE</text>
              <text x="6" y="35" fill="#a5b4fc" fontSize="6.5">Przystanek Centralny</text>
              {tbmKatarzyna.currentDistanceMeters >= 1750 && (
                <text x="6" y="90" fill="#34d399" fontSize="8.5" fontWeight="bold">✓ PRZEBICIE</text>
              )}
            </g>

            {/* Łódź Fabryczna Hub */}
            <g transform={`translate(${stationCoords.fabryczna.x - 45}, 160)`}>
              <rect
                x="0"
                y="0"
                width="95"
                height="185"
                rx="3"
                fill={tbmKatarzyna.currentDistanceMeters >= 2750 ? '#064e3b' : '#0c4a6e'}
                stroke={tbmKatarzyna.currentDistanceMeters >= 2750 ? '#10b981' : '#38bdf8'}
                strokeWidth="2.5"
              />
              <rect x="4" y="4" width="87" height="20" fill="#0284c7" opacity="0.4" />
              <text x="8" y="18" fill="#f0f9ff" fontSize="9" fontWeight="bold">ŁÓDŹ FABRYCZNA</text>
              <text x="8" y="35" fill="#bae6fd" fontSize="6.5">Węzeł Średnicowy</text>
            </g>

            {/* 4. TUNNEL TUBES - Modern Precast Segmental Lining */}
            {/* Main Katarzyna Tube (Double-Track Ø 13.04m) */}
            <path
              d={`M 160 272 Q ${160 + (katarzynaX - 160) * 0.5} ${267} ${katarzynaX} ${272}`}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="28"
              strokeLinecap="butt"
            />
            {/* Dark excavated interior */}
            <path
              d={`M 160 272 Q ${160 + (katarzynaX - 160) * 0.5} ${267} ${katarzynaX} ${272}`}
              fill="none"
              stroke="#0f172a"
              strokeWidth="22"
              strokeLinecap="butt"
            />
            {/* Railroad Track Sleepers & Rails */}
            <path
              d={`M 160 276 Q ${160 + (katarzynaX - 160) * 0.5} ${271} ${katarzynaX} ${276}`}
              fill="none"
              stroke="#eab308"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {/* Laser Guidance Beam */}
            <path
              d={`M 160 266 Q ${160 + (katarzynaX - 160) * 0.5} ${261} ${katarzynaX} ${266}`}
              fill="none"
              stroke="url(#laserBeamGrad)"
              strokeWidth="1"
            />

            {/* 5. TBM KATARZYNA (High-Fidelity Vector Shield) */}
            <g
              id="tbm_katarzyna_vector"
              transform={`translate(${katarzynaX}, 272)`}
              className="cursor-pointer group"
              onClick={() => onSelectTBM('katarzyna')}
            >
              {/* Pressure Halo */}
              <circle
                cx="16"
                cy="0"
                r="24"
                fill={tbmKatarzyna.slurryPressureBar < 2.0 ? '#ef4444' : '#f59e0b'}
                opacity={tbmKatarzyna.status === 'drilling' ? '0.35' : '0.15'}
                className={tbmKatarzyna.status === 'drilling' ? 'animate-pulse' : ''}
              />

              {/* TBM Shield Body Chassis */}
              <rect
                x="-30"
                y="-17"
                width="44"
                height="34"
                rx="4"
                fill="url(#tbmBodyGrad)"
                stroke={selectedTBM === 'katarzyna' ? '#fbbf24' : '#64748b'}
                strokeWidth={selectedTBM === 'katarzyna' ? '2.5' : '1.5'}
              />

              {/* Hydraulic Thrust Jacks (cylinders) */}
              <rect x="-24" y="-14" width="10" height="4" fill="#94a3b8" />
              <rect x="-24" y="10" width="10" height="4" fill="#94a3b8" />
              <rect x="-14" y="-13" width="6" height="2" fill="#cbd5e1" />
              <rect x="-14" y="11" width="6" height="2" fill="#cbd5e1" />

              {/* Muck Screw Conveyor Auger */}
              <line x1="-8" y1="0" x2="-26" y2="6" stroke="#fbbf24" strokeWidth="2.5" />

              {/* Rotating Cutterhead Disc Assembly */}
              <g transform="translate(14, 0)">
                <circle cx="0" cy="0" r="17" fill="url(#cutterheadGrad)" stroke="#fbbf24" strokeWidth="2" />
                {/* Disc Cutter Teeth Spirals */}
                <circle cx="-6" cy="-6" r="2" fill="#e2e8f0" stroke="#000" strokeWidth="0.5" />
                <circle cx="6" cy="-6" r="2" fill="#e2e8f0" stroke="#000" strokeWidth="0.5" />
                <circle cx="-6" cy="6" r="2" fill="#e2e8f0" stroke="#000" strokeWidth="0.5" />
                <circle cx="6" cy="6" r="2" fill="#e2e8f0" stroke="#000" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="4.5" fill="#ef4444" stroke="#fff" strokeWidth="1" />
              </g>

              {/* TBM Badge */}
              <rect x="-42" y="-36" width="86" height="16" rx="4" fill="#09090b" stroke="#f59e0b" strokeWidth="1.2" />
              <text x="-38" y="-24.5" fill="#fef08a" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
                KATARZYNA Ø13m
              </text>
            </g>

            {/* Faustyna Secondary Tube (Single Track Ø 8.76m) */}
            <path
              d={`M 60 365 L ${faustynaX} ${365 - (faustynaProgressPct / 100) * 45}`}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="18"
            />
            <path
              d={`M 60 365 L ${faustynaX} ${365 - (faustynaProgressPct / 100) * 45}`}
              fill="none"
              stroke="#0f172a"
              strokeWidth="12"
            />

            {/* Faustyna TBM Shield */}
            <g
              id="tbm_faustyna_vector"
              transform={`translate(${faustynaX}, ${365 - (faustynaProgressPct / 100) * 45})`}
              className="cursor-pointer group"
              onClick={() => onSelectTBM('faustyna')}
            >
              <rect
                x="-22"
                y="-12"
                width="32"
                height="24"
                rx="3"
                fill="#0369a1"
                stroke={selectedTBM === 'faustyna' ? '#38bdf8' : '#0284c7'}
                strokeWidth={selectedTBM === 'faustyna' ? '2.5' : '1.5'}
              />
              <circle cx="10" cy="0" r="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="10" cy="0" r="3" fill="#38bdf8" />
              <rect x="-34" y="-28" width="70" height="15" rx="3" fill="#09090b" stroke="#38bdf8" strokeWidth="1" />
              <text x="-30" y="-17.5" fill="#bae6fd" fontSize="7.5" fontWeight="bold" fontFamily="sans-serif">
                FAUSTYNA Ø8.7m
              </text>
            </g>
          </svg>
        ) : (
          /* URBAN PLAN 2D GIS VECTOR MAP */
          <svg
            viewBox="0 0 1000 440"
            className="w-full h-full min-w-[760px] select-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="urbanGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#334155" strokeWidth="0.6" opacity="0.25" />
              </pattern>
            </defs>

            {/* Map Baseplate */}
            <rect x="0" y="0" width="1000" height="440" fill="#0b0f19" />
            <rect x="0" y="0" width="1000" height="440" fill="url(#urbanGrid)" />

            {/* City Districts Shading */}
            <path d="M 50 50 L 320 50 L 320 380 L 50 380 Z" fill="#1e293b" opacity="0.2" />
            <text x="70" y="80" fill="#64748b" fontSize="12" fontWeight="bold" fontFamily="monospace">DZIELNICA POLESIE</text>

            <path d="M 340 50 L 950 50 L 950 380 L 340 380 Z" fill="#1e293b" opacity="0.3" />
            <text x="560" y="80" fill="#64748b" fontSize="12" fontWeight="bold" fontFamily="monospace">ŚRÓDMIEŚCIE ŁODZI</text>

            {/* 1. TUNNEL ALIGNMENTS & UNDERGROUND PROJECTIONS */}
            {/* Faustyna Branch 1 to Łódź Kaliska (South-West) */}
            <path
              d="M 180 190 Q 140 260 90 350"
              fill="none"
              stroke="#0284c7"
              strokeWidth="6"
              opacity={tbmFilter === 'katarzyna' ? '0.2' : '0.4'}
            />
            <path
              d="M 180 190 Q 140 260 90 350"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeDasharray="4 3"
              opacity={tbmFilter === 'katarzyna' ? '0.25' : '0.8'}
            />

            {/* Faustyna Branch 2 to Łódź Żabieniec (North-West) */}
            <path
              d="M 180 190 Q 130 130 90 75"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4"
              opacity={tbmFilter === 'katarzyna' ? '0.15' : '0.35'}
            />
            <path
              d="M 180 190 Q 130 130 90 75"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              opacity={tbmFilter === 'katarzyna' ? '0.2' : '0.7'}
            />

            {/* Katarzyna Main Double-Track Tunnel Alignment (Koziny -> Polesie -> Śródmieście -> Fabryczna) */}
            <path
              d="M 180 190 Q 280 170 380 160 T 680 210 T 900 180"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="8"
              opacity={tbmFilter === 'faustyna' ? '0.2' : '0.35'}
            />
            <path
              d="M 180 190 Q 280 170 380 160 T 680 210 T 900 180"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              opacity={tbmFilter === 'faustyna' ? '0.25' : '0.9'}
            />

            {/* Street Grid Arteries (Interactive Clickable Corridors) */}
            {state.streets.map((st, i) => {
              // Layout coordinates for Łódź major streets
              const coords: Record<string, { x1: number; y1: number; x2: number; y2: number }> = {
                zielona_zachodnia: { x1: 520, y1: 50, x2: 520, y2: 380 },
                piotrkowska_deptak: { x1: 640, y1: 50, x2: 640, y2: 380 },
                kosciuszki_al: { x1: 580, y1: 50, x2: 580, y2: 380 },
                gdanska_przystanek: { x1: 440, y1: 50, x2: 440, y2: 380 },
                kilinskiego_arteria: { x1: 760, y1: 50, x2: 760, y2: 380 },
                kasprzaka_drewnowska: { x1: 240, y1: 50, x2: 240, y2: 380 },
              };

              const c = coords[st.id] || { x1: 200 + i * 100, y1: 60, x2: 200 + i * 100, y2: 380 };
              const isRisky = st.mode === 'risky_open_corridor';
              const isPolice = st.mode === 'police_patrol_detour';
              const isClosed = st.mode === 'full_detour';

              const strokeColor = isRisky
                ? '#ef4444'
                : isPolice
                ? '#3b82f6'
                : isClosed
                ? '#dc2626'
                : st.congestionPercent > 70
                ? '#f97316'
                : '#475569';

              return (
                <g
                  key={st.id}
                  className="cursor-pointer group"
                  onClick={() => handleStreetClick(st.id)}
                >
                  {/* Street Corridor Line */}
                  <line
                    x1={c.x1}
                    y1={c.y1}
                    x2={c.x2}
                    y2={c.y2}
                    stroke={strokeColor}
                    strokeWidth={isRisky || isPolice ? "14" : "10"}
                    strokeLinecap="round"
                    opacity={0.85}
                  />
                  <line
                    x1={c.x1}
                    y1={c.y1}
                    x2={c.x2}
                    y2={c.y2}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    opacity={0.6}
                  />

                  {/* Street Label Badge */}
                  <rect
                    x={c.x1 - 45}
                    y={c.y1 + 25 + (i % 2) * 20}
                    width="90"
                    height="18"
                    rx="4"
                    fill="#09090b"
                    stroke={strokeColor}
                    strokeWidth="1.2"
                  />
                  <text
                    x={c.x1}
                    y={c.y1 + 37 + (i % 2) * 20}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="7.5"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {st.name.split('(')[0]}
                  </text>

                  {/* Risk / Police Status Markers */}
                  {isRisky && (
                    <g transform={`translate(${c.x1 - 10}, ${c.y1 + 90})`}>
                      <circle cx="10" cy="10" r="12" fill="#ef4444" opacity="0.3" className="animate-ping" />
                      <circle cx="10" cy="10" r="8" fill="#ef4444" />
                      <text x="10" y="13" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">!</text>
                    </g>
                  )}

                  {isPolice && (
                    <g transform={`translate(${c.x1 - 10}, ${c.y1 + 90})`}>
                      <circle cx="10" cy="10" r="12" fill="#3b82f6" opacity="0.4" className="animate-ping" />
                      <rect x="0" y="2" width="20" height="12" rx="2" fill="#1e3a8a" stroke="#60a5fa" />
                      <text x="10" y="11" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="bold">POL</text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Horizontal Cross-Streets (Zielona, 1 Maja, Ogrodowa) */}
            <line x1="100" y1="210" x2="900" y2="210" stroke="#64748b" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
            <text x="120" y="204" fill="#cbd5e1" fontSize="8" fontWeight="bold">UL. ZIELONA</text>

            <line x1="100" y1="140" x2="900" y2="140" stroke="#64748b" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
            <text x="120" y="134" fill="#cbd5e1" fontSize="8" fontWeight="bold">UL. 1 MAJA / OGRODOWA</text>

            <line x1="100" y1="290" x2="900" y2="290" stroke="#64748b" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
            <text x="120" y="284" fill="#cbd5e1" fontSize="8" fontWeight="bold">AL. MICKIEWICZA (TRASA W-Z)</text>

            {/* TBM 1: KATARZYNA Current GPS Projection Marker */}
            {(() => {
              const katX = 180 + (katarzynaProgressPct / 100) * 720;
              const katY = 190 + Math.sin((katarzynaProgressPct / 100) * Math.PI) * 20;
              const isSelected = selectedTBM === 'katarzyna';
              const isDimmed = tbmFilter === 'faustyna';

              return (
                <g
                  transform={`translate(${katX}, ${katY})`}
                  className="cursor-pointer group"
                  opacity={isDimmed ? 0.25 : 1}
                  onClick={() => {
                    sound.playClick();
                    onSelectTBM('katarzyna');
                  }}
                >
                  <circle cx="0" cy="0" r={isSelected ? "22" : "16"} fill="#f59e0b" opacity="0.4" className="animate-ping" />
                  <circle cx="0" cy="0" r="12" fill="#d97706" stroke="#ffffff" strokeWidth="2.5" />
                  <circle cx="0" cy="0" r="4" fill="#fef08a" />
                  <rect x="-42" y="-34" width="84" height="18" rx="4" fill="#09090b" stroke={isSelected ? "#fbbf24" : "#f59e0b"} strokeWidth={isSelected ? "2" : "1.2"} />
                  <text x="0" y="-22" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="bold" fontFamily="monospace">
                    KATARZYNA Ø13m
                  </text>
                  <text x="0" y="25" textAnchor="middle" fill="#fde68a" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
                    {Math.round(tbmKatarzyna.currentDistanceMeters)}m ({Math.round(katarzynaProgressPct)}%)
                  </text>
                </g>
              );
            })()}

            {/* TBM 2: FAUSTYNA Current GPS Projection Marker */}
            {(() => {
              const fauX = 180 - (faustynaProgressPct / 100) * 90;
              const fauY = 190 + (faustynaProgressPct / 100) * 160;
              const isSelected = selectedTBM === 'faustyna';
              const isDimmed = tbmFilter === 'katarzyna';

              return (
                <g
                  transform={`translate(${fauX}, ${fauY})`}
                  className="cursor-pointer group"
                  opacity={isDimmed ? 0.25 : 1}
                  onClick={() => {
                    sound.playClick();
                    onSelectTBM('faustyna');
                  }}
                >
                  <circle cx="0" cy="0" r={isSelected ? "20" : "15"} fill="#06b6d4" opacity="0.4" className="animate-ping" />
                  <circle cx="0" cy="0" r="10" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="0" cy="0" r="3.5" fill="#bae6fd" />
                  <rect x="-38" y="-32" width="76" height="18" rx="4" fill="#09090b" stroke={isSelected ? "#38bdf8" : "#0284c7"} strokeWidth={isSelected ? "2" : "1.2"} />
                  <text x="0" y="-20" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="bold" fontFamily="monospace">
                    FAUSTYNA Ø8.7m
                  </text>
                  <text x="0" y="24" textAnchor="middle" fill="#bae6fd" fontSize="7.5" fontWeight="bold" fontFamily="monospace">
                    {Math.round(tbmFaustyna.currentDistanceMeters)}m ({Math.round(faustynaProgressPct)}%)
                  </text>
                </g>
              );
            })()}

            {/* Station and Chamber Pins */}
            {/* 1. Komora Rozjazdowa Koziny */}
            <g transform="translate(180, 190)">
              <rect x="-35" y="-22" width="70" height="16" rx="3" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.2" />
              <text x="0" y="-11" textAnchor="middle" fill="#e0e7ff" fontSize="7" fontWeight="bold">KOMORA KOZINY</text>
            </g>

            {/* 2. Stacja Łódź Kaliska */}
            <g transform="translate(90, 350)">
              <rect x="-32" y="-22" width="64" height="16" rx="3" fill="#065f46" stroke="#34d399" strokeWidth="1.2" />
              <text x="0" y="-11" textAnchor="middle" fill="#d1fae5" fontSize="7" fontWeight="bold">ŁÓDŹ KALISKA</text>
            </g>

            {/* 3. Stacja Łódź Żabieniec */}
            <g transform="translate(90, 75)">
              <rect x="-35" y="-22" width="70" height="16" rx="3" fill="#065f46" stroke="#34d399" strokeWidth="1.2" />
              <text x="0" y="-11" textAnchor="middle" fill="#d1fae5" fontSize="7" fontWeight="bold">ŁÓDŹ ŻABIENIEC</text>
            </g>

            {/* 4. Przystanek Łódź Polesie */}
            <g transform="translate(380, 160)">
              <rect x="-25" y="-22" width="50" height="16" rx="3" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
              <text x="0" y="-11" textAnchor="middle" fill="#c7d2fe" fontSize="7" fontWeight="bold">POLESIE</text>
            </g>

            {/* 5. Przystanek Łódź Śródmieście */}
            <g transform="translate(680, 210)">
              <rect x="-32" y="-22" width="64" height="16" rx="3" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.2" />
              <text x="0" y="-11" textAnchor="middle" fill="#c7d2fe" fontSize="7" fontWeight="bold">ŚRÓDMIEŚCIE</text>
            </g>

            {/* 6. Stacja Główna Łódź Fabryczna */}
            <g transform="translate(900, 180)">
              <rect x="-35" y="-22" width="70" height="16" rx="3" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="0" y="-11" textAnchor="middle" fill="#bae6fd" fontSize="7" fontWeight="bold">FABRYCZNA</text>
            </g>
          </svg>
        )}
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
            🔍 Kliknij dowolną kartę, aby poznać rok budowy, historię i wzmocnić fundamenty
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
