/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AnthropologicalBuff } from '../game/types';
import {
  Skull,
  Award,
  Sparkles,
  HeartHandshake,
  Coins,
  Disc,
  Building2,
  Car,
  Landmark,
  ArrowRight,
} from 'lucide-react';
import { sound } from '../game/audio';

interface AnthropologyModalProps {
  pendingChoices: AnthropologicalBuff[] | null;
  identifiedCount: number;
  onChooseBuff: (buffId: string) => void;
  onClose: () => void;
}

export const AnthropologyModal: React.FC<AnthropologyModalProps> = ({
  pendingChoices,
  identifiedCount,
  onChooseBuff,
  onClose,
}) => {
  useEffect(() => {
    if (pendingChoices) {
      sound.playFanfare();
    }
  }, [pendingChoices]);

  if (!pendingChoices || pendingChoices.length === 0) return null;

  const getBuffIcon = (category: AnthropologicalBuff['category']) => {
    switch (category) {
      case 'trust':
        return <HeartHandshake className="w-5 h-5 text-rose-400" />;
      case 'budget':
        return <Coins className="w-5 h-5 text-amber-400" />;
      case 'cutter_durability':
        return <Disc className="w-5 h-5 text-cyan-400" />;
      case 'stability':
        return <Building2 className="w-5 h-5 text-emerald-400" />;
      case 'traffic':
        return <Car className="w-5 h-5 text-indigo-400" />;
      default:
        return <Award className="w-5 h-5 text-amber-400" />;
    }
  };

  // Realistic human biographical profiles from wartime/industrial Łódź with age and sex
  const profiles = [
    {
      gender: 'Kobieta',
      age: '~32 lata',
      era: 'Okres okupacji / Ghetto (1941 r.)',
      title: 'Kobieta (~32 lata) • Tkaczka Zakładów Bawełnianych',
      story: 'Kości miednicy i dłoni wykazują mikro-zmiany typowe dla wieloletniej pracy przy krosnach mechanicznych. Przy szczątkach odnaleziono metalową szpulkę nici i resztki przedwojennego medalika.',
    },
    {
      gender: 'Mężczyzna',
      age: '~45 lat',
      era: 'Koniec XIX wieku (1898 r.)',
      title: 'Mężczyzna (~45 lat) • Kupiec Sukienny z Dawnej Dzielnicy Północnej',
      story: 'Pochówek w pobliżu dawnego cmentarza przy ul. Wesołej. Zachowane plomby ołowiane towarów tekstylnych i fragmenty carskich rubli. Zbadane przez Zakład Antropologii Uniwersytetu Łódzkiego.',
    },
    {
      gender: 'Mężczyzna',
      age: '~19 lat',
      era: 'Druga Wojna Światowa (1943 r.)',
      title: 'Młodzieniec (~19 lat) • Drukarz Prasy Podziemnej',
      story: 'Młode kości długie ze śladami niedożywienia wojennego. Odnaleziono ołowiane czcionki hebrajskie i polskie ukryte pod ceglaną posadzką piwnicy przy ul. Zgierskiej.',
    },
    {
      gender: 'Kobieta',
      age: '~24 lata',
      era: 'Przełom wieków (1912 r.)',
      title: 'Kobieta (~24 lata) • Nauczycielka Pensji Żeńskiej',
      story: 'Kości czaszki i szkieletu osiowego. Odnaleziono srebrną broszkę w stylu łódzkiej secesji oraz wieczne pióro. Badania izotopowe UŁ potwierdziły dietę typową dla miejskiej inteligencji dawnej Łodzi.',
    },
    {
      gender: 'Mężczyzna',
      age: '~60 lat',
      era: 'Era Pary i Kolei (1905 r.)',
      title: 'Mężczyzna (~60 lat) • Mistrz Mechaniki Kolei Fabryczno-Łódzkiej',
      story: 'Silnie zmineralizowane kości o cechach fizycznego przeciążenia stawów barkowych od naprawy parowozów. Przy szczątkach zachował się mosiężny klucz nastawny i medal jubileuszowy Kolei Warszawsko-Wiedeńskiej.',
    },
  ];

  const profile = profiles[identifiedCount % profiles.length];

  const handleSelect = (buffId: string) => {
    sound.playPayout();
    onChooseBuff(buffId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fadeIn">
      <div className="w-full max-w-2xl bg-neutral-900 border border-amber-500/60 rounded-2xl p-6 shadow-2xl relative overflow-hidden text-neutral-100 flex flex-col gap-4">
        {/* Ambient Top Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors cursor-pointer"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-neutral-800 pb-3 pr-8">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                Katedra Antropologii Uniwersytetu Łódzkiego
              </span>
              <span className="text-xs font-mono text-neutral-400">
                Identyfikacja #{identifiedCount + 1}
              </span>
            </div>
            <h2 className="text-xl font-black font-tech text-neutral-100">
              Identyfikacja Osteologiczna: Wiek i Płeć Dawnego Łodzianina
            </h2>
          </div>
        </div>

        {/* Forensic Profile Identified with Age & Gender Pills */}
        <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-xs font-tech font-bold text-amber-400">
              <Skull className="w-4 h-4 text-amber-400" />
              <span>Wynik Ekspertyzy Antropologicznej:</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[11px]">
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold">
                Płeć: {profile.gender}
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                Wiek: {profile.age}
              </span>
              <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">
                {profile.era}
              </span>
            </div>
          </div>

          <div className="font-semibold text-neutral-100 text-sm mb-1.5 font-sans">
            {profile.title}
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans">
            {profile.story}
          </p>
          <div className="mt-2.5 pt-2 border-t border-neutral-900 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Szczątki zostały zabezpieczone i spoczną na Cmentarzu Żydowskim / Dołach w Łodzi.
          </div>
        </div>

        {/* Prompt to pick 1 of 3 parameter buffs */}
        <div className="text-xs font-mono text-neutral-300 font-bold uppercase flex items-center justify-between">
          <span>Wybierz Dar Pamięci (1 z 3 losowych wzmocnień parametrów):</span>
          <span className="text-[10px] text-amber-400 font-normal">Stały bonus do końca budowy</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {pendingChoices.map((buff) => (
            <button
              key={buff.id}
              type="button"
              onClick={() => handleSelect(buff.id)}
              className="p-3.5 rounded-xl border bg-neutral-950 hover:bg-neutral-850 border-neutral-800 hover:border-amber-500/70 transition-all cursor-pointer text-left flex items-center justify-between group shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 shrink-0">
                  {getBuffIcon(buff.category)}
                </div>
                <div>
                  <div className="font-tech font-bold text-sm text-neutral-100 group-hover:text-amber-400 transition-colors">
                    {buff.title}
                  </div>
                  <p className="text-xs text-neutral-400 mt-0.5 leading-snug">
                    {buff.description}
                  </p>
                  <div className="text-xs font-mono font-bold text-emerald-400 mt-1">
                    {buff.effectLabel}
                  </div>
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-neutral-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
