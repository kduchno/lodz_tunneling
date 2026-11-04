/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  AnthropologicalBuff,
  BuildingInfo,
  CitizenComplaint,
  CitizenHelpJob,
  DistrictAchievement,
  DynamicEvent,
  DynamicEventChoice,
  GameOverReason,
  GameState,
  Milestone,
  SideJob,
  StreetCorridor,
  TBMState,
  TechUpgrade,
} from './types';

export const INITIAL_BUDGET_PLN = 115_000_000;
export const MAX_DAYS = 180;
export const BONES_THRESHOLD = 12;

export function createInitialBuildings(): BuildingInfo[] {
  return [
    {
      id: 'zielona_6',
      name: 'Kamienica Kupiecka przy ul. Zielonej 6 / Zachodnia',
      address: 'ul. Zielona 6, 90-413 Łódź',
      yearBuilt: 1894,
      architecturalStyle: 'Eklektyzm wielkomiejski z elementami neobaroku',
      historyDescription: 'Imponująca czteropiętrowa kamienica wzniesiona pod koniec XIX wieku dla łódzkich kupców manufakturowych. Wyróżnia się bogatą sztukaterią okienną, kutymi balustradami i zabytkową bramą przejazdową prowadzącą do oficyn studniowych. W okresie międzywojennym mieściły się tu składy tkanin wełnianych i kantor handlowy.',
      engineeringSignificance: 'Bezpośrednio pod fundamentami kamienicy przebiega trasa tarczy TBM Katarzyna (Ø13,04 m) na głębokości zaledwie 18 metrów. Ze względu na drewniane stropy i płytkie posadowienie na iłach, obiekt wymaga nieustannej kontroli ciśnienia bentonitu i monitoringu geodezyjnego.',
      stabilityPercent: 94,
      sensorsInstalled: true,
      underpinningReinforced: false,
    },
    {
      id: 'manufaktura_ogrodowa',
      name: 'Kompleks Przemysłowy Izraela Poznańskiego (Manufaktura)',
      address: 'ul. Ogrodowa 19 / Drewnowska, Łódź',
      yearBuilt: 1877,
      architecturalStyle: 'Historyzm przemysłowy (czerwona surowa cegła)',
      historyDescription: 'Jedno z największych imperiów tekstylnych Europy Środkowej, należące do „króla bawełny” Izraela Poznańskiego. Obejmowało przędzalnię, tkalnię, bielnik, własną elektrownię i monumentalną bramę wjazdową z zegarem. W latach 2003–2006 zrewitalizowane w największy w Polsce ośrodek kultury, sztuki i handlu.',
      engineeringSignificance: 'Tarcza Katarzyna mija kompleks Manufaktury w drodze do podziemnego przystanku Łódź Polesie. Ciężkie mury nośne tkalni są wrażliwe na drgania generowane podczas kruszenia podziemnych głazów narzutowych w warstwach żwirów polodowcowych.',
      stabilityPercent: 98,
      sensorsInstalled: true,
      underpinningReinforced: true,
    },
    {
      id: '1maja_16',
      name: 'Kamienica Czynszowa z Oficynami przy ul. 1 Maja 16 / Próchnika',
      address: 'ul. 1 Maja 16, Łódź (Stare Polesie)',
      yearBuilt: 1908,
      architecturalStyle: 'Wczesna secesja łódzka z oficynami bocznymi',
      historyDescription: 'Klasyczna łódzka kamienica czynszowa zamieszkiwana przez pokolenia robotników zakładów włókienniczych i rzemieślników. W podwórzu zachowały się oryginalne drewniane klatki schodowe oraz dawna pralnia parowa. W 2023/2024 r. rejon ten stał się symbolem wyzwań geologicznych drążenia tunelu w Łodzi.',
      engineeringSignificance: 'Niezwykle trudne warunki gruntowo-wodne: piaski pylaste i wysoki poziom wód gruntowych. Wymaga profilaktycznej iniekcji mikrocementu pod stopami fundamentowymi przed zbliżeniem się czoła tarczy.',
      stabilityPercent: 90,
      sensorsInstalled: false,
      underpinningReinforced: false,
    },
    {
      id: 'fabryczna_terminal',
      name: 'Podziemny Dworzec Kolejowy Łódź Fabryczna',
      address: 'Plac Bronisława Sałacińskiego 1, Łódź',
      yearBuilt: 2016,
      architecturalStyle: 'Modernistyczna architektura podziemna ze świetlikami',
      historyDescription: 'Pierwotny dworzec otwarto w 1865 r. z inicjatywy Karola Scheiblera. W latach 2011–2016 rozebrany i zbudowany od podstaw jako ultranowoczesna stacja zagłębiona 16 metrów pod poziomem terenu. Szklany dach odtwarza historyczne fasady dawnego budynku dworcowego.',
      engineeringSignificance: 'Punkt docelowy głównego tunelu dwutorowego. Zbudowano tu specjalną komorę odbiorczą głowicy TBM Katarzyna, która połączy dworzec z resztą Polski w tunelu średnicowym.',
      stabilityPercent: 100,
      sensorsInstalled: true,
      underpinningReinforced: true,
    },
    {
      id: 'zubardz_houses',
      name: 'Zabudowa Robotnicza Żubardzia & Komora Koziny',
      address: 'Rejon ul. Stolarska / Odolanowska / Srebrzyńska (Żubardź)',
      yearBuilt: 1905,
      architecturalStyle: 'Robotnicza zabudowa ceglana i famuły',
      historyDescription: 'Robotnicza część Łodzi granicząca z Polesiem i Bałutami. W tym rejonie zlokalizowano największy podziemny plac budowy projektu – 3-kondygnacyjną komorę rozjazdową Koziny, w której łączą się tunele jednotorowe z Kaliskiej i Żabieńca z tunelem głównym.',
      engineeringSignificance: 'Prace wibromłotów i głębienie ścian szczelinowych w starych kanałach wywołały migrację gryzoni i szczurów do piwnic mieszkańców. Wymaga stałej koordynacji sanitarnej i deratyzacji.',
      stabilityPercent: 92,
      sensorsInstalled: false,
      underpinningReinforced: false,
    },
    {
      id: 'mielczarskiego_14',
      name: 'Kamienica przy ul. Mielczarskiego 14',
      address: 'ul. Mielczarskiego 14, Polesie',
      yearBuilt: 1902,
      architecturalStyle: 'Historyzm z elementami neorenesansu',
      historyDescription: 'Trzykondygnacyjna kamienica z drewnianymi stropami belkowymi. Mieszkańcy zgłaszali rezonans podłóg i drżenie kredensów podczas nocnych cykli wiercenia głowicy skrawającej tarczy TBM.',
      engineeringSignificance: 'Wysoka podatność na wibracje akustyczne. Zastosowanie poduszek elastomerowych na fundamentach i montaż tensometrów pozwala na bezpieczne przejście czoła tarczy.',
      stabilityPercent: 91,
      sensorsInstalled: false,
      underpinningReinforced: false,
    },
    {
      id: 'piotrkowska_86',
      name: 'Kamienica Scheiblera i Schichtów (Piotrkowska 86)',
      address: 'ul. Piotrkowska 86 / Zielona, Śródmieście',
      yearBuilt: 1889,
      architecturalStyle: 'Neorenesans północny z bogatą attyką i sztukaterią',
      historyDescription: 'Jedna z najbardziej reprezentacyjnych kamienic przy Piotrkowskiej, wybudowana dla potentatów łódzkiego przemysłu włókienniczego. W podwórzu działały składy tkanin, kantor handlowy i słynne kawiarnie artystyczne dawnej Łodzi. Przed wojną tętniło tu serce żydowskiego i polskiego handlu tekstylnego.',
      engineeringSignificance: 'Bezpośrednia strefa drążenia podziemnego przystanku Łódź Śródmieście. Podłoże stanowią nawodnione piaski i iły, co stwarza ryzyko mikroszczelin w zabytkowych tynkach fasady.',
      stabilityPercent: 95,
      sensorsInstalled: false,
      underpinningReinforced: false,
    },
    {
      id: 'cerkiew_aleksandra',
      name: 'Katedralna Cerkiew św. Aleksandra Newskiego',
      address: 'ul. Jana Kilińskiego 56 (Nowe Centrum Łodzi)',
      yearBuilt: 1884,
      architecturalStyle: 'Styl bizantyjsko-rosyjski ze złoconymi kopułami',
      historyDescription: 'Wzniesiona jako dar wotywny przez najważniejszych łódzkich fabrykantów: Karola Scheiblera, Izraela Poznańskiego i Juliusza Kunitzera. Ośmioboczna bryła z bogatymi polichromiami i złoconymi kopułami. Przetrwała obie wojny światowe w nienaruszonym stanie.',
      engineeringSignificance: 'Masywna ceglana rotunda jest wyjątkowo podatna na drgania gruntu wywoływane przez wyjście tarczy TBM w stronę podziemnej stacji Łódź Fabryczna.',
      stabilityPercent: 97,
      sensorsInstalled: true,
      underpinningReinforced: false,
    },
  ];
}

export function createInitialTechTree(): TechUpgrade[] {
  return [
    // TIER 1 - Podstawowe Innowacje (5 - 15 minut)
    {
      id: 'tech_diamond_cutters',
      name: 'Diamentowe Dyski Skrawające z Węglikiem Wolframu',
      category: 'tbm_mechanics',
      tier: 1,
      prerequisites: [],
      costPLN: 3_200_000,
      durationDays: 0.1,
      progressDays: 0,
      durationMinutes: 5,
      progressMinutes: 0,
      status: 'available',
      description: 'Wzmocnione twardospiekami dyski rolkowe na tarczy skrawającej. Zwiększają tempo penetracji skał i redukują tempo zużycia ostrzy.',
      benefitsSummary: '+25% prędkość wiercenia TBM, -35% tempo zużycia dysków',
      effects: {
        tbmSpeedMultiplier: 1.25,
        cutterWearReductionPct: 35,
      },
    },
    {
      id: 'tech_polymer_foam',
      name: 'Kondycjonowanie Gruntu Pianą Polimerową',
      category: 'tbm_mechanics',
      tier: 1,
      prerequisites: [],
      costPLN: 2_600_000,
      durationDays: 0.2,
      progressDays: 0,
      durationMinutes: 10,
      progressMinutes: 0,
      status: 'available',
      description: 'Dozowanie biodegradowalnej piany redukuje tarcie urobku w komorze ciśnieniowej i stabilizuje przodek w spoistych iłach.',
      benefitsSummary: '-25% zużycie dysków, -30% ryzyko osiadania gruntu',
      effects: {
        cutterWearReductionPct: 25,
        subsidenceRiskReductionPct: 30,
      },
    },
    {
      id: 'tech_georadar_3d',
      name: 'Wielospektralny Georadar 3D (Prześwietlanie Przodka)',
      category: 'geology_scanners',
      tier: 1,
      prerequisites: [],
      costPLN: 2_800_000,
      durationDays: 0.15,
      progressDays: 0,
      durationMinutes: 8,
      progressMinutes: 0,
      status: 'available',
      description: 'Skaner mikrofalowy montowany w głowicy tarczy, wykrywający głazy narzutowe i kawerny z wyprzedzeniem 25 metrów.',
      benefitsSummary: '-30% ryzyka przestojów, -25% ryzyko osiadania gruntu',
      effects: {
        subsidenceRiskReductionPct: 25,
      },
    },
    {
      id: 'tech_noise_dampers',
      name: 'Poduszki Elastomerowe & Aktywne Tłumiki Drgań',
      category: 'noise_acoustics',
      tier: 1,
      prerequisites: [],
      costPLN: 1_900_000,
      durationDays: 0.12,
      progressDays: 0,
      durationMinutes: 6,
      progressMinutes: 0,
      status: 'available',
      description: 'Tłumienie wibracji niskoczęstotliwościowych na tarczy i w piwnicach kamienic. Eliminuje drżenie szyb i mebli w nocy.',
      benefitsSummary: '-45% skarg mieszkańców na hałas i drgania',
      effects: {
        noiseComplaintMitigationPct: 45,
      },
    },
    {
      id: 'tech_its_traffic',
      name: 'System Inteligentnego Sterowania Ruchem (ITS Łódź)',
      category: 'traffic_its',
      tier: 1,
      prerequisites: [],
      costPLN: 2_400_000,
      durationDays: 0.25,
      progressDays: 0,
      durationMinutes: 12,
      progressMinutes: 0,
      status: 'available',
      description: 'Integracja sygnalizacji świetlnej MPK z telemetrią budowy. Zielona fala dla autobusów zastępczych i transportu tubingów.',
      benefitsSummary: '+20% średnia płynność ruchu, -40% kosztów objazdów dziennie',
      effects: {
        trafficFlowBonusPct: 20,
      },
    },
    {
      id: 'tech_safety_hyperbaric',
      name: 'Mobilny Kompleks Śluz Hiperbarycznych & BHP',
      category: 'worker_safety',
      tier: 1,
      prerequisites: [],
      costPLN: 3_500_000,
      durationDays: 0.3,
      progressDays: 0,
      durationMinutes: 15,
      progressMinutes: 0,
      status: 'available',
      description: 'Nowoczesny moduł dekompresyjny dla nurków górniczych wymieniających dyski pod ciśnieniem 4 barów.',
      benefitsSummary: '-50% czas serwisu TBM, -35% koszt wymiany dysków',
      effects: {
        maintenanceCostReductionPct: 35,
      },
    },
    {
      id: 'tech_ultrasonic_pest_barrier',
      name: 'Ultradźwiękowe Bariery na Gryzonie (Żubardź)',
      category: 'worker_safety',
      tier: 1,
      prerequisites: [],
      costPLN: 1_400_000,
      durationDays: 0.15,
      progressDays: 0,
      durationMinutes: 8,
      progressMinutes: 0,
      status: 'available',
      description: 'Generatory częstotliwości odstraszającej w kanałach burzowych Żubardzia. Zapobiegają ucieczce szczurów do kamienic podczas drążenia.',
      benefitsSummary: 'Eliminuje ryzyko plag gryzoni na Żubardziu, +10% zaufania lokatorów',
      effects: {
        noiseComplaintMitigationPct: 20,
      },
    },
    {
      id: 'tech_exoskeleton_crew',
      name: 'Egzoszkielety Górnicze & Zautomatyzowane Klucze Tubingowe',
      category: 'worker_safety',
      tier: 1,
      prerequisites: [],
      costPLN: 2_100_000,
      durationDays: 0.2,
      progressDays: 0,
      durationMinutes: 10,
      progressMinutes: 0,
      status: 'available',
      description: 'Wspomaganie siłowe operatorów erektora pierścieni. Przyspiesza skręcanie segmentów betonowych i redukuje urazy załogi.',
      benefitsSummary: '+20% tempo montażu pierścieni, -15% ryzyko przestojów',
      effects: {
        tbmSpeedMultiplier: 1.1,
      },
    },

    // TIER 2 - Zaawansowane Systemy Inżynieryjne (18 - 45 minut)
    {
      id: 'tech_laser_guidance',
      name: 'Autonomiczne Laserowe Prowadzenie TBM (AI Gyro)',
      category: 'tbm_mechanics',
      tier: 2,
      prerequisites: ['tech_diamond_cutters'],
      costPLN: 5_200_000,
      durationDays: 0.5,
      progressDays: 0,
      durationMinutes: 25,
      progressMinutes: 0,
      status: 'locked',
      description: 'Mikrometryczne pozycjonowanie tarczy sprzężone z żyroskopem kwantowym. Perfekcyjna trajektoria pod fundamentami ul. Zielonej.',
      benefitsSummary: '+20% prędkość drążenia, -50% ryzyko uszkodzenia fundamentów',
      effects: {
        tbmSpeedMultiplier: 1.2,
        subsidenceRiskReductionPct: 50,
      },
    },
    {
      id: 'tech_bentonite_recycling',
      name: 'Stacja Wirówkowa Odzysku Bentonitu',
      category: 'tbm_mechanics',
      tier: 2,
      prerequisites: ['tech_polymer_foam'],
      costPLN: 4_100_000,
      durationDays: 0.4,
      progressDays: 0,
      durationMinutes: 20,
      progressMinutes: 0,
      status: 'locked',
      description: 'Wirówki odszlamiające oczyszczające bentonit z urobku i zawracające 85% cieczy wodorozcieńczalnej do komory skrawającej.',
      benefitsSummary: '-25% dobowe koszty operacyjne budowy (-45 tys. PLN/dzień)',
      effects: {
        dailyCostReductionPct: 25,
      },
    },
    {
      id: 'tech_high_pressure_grout',
      name: 'Ciśnieniowa Iniekcja Spoiwa Zaobudowy',
      category: 'tbm_mechanics',
      tier: 2,
      prerequisites: ['tech_diamond_cutters'],
      costPLN: 4_800_000,
      durationDays: 0.7,
      progressDays: 0,
      durationMinutes: 35,
      progressMinutes: 0,
      status: 'locked',
      description: 'Automatyczne wstrzykiwanie szybkowiążącego geopolimeru w pustkę pierścieniową natychmiast za ogonem tarczy TBM.',
      benefitsSummary: '+30% stabilność tunelu, -60% ryzyko zapadlisk nad trasą',
      effects: {
        subsidenceRiskReductionPct: 60,
      },
    },
    {
      id: 'tech_lidar_satellite_sar',
      name: 'Radarowa Interferometria Satelitarna InSAR',
      category: 'geology_scanners',
      tier: 2,
      prerequisites: ['tech_georadar_3d'],
      costPLN: 4_500_000,
      durationDays: 0.6,
      progressDays: 0,
      durationMinutes: 30,
      progressMinutes: 0,
      status: 'locked',
      description: 'Milimetrowy monitoring satelitarny pionowych przemieszczeń kwartałów kamienic w Śródmieściu z odświeżaniem w czasie rzeczywistym.',
      benefitsSummary: 'Wczesne ostrzeganie przed tąpnięciami, +15% zaufania lokatorów',
      effects: {
        subsidenceRiskReductionPct: 35,
      },
    },
    {
      id: 'tech_acoustic_facades',
      name: 'Dźwiękochłonne Ekrany Modułowe Wentylatorni',
      category: 'noise_acoustics',
      tier: 2,
      prerequisites: ['tech_noise_dampers'],
      costPLN: 2_900_000,
      durationDays: 0.35,
      progressDays: 0,
      durationMinutes: 18,
      progressMinutes: 0,
      status: 'locked',
      description: 'Mobilne kurtyny wygłuszające wentylatornie stacji Polesie i szyby technologiczne przy ul. Składowej.',
      benefitsSummary: '-60% hałasu nocnego, +20% zadowolenia mieszkańców',
      effects: {
        noiseComplaintMitigationPct: 60,
      },
    },
    {
      id: 'tech_police_patrol_protocol',
      name: 'Dynamiczny Protokół Posterunków Policji (WRD Łódź)',
      category: 'traffic_its',
      tier: 2,
      prerequisites: ['tech_its_traffic'],
      costPLN: 3_300_000,
      durationDays: 0.45,
      progressDays: 0,
      durationMinutes: 22,
      progressMinutes: 0,
      status: 'locked',
      description: 'Porozumienie z Wydziałem Ruchu Drogowego Policji: stałe posterunki ręcznego kierowania ruchem na newralgicznych węzłach.',
      benefitsSummary: 'Odblokowuje tryb "Posterunek Policji" (płynny ruch bez korków)',
      effects: {
        trafficFlowBonusPct: 30,
      },
    },
    {
      id: 'tech_underpinning_jet_grouting',
      name: 'Głęboki Jet-Grouting Podwalin Kamienic',
      category: 'geology_scanners',
      tier: 2,
      prerequisites: ['tech_georadar_3d'],
      costPLN: 6_000_000,
      durationDays: 0.9,
      progressDays: 0,
      durationMinutes: 45,
      progressMinutes: 0,
      status: 'locked',
      description: 'Formowanie podziemnych kolumn cementogruntowych pod zabytkami przy ul. 1 Maja i Zielonej. Całkowicie zabezpiecza osiadanie.',
      benefitsSummary: '+40% odporność budynków na wibracje TBM',
      effects: {
        subsidenceRiskReductionPct: 40,
      },
    },
    {
      id: 'tech_automated_muck_conveyor',
      name: 'Zamknięty Przenośnik Urobku z Separacją Reliktów',
      category: 'worker_safety',
      tier: 2,
      prerequisites: ['tech_exoskeleton_crew'],
      costPLN: 5_500_000,
      durationDays: 0.8,
      progressDays: 0,
      durationMinutes: 40,
      progressMinutes: 0,
      status: 'locked',
      description: 'Hermetyczny taśmociąg transportujący urobek bezpośrednio na wagony kolejowe z automatycznym separatorem archeologicznym.',
      benefitsSummary: '+15% tempo drążenia, +50% częstotliwość odkrywania kości i artefaktów',
      effects: {
        tbmSpeedMultiplier: 1.15,
        dailyCostReductionPct: 15,
      },
    },
    {
      id: 'tech_smart_detour_telematics',
      name: 'Aplikacja Nawigacyjna dla Łodzian z Omijaniem Placu',
      category: 'traffic_its',
      tier: 2,
      prerequisites: ['tech_its_traffic'],
      costPLN: 3_800_000,
      durationDays: 0.55,
      progressDays: 0,
      durationMinutes: 28,
      progressMinutes: 0,
      status: 'locked',
      description: 'Dedykowana integracja z miejskimi mapami online, dynamicznie kierująca kierowców na trasy omijające wykopaliska.',
      benefitsSummary: '+15% zaufanie kierowców, -30% straty czasu w korkach',
      effects: {
        trafficFlowBonusPct: 25,
      },
    },

    // TIER 3 - Przełomowe Technologie Megaprojektu (60 - 180 minut)
    {
      id: 'tech_sonic_tomography',
      name: 'Sejsmoakustyczna Tomografia Gruntów Głęboka',
      category: 'geology_scanners',
      tier: 3,
      prerequisites: ['tech_lidar_satellite_sar'],
      costPLN: 8_200_000,
      durationDays: 1.5,
      progressDays: 0,
      durationMinutes: 75,
      progressMinutes: 0,
      status: 'locked',
      description: 'Najnowocześniejsze trójwymiarowe obrazowanie falowe warstw geologicznych. Wyklucza jakiekolwiek niespodzianki w Śródmieściu.',
      benefitsSummary: 'Całkowite wyeliminowanie ryzyka awarii na uskokach wodnych',
      effects: {
        subsidenceRiskReductionPct: 60,
      },
    },
    {
      id: 'tech_ground_freezing',
      name: 'Kriogeniczne Mrożenie Gruntu Ciekłym Azotem',
      category: 'geology_scanners',
      tier: 3,
      prerequisites: ['tech_underpinning_jet_grouting'],
      costPLN: 9_500_000,
      durationDays: 1.8,
      progressDays: 0,
      durationMinutes: 90,
      progressMinutes: 0,
      status: 'locked',
      description: 'Zapewnia stabilność płynnych piasków kurzawkowych poprzez zamrożenie górotworu do -30°C przed czołem tarczy.',
      benefitsSummary: 'Pozwala bezpiecznie drążyć w kurzawkach pod ul. Piotrkowską',
      effects: {
        subsidenceRiskReductionPct: 75,
        tbmSpeedMultiplier: 1.15,
      },
    },
    {
      id: 'tech_disaster_contingency_insurance',
      name: 'Polisa Ryzyka Budowlanego & Miejski Fundusz Awaryjny',
      category: 'traffic_its',
      tier: 3,
      prerequisites: ['tech_police_patrol_protocol'],
      costPLN: 10_000_000,
      durationDays: 2.4,
      progressDays: 0,
      durationMinutes: 120,
      progressMinutes: 0,
      status: 'locked',
      description: 'Międzynarodowe konsorcjum ubezpieczeniowe CAR/EAR. Pokrywa 80% strat finansowych w razie nieprzewidzianych katastrof drogowych i zapadlisk.',
      benefitsSummary: '-80% kosztów ewentualnych katastrof drogowych, +20% zaufanie publiczne',
      effects: {
        catastropheRiskReductionPct: 80,
      },
    },
  ];
}

export function createInitialCitizenHelpJobs(): CitizenHelpJob[] {
  return [
    {
      id: 'help_zielona_boardwalk',
      title: 'Podesty i Kładki dla Pieszych na Rozkopanej ul. Zielonej',
      beneficiary: 'Mieszkańcy i Klienci Sklepów na ul. Zielonej',
      location: 'ul. Zielona 6-12',
      category: 'pedestrian_boardwalk',
      description: 'Zbuduj zadaszone, oświetlone kładki nad wykopami technologicznymi, by seniorzy i rodzice z wózkami mogli bezpiecznie dojść do domów i aptek.',
      budgetRewardPLN: 1_200_000,
      reputationBonusPct: 12,
      requiredDays: 2,
      progressDays: 0,
      durationMinutes: 8,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'help_polesie_water_pipe',
      title: 'Awaryjne Przepięcie Magistrali Wodociągowej w Polesiu',
      beneficiary: 'Osiedle Mieszkaniowe przy ul. Ogrodowej',
      location: 'ul. Ogrodowa / Karskiego',
      category: 'utility_reroute',
      description: 'Ekspresowe ułożenie elastycznego bypassu rury wodociągowej Ø300 przed przejściem czoła tarczy Katarzyna pod starym kolektorem.',
      budgetRewardPLN: 2_400_000,
      reputationBonusPct: 15,
      requiredDays: 3,
      progressDays: 0,
      durationMinutes: 12,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'help_gdanska_sinkhole',
      title: 'Udrożnienie Zapadliska i Zabezpieczenie Chodnika na Gdańskiej',
      beneficiary: 'Pasażerowie Linii Tramwajowej i Piesi',
      location: 'ul. Gdańska 44',
      category: 'debris_clearance',
      description: 'Natychmiastowe zasypanie i zabetonowanie 2-metrowego zapadliska pod starym krawężnikiem wywołanego drganiami tarczy.',
      budgetRewardPLN: 1_600_000,
      reputationBonusPct: 10,
      requiredDays: 2,
      progressDays: 0,
      durationMinutes: 9,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'help_wschodnia_cellar_pump',
      title: 'Odpompowanie Podsiąków Wodnych z Piwnic ul. Wschodniej',
      beneficiary: 'Wspólnota Mieszkaniowa ul. Wschodnia 28',
      location: 'ul. Wschodnia 28 / Rewolucji',
      category: 'utility_reroute',
      description: 'Podbicie zwierciadła wód gruntowych zalało piwnice przedwojennych kamienic. Wysłanie motopomp szlamowych i osuszaczy kondensacyjnych.',
      budgetRewardPLN: 1_850_000,
      reputationBonusPct: 14,
      requiredDays: 2,
      progressDays: 0,
      durationMinutes: 7,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'help_piotrkowska_facade_brace',
      title: 'Montaż Ściągów Stalowych Wykuszu na Piotrkowskiej',
      beneficiary: 'Zabytkowa Kamienica Pod Gutenbergiem',
      location: 'ul. Piotrkowska 86',
      category: 'heritage_cellar_salvage',
      description: 'Zabezpieczenie dekoracyjnego wykuszu z piaskowca przed drganiami wywołanymi zbliżaniem się tarczy Katarzyna do przystanku Śródmieście.',
      budgetRewardPLN: 2_900_000,
      reputationBonusPct: 18,
      requiredDays: 3,
      progressDays: 0,
      durationMinutes: 15,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'help_school_sound_damp',
      title: 'Wygłuszenie Akustyczne Szkoły Podstawowej przy ul. Gdańskiej',
      beneficiary: 'Uczniowie i Grono Pedagogiczne SP nr 26',
      location: 'ul. Gdańska 35',
      category: 'pedestrian_boardwalk',
      description: 'Montaż dźwiękoszczelnych kurtyn na oknach klasowych od strony placu manewrowego tubingów, by dzieci mogły normalnie odbywać lekcje.',
      budgetRewardPLN: 1_450_000,
      reputationBonusPct: 16,
      requiredDays: 2,
      progressDays: 0,
      durationMinutes: 10,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'help_gas_conduit_bypass',
      title: 'Ekspresowy Bypass Gazociągu Średniego Ciśnienia',
      beneficiary: 'Polska Spółka Gazownictwa & Mieszkańcy Polesia',
      location: 'ul. Mielczarskiego / Karskiego',
      category: 'utility_reroute',
      description: 'Przełożenie 80-metrowego odcinka rury gazowej poza strefę bezpośredniego oddziaływania czoła tarczy Katarzyna.',
      budgetRewardPLN: 3_200_000,
      reputationBonusPct: 20,
      requiredDays: 4,
      progressDays: 0,
      durationMinutes: 18,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'help_manufaktura_tram_track',
      title: 'Wibroizolacja Torowiska Tramwajowego przy Manufakturze',
      beneficiary: 'MPK Łódź & Tysiące Pasażerów Linii 11',
      location: 'ul. Ogrodowa / Zachodnia',
      category: 'debris_clearance',
      description: 'Wymiana podkładów torowych na maty poliuretanowe tłumiące fale uderzeniowe tarczy Katarzyna przechodzącej pod skrzyżowaniem.',
      budgetRewardPLN: 2_100_000,
      reputationBonusPct: 15,
      requiredDays: 3,
      progressDays: 0,
      durationMinutes: 14,
      progressMinutes: 0,
      status: 'available',
    },
  ];
}

export function createInitialMilestones(): Milestone[] {
  return [
    {
      id: 'm1_polesie_breakthrough',
      title: 'Przebicie do Stacji Łódź Polesie',
      description: 'Dojście tarczy Katarzyna do podziemnej komory przystanku Polesie (przy Manufakturze).',
      requiredMeters: 750,
      rewardPLN: 18_000_000,
      completed: false,
      stationName: 'Łódź Polesie',
    },
    {
      id: 'm2_faustyna_branch_1',
      title: 'Faustyna: Połączenie Łódź Kaliska',
      description: 'Wiercenie jednotorowej nitki łączącej stację Łódź Kaliska z komorą rozjazdową Koziny.',
      requiredMeters: 900,
      rewardPLN: 14_000_000,
      completed: false,
      stationName: 'Łódź Kaliska (Tor 1)',
    },
    {
      id: 'm3_srodmiescie_junction',
      title: 'Przejście pod ul. Zieloną & Stacja Śródmieście',
      description: 'Główna tarcza Katarzyna pokonuje newralgiczny węzeł Śródmieście pod zabytkowymi kamienicami.',
      requiredMeters: 1750,
      rewardPLN: 24_000_000,
      completed: false,
      stationName: 'Łódź Śródmieście',
    },
    {
      id: 'm4_fabryczna_final',
      title: 'Finałowe Połączenie z Łodzią Fabryczną',
      description: 'Zwieńczenie tunelu dwutorowego i wpięcie w podziemną głowicę stacji Łódź Fabryczna!',
      requiredMeters: 2800,
      rewardPLN: 35_000_000,
      completed: false,
      stationName: 'Łódź Fabryczna (Komora Wschodnia)',
    },
  ];
}

export function createInitialStreets(): StreetCorridor[] {
  return [
    {
      id: 'zielona_zachodnia',
      name: 'Węzeł Zielona / Zachodnia / Kościuszki',
      surfaceArea: 'Śródmieście Północ',
      connectedStation: 'Łódź Śródmieście',
      congestionPercent: 42,
      mode: 'normal',
      detourCostPerDay: 15_000,
      commuterSatisfaction: 78,
      riskOfSubsidence: 65,
    },
    {
      id: 'ogrodowa_karskiego',
      name: 'Ul. Ogrodowa / Karskiego (Manufaktura)',
      surfaceArea: 'Polesie / Stare Miasto',
      connectedStation: 'Łódź Polesie',
      congestionPercent: 35,
      mode: 'normal',
      detourCostPerDay: 10_000,
      commuterSatisfaction: 85,
      riskOfSubsidence: 30,
    },
    {
      id: 'gdanska_1maja',
      name: 'Ul. Gdańska / 1 Maja / Mielczarskiego',
      surfaceArea: 'Polesie Wschodnie',
      connectedStation: 'Odcinek Polesie-Śródmieście',
      congestionPercent: 28,
      mode: 'normal',
      detourCostPerDay: 8_000,
      commuterSatisfaction: 82,
      riskOfSubsidence: 75,
    },
    {
      id: 'piotrkowska_glowna',
      name: 'Ul. Piotrkowska (Strefa Deptaku & Przecznice)',
      surfaceArea: 'Zabytkowe Centrum Łodzi',
      connectedStation: 'Północny rejon Fabrycznej',
      congestionPercent: 20,
      mode: 'normal',
      detourCostPerDay: 12_000,
      commuterSatisfaction: 90,
      riskOfSubsidence: 50,
    },
    {
      id: 'kaliska_wlokniarzy',
      name: 'Węzeł Al. Włókniarzy / Łódź Kaliska',
      surfaceArea: 'Kaliska Węzeł Kolejowo-Drogowy',
      connectedStation: 'Łódź Kaliska (Wylot Faustyny)',
      congestionPercent: 48,
      mode: 'normal',
      detourCostPerDay: 18_000,
      commuterSatisfaction: 72,
      riskOfSubsidence: 20,
    },
  ];
}

export function createInitialSideJobs(): SideJob[] {
  return [
    {
      id: 'scan_polesie_boulder',
      title: 'Georadar: Skanowanie Narzutowca w Rejonie Ogrodowej',
      client: 'Instytut Geologii Stosowanej w Łodzi',
      category: 'georadar_scan',
      description: 'Skanowanie 3D podłoża przed czołem tarczy Katarzyna w celu wykrycia polodowcowych głazów narzutowych.',
      rewardPLN: 3_800_000,
      costPLN: 600_000,
      durationDays: 3,
      progressDays: 0,
      durationMinutes: 10,
      progressMinutes: 0,
      status: 'available',
      hazardReductionTarget: 'katarzyna',
    },
    {
      id: 'underpinning_1maja_kamienica',
      title: 'Iniekcja Podbudowy Kamienicy przy ul. 1 Maja',
      client: 'Wojewódzki Konserwator Zabytków w Łodzi',
      category: 'historic_underpinning',
      description: 'Stabilizacja fundamentów 120-letniej ceglanej kamienicy przed przejściem tarczy TBM ciśnieniową iniekcją mikrocementu.',
      rewardPLN: 6_200_000,
      costPLN: 1_200_000,
      durationDays: 4,
      progressDays: 0,
      durationMinutes: 15,
      progressMinutes: 0,
      status: 'available',
      hazardReductionTarget: 'traffic',
    },
    {
      id: 'city_fiber_district_heat',
      title: 'Instalacja Kolektora Światłowodowo-Ciepłowniczego',
      client: 'Urząd Miasta Łodzi (Wydział Infrastruktury)',
      category: 'utility_conduit',
      description: 'Montaż magistrali magistralnej szybkiego internetu i miejskiej sieci ciepłowniczej w ławie serwisowej tunelu.',
      rewardPLN: 8_500_000,
      costPLN: 1_800_000,
      durationDays: 5,
      progressDays: 0,
      durationMinutes: 20,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'archaeological_salvage_vault',
      title: 'Eksploracja XIX-wiecznych Piwnic Składu Sukna',
      client: 'Muzeum Miasta Łodzi & Uniwersytet Łódzki',
      category: 'archaeological_salvage',
      description: 'Bezpieczne odsłonięcie i inwentaryzacja zasypanych piwnic pofabrycznych w rejonie ul. Mielczarskiego przed wejściem tarczy.',
      rewardPLN: 5_400_000,
      costPLN: 900_000,
      durationDays: 3,
      progressDays: 0,
      durationMinutes: 12,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'boulder_hydraulic_split',
      title: 'Kruszenie Głazu Narzutowego w Komorze Koziny',
      client: 'PKP Polskie Linie Kolejowe S.A.',
      category: 'boulder_fracture',
      description: 'Wykorzystanie klinów hydraulicznych do rozłupania 40-tonowego bloku granitu blokującego wlot komory rozjazdowej.',
      rewardPLN: 4_200_000,
      costPLN: 700_000,
      durationDays: 2,
      progressDays: 0,
      durationMinutes: 9,
      progressMinutes: 0,
      status: 'available',
      hazardReductionTarget: 'faustyna',
    },
    {
      id: 'seismic_sensor_network',
      title: 'Montaż Miejskiej Sieci Akcelerometrów na Polesiu',
      client: 'Wydział Budownictwa Politechniki Łódzkiej',
      category: 'georadar_scan',
      description: 'Instalacja 12 bezprzewodowych sejsmometrów na zabytkowych fasadach w celu precyzyjnego pomiaru drgań górotworu.',
      rewardPLN: 3_600_000,
      costPLN: 450_000,
      durationDays: 2,
      progressDays: 0,
      durationMinutes: 8,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'drainage_collector_diversion',
      title: 'Odprowadzenie Wód Podziemnych Dawnej Rzeki Łódki',
      client: 'Zakład Wodociągów i Kanalizacji (ZWiK Łódź)',
      category: 'utility_conduit',
      description: 'Wykonanie odwiertów drenażowych i montaż pomp głębinowych zabezpieczających wykop stacji Polesie przed zalaniem.',
      rewardPLN: 7_500_000,
      costPLN: 1_500_000,
      durationDays: 4,
      progressDays: 0,
      durationMinutes: 16,
      progressMinutes: 0,
      status: 'available',
    },
    {
      id: 'emergency_sinkhole_grouting',
      title: 'Błyskawiczna Iniekcja Geopolimerowa pod Podbudową Drogi',
      client: 'Zarząd Dróg i Transportu w Łodzi (ZDiT)',
      category: 'historic_underpinning',
      description: 'Wzmocnienie podłoża gruntowego pod skrzyżowaniem ul. Gdańskiej i Zielonej za pomocą rozprężnych żywic polimerowych.',
      rewardPLN: 4_800_000,
      costPLN: 800_000,
      durationDays: 2,
      progressDays: 0,
      durationMinutes: 9,
      progressMinutes: 0,
      status: 'available',
      hazardReductionTarget: 'traffic',
    },
  ];
}

export function createInitialDistrictAchievements(): DistrictAchievement[] {
  let savedUnlocked: string[] = [];
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('lodz_tunnel_achievements');
      if (stored) savedUnlocked = JSON.parse(stored);
    } catch {}
  }

  return [
    {
      id: 'baluty',
      districtName: 'Bałuty',
      title: 'Mistrz Bałut: Odporność Famuł',
      description: 'Zabezpiecz robotnicze kamienice i zneutralizuj podziemne zagrożenia na Żubardziu i Bałutach.',
      requirementText: 'Wzmocnij fundamenty min. 5 zabytków i opanuj plagę gryzoni na Żubardziu.',
      unlocked: savedUnlocked.includes('baluty'),
      statBoostLabel: '+5% do odporności kamienic na wstrząsy i osiadanie',
      boostType: 'building_stability',
      boostPercent: 5,
      progressPercent: savedUnlocked.includes('baluty') ? 100 : 0,
      currentProgressText: savedUnlocked.includes('baluty') ? 'Ukończone (Aktywny bonus)' : '0 / 5 wzmocnionych kamienic',
    },
    {
      id: 'srodmiescie',
      districtName: 'Śródmieście',
      title: 'Serce Śródmieścia: Bezkolizyjny Przebój',
      description: 'Przewierć tarcze pod ul. Piotrkowską i aleją Kościuszki bez doprowadzenia do zapadliska drogowego.',
      requirementText: 'Wydrąż ponad 2200 m Katarzyną bez wywołania katastrofy i utrzymując płynność ruchu >= 70%.',
      unlocked: savedUnlocked.includes('srodmiescie'),
      statBoostLabel: '-5% do spowolnień i zatorów komunikacji miejskiej w centrum',
      boostType: 'traffic_congestion',
      boostPercent: 5,
      progressPercent: savedUnlocked.includes('srodmiescie') ? 100 : 6,
      currentProgressText: savedUnlocked.includes('srodmiescie') ? 'Ukończone (Aktywny bonus)' : '140 / 2200 m (Płynność: 79%)',
    },
    {
      id: 'polesie',
      districtName: 'Polesie',
      title: 'Poleski Tytan: Władca Podziemi Kozin',
      description: 'Zainstaluj ponad 650 pierścieni obudowy tubingowej w komorze rozjazdowej Koziny i stacji Polesie.',
      requirementText: 'Zainstaluj łącznie co najmniej 650 pierścieni obudowy tunelu (Katarzyna + Faustyna).',
      unlocked: savedUnlocked.includes('polesie'),
      statBoostLabel: '+5% do prędkości wiercenia TBM (Wydajność skrawania)',
      boostType: 'tbm_speed',
      boostPercent: 5,
      progressPercent: savedUnlocked.includes('polesie') ? 100 : 35,
      currentProgressText: savedUnlocked.includes('polesie') ? 'Ukończone (Aktywny bonus)' : '233 / 650 tubingów',
    },
    {
      id: 'widzew',
      districtName: 'Widzew',
      title: 'Widzewski Logistyk: Mistrz Zaopatrzenia',
      description: 'Zrealizuj zlecenia miejskie i kontrakty infrastruktury pomocniczej dla bazy zaplecza węzła.',
      requirementText: 'Ukończ co najmniej 10 kontraktów budżetowych lub zadań pomocy mieszkańcom.',
      unlocked: savedUnlocked.includes('widzew'),
      statBoostLabel: '+5% do wypłat za wszystkie kontrakty komercyjne i zlecenia',
      boostType: 'contract_payout',
      boostPercent: 5,
      progressPercent: savedUnlocked.includes('widzew') ? 100 : 0,
      currentProgressText: savedUnlocked.includes('widzew') ? 'Ukończone (Aktywny bonus)' : '0 / 10 zleceń',
    },
    {
      id: 'gorna',
      districtName: 'Górna',
      title: 'Gospodarz Górnej: Optymalizacja Przemysłowa',
      description: 'Wprowadź innowacje przemysłowe i utrzymaj wysokie poparcie łodzian w całym mieście.',
      requirementText: 'Zbadaj min. 10 technologii B+R, przetrwaj 30 dni z zaufaniem >= 80% i budżetem >= 15 mln PLN.',
      unlocked: savedUnlocked.includes('gorna'),
      statBoostLabel: '-5% do dziennych kosztów operacyjnych megaprojektu',
      boostType: 'daily_operating_cost',
      boostPercent: 5,
      progressPercent: savedUnlocked.includes('gorna') ? 100 : 10,
      currentProgressText: savedUnlocked.includes('gorna') ? 'Ukończone (Aktywny bonus)' : '0 / 10 badań B+R (Dzień: 1/30)',
    },
  ];
}

export function createInitialComplaints(): CitizenComplaint[] {
  return [
    {
      id: 'c1_mielczarskiego_vibration',
      residentName: 'Pani Halina (emerytowana tkaczka)',
      district: 'Polesie',
      address: 'ul. Mielczarskiego 14 / Zielona',
      issue: '„Od trzech nocy brzęczą kryształy w kredensie i podłoga drży. Tarcza Katarzyna chyba wierci pod moim salonem! Boję się, że tynk spadnie na głowę.”',
      severity: 'high',
      urgencyDaysLeft: 3,
      resolved: false,
      options: [
        {
          label: 'Pakiet Hotelowy & Relokacja',
          description: 'Zapewnij pobyt w hotelu Grand/Puro na czas przejścia czoła tarczy. Pełen spokój mieszkańca.',
          costPLN: 120_000,
          publicTrustChange: +14,
          stabilityBonus: +2,
          delayDays: 0,
          type: 'compensation',
        },
        {
          label: 'Montaż Aktywnych Tłumików Drgań',
          description: 'Załóż czujniki sejsmiczne i poduszki elastomerowe na fundamentach kamienicy.',
          costPLN: 60_000,
          publicTrustChange: +8,
          stabilityBonus: +4,
          delayDays: 0,
          type: 'mitigation_works',
        },
        {
          label: 'Wysłanie Zespołu Diagnostycznego z Certyfikatem',
          description: 'Niezależny audyt wibroakustyczny wykazujący zgodność z normą PN-B-02170.',
          costPLN: 25_000,
          publicTrustChange: +4,
          stabilityBonus: 0,
          delayDays: 0,
          type: 'assessment_team',
        },
      ],
    },
    {
      id: 'c2_zielona_shopkeeper',
      residentName: 'Pan Mariusz (sklep spożywczy i piekarnia)',
      district: 'Śródmieście',
      address: 'ul. Zielona 8',
      issue: '„Przez zwężenie skrzyżowania kurierzy z mąką nie mają jak zaparkować o 6:00 rano, a klienci omijają rozkopaną ulicę!”',
      severity: 'medium',
      urgencyDaysLeft: 4,
      resolved: false,
      options: [
        {
          label: 'Korytarz Nocnych Dostaw & Oznakowanie',
          description: 'Wyznacz strefę rozładunku z dedykowaną przepustką i szyldy kierujące pieszych.',
          costPLN: 45_000,
          publicTrustChange: +10,
          stabilityBonus: 0,
          delayDays: 0,
          type: 'mitigation_works',
        },
        {
          label: 'Ryczałtowa Zapomoga Kupiecka',
          description: 'Wypłać miejską rekompensatę za tymczasowe utrudnienia dojazdowe.',
          costPLN: 90_000,
          publicTrustChange: +12,
          stabilityBonus: 0,
          delayDays: 0,
          type: 'compensation',
        },
        {
          label: 'Wysłanie Inspektora Logistyki na Wizję Lokalną',
          description: 'Inspekcja możliwości reorganizacji miejsc parkingowych na przecznicy.',
          costPLN: 15_000,
          publicTrustChange: +5,
          stabilityBonus: 0,
          delayDays: 0,
          type: 'assessment_team',
        },
      ],
    },
  ];
}

export function createInitialGameState(): GameState {
  let initialShards = 0;
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('lodz_tunnel_golden_shards');
      if (stored) initialShards = parseInt(stored, 10) || 0;
    } catch {}
  }

  const katarzyna: TBMState = {
    id: 'katarzyna',
    name: 'TBM Katarzyna',
    fullName: 'TBM Katarzyna (Duża Tarcza Ø 13,04 m - Tunel Główny Dwutorowy)',
    diameterMeters: 13.04,
    tracks: 'double',
    targetDistanceMeters: 2800,
    currentDistanceMeters: 140,
    status: 'drilling',
    rpm: 2.2,
    thrustPressureBar: 35,
    slurryPressureBar: 2.8,
    targetSlurryBar: 2.8,
    cutterWearPercent: 12,
    slurryChamberIntegrity: 98,
    ringsInstalled: 93,
    soilExtractedTons: 32_500,
    currentStratum: 'sandy_clay',
    stationPassed: ['Komora Startowa Odolanowska'],
    foamInjectionActive: false,
    foamRateLitersMin: 0,
    groutPressureBar: 3.2,
    hyperbaricMode: false,
    torqueMode: 'cruise',
  };

  const faustyna: TBMState = {
    id: 'faustyna',
    name: 'TBM Faustyna',
    fullName: 'TBM Faustyna (Mała Tarcza Ø 8,76 m - Tunel Odgałęźny Jednotorowy)',
    diameterMeters: 8.76,
    tracks: 'single',
    targetDistanceMeters: 1850,
    currentDistanceMeters: 210,
    status: 'drilling',
    rpm: 2.6,
    thrustPressureBar: 30,
    slurryPressureBar: 2.4,
    targetSlurryBar: 2.4,
    cutterWearPercent: 18,
    slurryChamberIntegrity: 99,
    ringsInstalled: 140,
    soilExtractedTons: 22_000,
    currentStratum: 'glacial_gravel',
    stationPassed: ['Komora Długosza'],
    foamInjectionActive: false,
    foamRateLitersMin: 0,
    groutPressureBar: 3.0,
    hyperbaricMode: false,
    torqueMode: 'cruise',
  };

  return {
    status: 'title',
    day: 1,
    maxDays: MAX_DAYS,
    speed: 1,
    gameTimeMinutes: 0,
    budgetPLN: INITIAL_BUDGET_PLN,
    dailyOperatingCostPLN: 265_000,
    publicTrustPercent: 80,
    structuralIntegrityPercent: 96,
    trafficFlowPercent: 79,
    tbmKatarzyna: katarzyna,
    tbmFaustyna: faustyna,
    streets: createInitialStreets(),
    buildings: createInitialBuildings(),
    selectedBuildingId: null,
    complaints: createInitialComplaints(),
    citizenHelpJobs: createInitialCitizenHelpJobs(),
    sideJobs: createInitialSideJobs(),
    techTree: createInitialTechTree(),
    activeEvent: null,
    deferredEvents: [],
    isPlanningMode: false,
    transitionSecondsRemaining: 0,
    roadCatastropheOccurred: false,
    milestones: createInitialMilestones(),
    logs: [
      {
        id: 'log_start',
        day: 1,
        text: 'Wystartowano operację drążenia Łódzkiego Tunelu Średnicowego. Tarcze Katarzyna i Faustyna rozpoczęły cykl głowicowy.',
        type: 'info',
        timestamp: '07:00',
      },
    ],
    totalSideIncomePLN: 0,
    tenementBuildingsProtected: 48,
    completedContractsCount: 0,
    reputationHistory: [{ day: 1, trust: 82 }],
    historicalBonesCollected: 4,
    bonesRequiredForIdentification: BONES_THRESHOLD,
    identifiedPersonsCount: 0,
    activeAnthropologicalBuffs: [],
    pendingIdentificationChoices: null,
    historicalGoldDiscoveredPLN: 0,
    zubardzRatEventCount: 0,
    goldenShieldShards: initialShards,
    districtAchievements: createInitialDistrictAchievements(),
  };
}

export function getTechBonuses(
  techTree: TechUpgrade[],
  activeBuffs: AnthropologicalBuff[] = [],
  districtAchievements: DistrictAchievement[] = []
) {
  const completed = techTree.filter((t) => t.status === 'completed');
  let speedMultiplier = 1.0;
  let cutterWearReductionPct = 0;
  let noiseReductionPct = 0;
  let trafficBonusPct = 0;
  let dailyCostReductionPct = 0;
  let maintenanceCostReductionPct = 0;
  let subsidenceReductionPct = 0;

  completed.forEach((tech) => {
    if (tech.effects.tbmSpeedMultiplier) speedMultiplier *= tech.effects.tbmSpeedMultiplier;
    if (tech.effects.cutterWearReductionPct) cutterWearReductionPct += tech.effects.cutterWearReductionPct;
    if (tech.effects.noiseComplaintMitigationPct) noiseReductionPct += tech.effects.noiseComplaintMitigationPct;
    if (tech.effects.trafficFlowBonusPct) trafficBonusPct += tech.effects.trafficFlowBonusPct;
    if (tech.effects.dailyCostReductionPct) dailyCostReductionPct += tech.effects.dailyCostReductionPct;
    if (tech.effects.maintenanceCostReductionPct) maintenanceCostReductionPct += tech.effects.maintenanceCostReductionPct;
    if (tech.effects.subsidenceRiskReductionPct) subsidenceReductionPct += tech.effects.subsidenceRiskReductionPct;
  });

  // Apply Anthropological Buffs
  activeBuffs.forEach((buff) => {
    if (buff.category === 'cutter_durability') cutterWearReductionPct += 20;
    if (buff.category === 'traffic') trafficBonusPct += 15;
    if (buff.category === 'stability') subsidenceReductionPct += 20;
  });

  // Apply District Achievement Passive Boosts (max 5% each)
  districtAchievements.forEach((ach) => {
    if (!ach.unlocked) return;
    if (ach.boostType === 'tbm_speed') {
      speedMultiplier *= (1 + ach.boostPercent / 100); // +5% speed
    } else if (ach.boostType === 'traffic_congestion') {
      trafficBonusPct += ach.boostPercent; // +5% traffic flow bonus
    } else if (ach.boostType === 'daily_operating_cost') {
      dailyCostReductionPct += ach.boostPercent; // -5% daily costs
    } else if (ach.boostType === 'building_stability') {
      subsidenceReductionPct += ach.boostPercent; // +5% subsidence reduction
    }
  });

  return {
    speedMultiplier,
    cutterWearReductionPct: Math.min(80, cutterWearReductionPct),
    noiseReductionPct: Math.min(80, noiseReductionPct),
    trafficBonusPct: Math.min(45, trafficBonusPct),
    dailyCostReductionPct: Math.min(65, dailyCostReductionPct),
    maintenanceCostReductionPct: Math.min(70, maintenanceCostReductionPct),
    subsidenceReductionPct: Math.min(80, subsidenceReductionPct),
  };
}

// Generate 3 random anthropological buffs when bones threshold is reached
export function generateAnthropologicalBuffOptions(): AnthropologicalBuff[] {
  const pool: AnthropologicalBuff[] = [
    {
      id: 'buff_trust',
      title: 'Błogosławieństwo Pamięci Miasta Łodzi',
      category: 'trust',
      description: 'Uroczysty pochówek z asystą rabinatu i miasta. Łodzianie doceniają szacunek dla historii.',
      iconName: 'HeartHandshake',
      effectLabel: '+15% stałego zaufania mieszkańców',
    },
    {
      id: 'buff_grant',
      title: 'Dotacja Narodowego Instytutu Pamięci & UŁ',
      category: 'budget',
      description: 'Uniwersytecki grant badawczy na kompleksowe badania archeologiczne podziemi Łodzi.',
      iconName: 'Coins',
      effectLabel: '+5.0 mln PLN natychmiastowego grantu',
    },
    {
      id: 'buff_cutter',
      title: 'Spokój Pradawnych Pokładów (Harmonia Górotworu)',
      category: 'cutter_durability',
      description: 'Uspokojenie drgań i lepsze prowadzenie w zabytkowych warstwach.',
      iconName: 'Disc',
      effectLabel: '-20% dobowego zużycia dysków TBM',
    },
    {
      id: 'buff_stability',
      title: 'Pakt Ochrony Zabytkowych Kamienic',
      category: 'stability',
      description: 'Zgoda konserwatorska i miejska piecza nad fundamentami dawnych fabrykantów.',
      iconName: 'Building2',
      effectLabel: '+10% stabilności kamienic i mniejsze osiadanie',
    },
    {
      id: 'buff_traffic',
      title: 'Zielone Korytarze Pamięci MPK',
      category: 'traffic',
      description: 'Zoptymalizowana organizacja transportu i przychylność pasażerów tramwajów.',
      iconName: 'Car',
      effectLabel: '+15% płynności ruchu w centrum Łodzi',
    },
    {
      id: 'buff_speed',
      title: 'Duch Budowniczych Wielkiej Łodzi (Prędkość Drążenia)',
      category: 'cutter_durability',
      description: 'Pamięć o łódzkich pionierach przemysłu i kolei napędza determinację załogi TBM.',
      iconName: 'Gauge',
      effectLabel: '+20% prędkości drążenia tarczy Katarzyna',
    },
  ];

  // Shuffle and pick 3 random parameters
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
}

// Update TBM taking tech and buffs into account
export function updateTBM(
  tbm: TBMState,
  dtDays: number,
  bonuses: ReturnType<typeof getTechBonuses>
): {
  nextTBM: TBMState;
  integrityDelta: number;
  wearDelta: number;
  extractedTons: number;
  bonesDiscovered: number;
  logs: string[];
} {
  const logs: string[] = [];
  let integrityDelta = 0;
  let wearDelta = 0;
  let extractedTons = 0;
  let bonesDiscovered = 0;

  if (tbm.status === 'paused' || tbm.status === 'hazard_halt') {
    return { nextTBM: { ...tbm }, integrityDelta: 0, wearDelta: 0, extractedTons: 0, bonesDiscovered: 0, logs };
  }

  if (tbm.status === 'maintenance') {
    const baseRepairRate = 35;
    const newWear = Math.max(0, tbm.cutterWearPercent - baseRepairRate * dtDays);
    const isDone = newWear <= 0;
    if (isDone) {
      logs.push(`${tbm.name}: Zakończono wymianę dysków skrawających w warunkach hiperbarycznych.`);
    }
    return {
      nextTBM: {
        ...tbm,
        cutterWearPercent: newWear,
        status: isDone ? 'drilling' : 'maintenance',
      },
      integrityDelta: +0.2 * dtDays,
      wearDelta: 0,
      extractedTons: 0,
      bonesDiscovered: 0,
      logs,
    };
  }

  if (tbm.status === 'ring_erection') {
    const newRings = tbm.ringsInstalled + Math.floor(1 * (dtDays / 0.25));
    return {
      nextTBM: {
        ...tbm,
        status: 'drilling',
        ringsInstalled: newRings,
      },
      integrityDelta: +0.1 * dtDays,
      wearDelta: 0,
      extractedTons: 0,
      bonesDiscovered: 0,
      logs,
    };
  }

  // Slurry face pressure balance
  const pressureDiff = tbm.slurryPressureBar - tbm.targetSlurryBar;
  if (Math.abs(pressureDiff) > 0.6) {
    if (pressureDiff < -0.6) {
      let damage = Math.abs(pressureDiff) * 3.5 * dtDays;
      if (bonuses.subsidenceReductionPct > 0) {
        damage *= (100 - bonuses.subsidenceReductionPct) / 100;
      }
      integrityDelta -= damage;
      logs.push(`⚠️ ${tbm.name}: Zbyt niskie ciśnienie bentonitu (${tbm.slurryPressureBar.toFixed(1)} bar)! Ryzyko osiadania gruntu pod kamienicami!`);
    } else {
      let damage = pressureDiff * 2.0 * dtDays;
      integrityDelta -= damage;
      logs.push(`⚠️ ${tbm.name}: Nadciśnienie płuczki w komorze (${tbm.slurryPressureBar.toFixed(1)} bar)! Ryzyko wypchnięcia jezdni na powierzchni!`);
    }
  }

  // Tail Void Grouting Pressure balance behind rings
  if (tbm.groutPressureBar >= 2.8 && tbm.groutPressureBar <= 3.8) {
    integrityDelta += 0.08 * dtDays; // Optimal grouting stabilizes soil under tenements
  } else if (tbm.groutPressureBar < 2.0) {
    integrityDelta -= 0.35 * dtDays; // Inadequate grouting causes void collapse and ground subsidence
    logs.push(`⚠️ ${tbm.name}: Zbyt małe ciśnienie iniekcji spoiwa za obudową (${tbm.groutPressureBar.toFixed(1)} bar)! Pustki za pierścieniami wywołują osiadanie!`);
  }

  // Cutter disc wear calculation
  let stratumHardness = 1.0;
  if (tbm.currentStratum === 'boulder_cluster') stratumHardness = 2.8;
  if (tbm.currentStratum === 'glacial_gravel') stratumHardness = 1.6;
  if (tbm.currentStratum === 'dense_clay') stratumHardness = 1.1;

  let wearRate = (tbm.rpm * 0.4 + tbm.thrustPressureBar * 0.05) * stratumHardness * dtDays;
  if (bonuses.cutterWearReductionPct > 0) {
    wearRate *= (100 - bonuses.cutterWearReductionPct) / 100;
  }

  // Foam conditioning benefit
  if (tbm.foamInjectionActive && tbm.foamRateLitersMin > 0) {
    const foamDiscount = Math.min(0.35, (tbm.foamRateLitersMin / 120) * 0.35);
    wearRate *= (1 - foamDiscount);
  }

  // Torque mode adjustment
  if (tbm.torqueMode === 'high_torque' && (tbm.currentStratum === 'boulder_cluster' || tbm.currentStratum === 'glacial_gravel')) {
    wearRate *= 0.65; // High torque mode fractures boulders with less disc grinding
  }

  wearDelta = wearRate;
  const newWear = Math.min(100, tbm.cutterWearPercent + wearRate);

  if (newWear >= 95 && tbm.cutterWearPercent < 95) {
    logs.push(`🚨 ALARM: Dyski tnące ${tbm.name} są zużyte w ${Math.round(newWear)}%! Natychmiast zaplanuj przestój konserwacyjny!`);
  }

  let baseMetersPerDay = tbm.id === 'katarzyna' ? 14 : 18;
  if (tbm.torqueMode === 'high_torque') baseMetersPerDay *= 0.9;
  if (tbm.foamInjectionActive && tbm.foamRateLitersMin > 30) baseMetersPerDay *= 1.08;

  const distanceAdvance =
    (tbm.thrustPressureBar / 35) *
    (tbm.rpm / 2.5) *
    Math.max(0.2, (100 - newWear * 0.6) / 100) *
    baseMetersPerDay *
    bonuses.speedMultiplier *
    dtDays;
  const newDistance = Math.min(tbm.targetDistanceMeters, tbm.currentDistanceMeters + distanceAdvance);

  extractedTons = distanceAdvance * (tbm.diameterMeters * tbm.diameterMeters * 1.6);

  // Chance of finding historic skeletal remains during drilling under historic city layers
  if (distanceAdvance > 0 && Math.random() < 1.0 * dtDays) {
    bonesDiscovered = Math.floor(Math.random() * 2) + 1;
    logs.push(`🦴 Archeologia: W urobku tarczy ${tbm.name} natrafiono na historyczne szczątki kostne z dawnej Łodzi (+${bonesDiscovered} kości do laboratorium).`);
  }

  const totalRingsNeeded = Math.floor(newDistance / 1.5);
  let nextStatus: TBMState['status'] = tbm.status;
  if (newWear >= 100) {
    nextStatus = 'hazard_halt';
    logs.push(`⛔ STOP: Dyski tarczy ${tbm.name} uległy zniszczeniu na głazie narzutowym!`);
  } else if (totalRingsNeeded > tbm.ringsInstalled + 2) {
    nextStatus = 'ring_erection';
  }

  return {
    nextTBM: {
      ...tbm,
      currentDistanceMeters: Number(newDistance.toFixed(1)),
      cutterWearPercent: Number(newWear.toFixed(1)),
      ringsInstalled: Math.max(tbm.ringsInstalled, totalRingsNeeded),
      soilExtractedTons: Math.round(tbm.soilExtractedTons + extractedTons),
      status: nextStatus,
    },
    integrityDelta,
    wearDelta,
    extractedTons,
    bonesDiscovered,
    logs,
  };
}

export function calculateTrafficImpact(
  streets: StreetCorridor[],
  tbmKatarzynaMeters: number,
  trafficBonusPct: number
): {
  updatedStreets: StreetCorridor[];
  overallTrafficFlow: number;
} {
  let totalFlow = 0;

  const updatedStreets = streets.map((street) => {
    let baseCongestion = 30;
    let satisfaction = 85;
    let collapseRisk = 5;

    if (street.id === 'zielona_zachodnia' && tbmKatarzynaMeters > 1400 && tbmKatarzynaMeters < 2100) {
      baseCongestion += 25;
      collapseRisk += 30;
    }
    if (street.id === 'ogrodowa_karskiego' && tbmKatarzynaMeters > 500 && tbmKatarzynaMeters < 1100) {
      baseCongestion += 20;
      collapseRisk += 20;
    }

    if (street.mode === 'normal') {
      baseCongestion += 10;
      satisfaction = 80;
    } else if (street.mode === 'lane_reduction') {
      baseCongestion += 22;
      satisfaction = 68;
    } else if (street.mode === 'tram_bypass_zlines') {
      baseCongestion -= 8;
      satisfaction = 82;
    } else if (street.mode === 'full_detour') {
      baseCongestion -= 18;
      satisfaction = 58;
      collapseRisk = 0; // Road fully closed, zero traffic hazard
    } else if (street.mode === 'logistics_priority') {
      baseCongestion += 15;
      satisfaction = 70;
    } else if (street.mode === 'police_patrol_detour') {
      baseCongestion = Math.max(8, baseCongestion - 20);
      satisfaction = 88;
      collapseRisk = Math.round(collapseRisk * 0.5);
    } else if (street.mode === 'risky_open_corridor') {
      baseCongestion = Math.max(10, baseCongestion - 10);
      satisfaction = 100; // Citizens thrilled about no road closure
      collapseRisk += 45; // High risk of heavy vehicles triggering a sinkhole over settling soil!
    }

    if (trafficBonusPct > 0) {
      baseCongestion = Math.max(8, baseCongestion - trafficBonusPct * 0.5);
      satisfaction = Math.min(100, satisfaction + 5);
    }

    const finalCongestion = Math.max(8, Math.min(95, baseCongestion));
    const flow = 100 - finalCongestion;
    totalFlow += flow;

    return {
      ...street,
      congestionPercent: Math.round(finalCongestion),
      commuterSatisfaction: Math.round(satisfaction),
      collapseRiskPercent: Math.min(95, collapseRisk),
    };
  });

  const overallTrafficFlow = Math.round(totalFlow / streets.length);
  return { updatedStreets, overallTrafficFlow };
}

// Specific event: Żubardź rats & vermin (max 1 or 2 occurrences in this area)
export function generateZubardzVerminEvent(day: number, iteration: 1 | 2): DynamicEvent {
  if (iteration === 1) {
    return {
      id: `event_zubardz_1_day_${day}_${Math.random().toString(36).substring(2, 6)}`,
      title: 'Inwazja Gryzoni i Robactwa na Żubardziu (Drgania w Starych Kanałach)',
      category: 'urban_vermin',
      location: 'Dzielnica Żubardź / ul. Stolarska / Srebrzyńska',
      description: 'Wibracje generowane przez komorę Koziny i tarczę Faustyna wypłoszyły stada szczurów i prusaków z poniemieckich kanałów i starych piwnic famuł robotniczych. Lokatorzy Żubardzia zgłaszają plagę gryzoni na klatkach schodowych i podwórzach!',
      urgencyDaysLeft: 3,
      resolved: false,
      choices: [
        {
          label: 'Kompleksowa Deratyzacja Sanitarna i Uszczelnienie Kanałów',
          description: 'Wysyła miejskie brygady DDD ze specjalistycznymi preparatami i uszczelnia włazy betonem polimerowym.',
          costPLN: 450_000,
          delayDays: 0,
          publicTrustChange: +12,
          structuralIntegrityChange: 0,
          cutterWearChange: 0,
          logFeedback: 'Specjalistyczna deratyzacja zlikwidowała plagę na Żubardziu. Mieszkańcy dziękują za szybką reakcję.',
        },
        {
          label: 'Instalacja Barier Ultradźwiękowych i Pułapek Ekologicznych',
          description: 'Rozstawienie urządzeń emitujących fale odstraszające wokół terenu budowy.',
          costPLN: 180_000,
          delayDays: 0,
          publicTrustChange: +5,
          structuralIntegrityChange: 0,
          cutterWearChange: 0,
          logFeedback: 'Bariery dźwiękowe ograniczyły migrację szczurów, lecz część piwnic wciąż wymaga uwagi.',
        },
        {
          label: 'Odmowa Interwencji: Prace Prowadzone w Granicach Prawa',
          description: 'Uznaje problem za sprawę zarządców prywatnych kamienic bez angażowania budżetu tunelu.',
          costPLN: 0,
          delayDays: 0,
          publicTrustChange: -22,
          structuralIntegrityChange: 0,
          cutterWearChange: 0,
          logFeedback: 'Mieszkańcy Żubardzia zorganizowali pikietę pod biurem budowy! Spadek poparcia dla inwestycji.',
        },
      ],
    };
  }

  return {
    id: `event_zubardz_2_day_${day}_${Math.random().toString(36).substring(2, 6)}`,
    title: 'Drugi Nawrót Gryzoni na Żubardziu: Głębokie Kolektory Burzowe',
    category: 'urban_vermin',
    location: 'Dzielnica Żubardź / ul. Odolanowska / Koziny',
    description: 'Dalsze drążenie jednotorowego tunelu przez tarczę Faustyna naruszyło starą sieć ceglanych kolektorów. Kolejna fala szczurów i insektów próbuje przedostać się do fundamentów domów. Mieszkańcy żądają ostatecznego rozwiązania problemu!',
    urgencyDaysLeft: 3,
    resolved: false,
    choices: [
      {
        label: 'Generalne Zaczopowanie Starej Sieci i Gazowanie Podziemne',
        description: 'Zalanie opuszczonych poniemieckich kanałów pianą poliuretanową i pełna deratyzacja.',
        costPLN: 650_000,
        delayDays: 0,
        publicTrustChange: +15,
        structuralIntegrityChange: +1,
        cutterWearChange: 0,
        logFeedback: 'Stare kanały zostały hermetycznie odcięte. Żubardź jest ostatecznie wolny od gryzoni!',
      },
      {
        label: 'Wsparcie Mieszkańców Zestawami Deratyzacyjnymi i Pułapkami',
        description: 'Przekazanie bezpłatnych środków biobójczych komitetom lokatorskim.',
        costPLN: 220_000,
        delayDays: 0,
        publicTrustChange: +6,
        structuralIntegrityChange: 0,
        cutterWearChange: 0,
        logFeedback: 'Mieszkańcy docenili wsparcie materiałowe, a sytuacja w piwnicach uległa uspokojeniu.',
      },
      {
        label: 'Przeczekanie: TBM wkrótce opuści rejon Żubardzia',
        description: 'Nie podejmuje działań, licząc że czoło tarczy minie krytyczny kwartał ulic.',
        costPLN: 0,
        delayDays: 0,
        publicTrustChange: -25,
        structuralIntegrityChange: -1,
        cutterWearChange: 0,
        logFeedback: 'Skrajne oburzenie mieszkańców Żubardzia i interwencja sanepidu!',
      },
    ],
  };
}

// Specific event: Historic Jewish Gold & Skeletal Remains Discovery in the Center of Łódź
export function generateJewishGoldDiscoveryEvent(day: number): DynamicEvent {
  return {
    id: `event_gold_day_${day}_${Math.random().toString(36).substring(2, 6)}`,
    title: 'Odkrycie Złotego Skarbu Kupieckiego & Szczątków Dawnej Łodzi',
    category: 'historical_discovery',
    location: 'Śródmieście, pod zbiegiem ul. Północnej i Zielonej (dawny rejon getta)',
    description: 'Operatorzy podajnika urobku natrafili na zapadniętą skrytkę w ceglanej posadzce: metalową skrzynię zawierającą 400 złotych monet carskich i biżuterię z lat 30./40. XX w., a także historyczne szczątki ofiar wojny. Odkrycie wywołało poruszenie konserwatora i mediów!',
    urgencyDaysLeft: 3,
    resolved: false,
    choices: [
      {
        label: 'Przekazanie do Skarbu Państwa i Muzeum Miasta Łodzi (Złota Dotacja)',
        description: 'Oficjalne zgłoszenie znaleziska. Ministerstwo i Konserwator wypłacają 15% premii znalazczej do budżetu budowy.',
        costPLN: 0,
        delayDays: 1,
        publicTrustChange: +16,
        structuralIntegrityChange: +2,
        cutterWearChange: 0,
        goldFoundPLN: 14_000_000,
        bonesFound: 4,
        logFeedback: 'Legalne przekazanie skarbu zasiliło budżet kwotą +14 mln PLN! Konserwator przekazał 4 kości do identyfikacji.',
      },
      {
        label: 'Aukcja Numizmatyczna dla Ratowania Harmonogramu Budowy',
        description: 'Za zgodą Wojewody monety trafiają na natychmiastową aukcję inwestycyjną na dokończenie stacji Śródmieście.',
        costPLN: 0,
        delayDays: 0,
        publicTrustChange: +4,
        structuralIntegrityChange: 0,
        cutterWearChange: 0,
        goldFoundPLN: 20_000_000,
        bonesFound: 2,
        logFeedback: 'Aukcja zasiliła konto projektu astronomiczną kwotą +20 mln PLN, przyspieszając prace!',
      },
      {
        label: 'Powołanie Funduszu Pamięci & Godny Pochówek na Cmentarzu Żydowskim',
        description: 'Część kosztów przeznaczona na mauzoleum i badania antropologiczne UŁ.',
        costPLN: 500_000,
        delayDays: 1,
        publicTrustChange: +24,
        structuralIntegrityChange: +4,
        cutterWearChange: 0,
        goldFoundPLN: 8_000_000,
        bonesFound: 6,
        logFeedback: 'Światowe media chwalą Łódź za szacunek dla historii. Budżet zyskał +8 mln PLN, a laboratorium +6 kości.',
      },
    ],
  };
}

// Generate random dynamic events
export function generateRandomEvent(day: number, currentZubardzCount: number): DynamicEvent {
  // If in early-mid stages and Zubardz count < 2, can pick Zubardz event
  const canSpawnZubardz = currentZubardzCount < 2;

  const eventGenerators: (() => DynamicEvent)[] = [];

  if (canSpawnZubardz) {
    eventGenerators.push(() => generateZubardzVerminEvent(day, (currentZubardzCount + 1) as 1 | 2));
  }

  // Gold and historical treasure discovery in the center of Łódź
  eventGenerators.push(() => generateJewishGoldDiscoveryEvent(day));

  // Geological boulder event
  eventGenerators.push(() => ({
    id: `event_boulder_${day}_${Math.random().toString(36).substring(2, 7)}`,
    title: 'Polodowcowy Głaz Narzutowy „Górnik” (Granit 35 Ton)',
    category: 'geological_surprise',
    location: 'Pod skrzyżowaniem ul. Ogrodowa / Karskiego (Rejon Polesie)',
    description: 'Geolodzy wykryli potężny blok twardego granitu skandynawskiego bezpośrednio w osi drążenia tarczy Katarzyna.',
    urgencyDaysLeft: 3,
    resolved: false,
    choices: [
      {
        label: 'Prewencyjne Wiercenie Rdzeniowe & Rozsadzanie Hydrauliczne',
        description: 'Wysyła zespół z głowicą diamentową, rozkruszając głaz na kawałki.',
        costPLN: 900_000,
        delayDays: 1,
        publicTrustChange: +5,
        structuralIntegrityChange: 0,
        cutterWearChange: 0,
        bonesFound: 1,
        logFeedback: 'Głaz został skutecznie skruszony bez uszkodzenia głowicy TBM.',
      },
      {
        label: 'Wiercenie Siłowe z Maksymalnym Naciskiem',
        description: 'Zwiększa nacisk siłowników do oporu i próbuje przetrzeć się przez granit.',
        costPLN: 150_000,
        delayDays: 0,
        publicTrustChange: -4,
        structuralIntegrityChange: -2,
        cutterWearChange: +35,
        logFeedback: 'Tarcza pokonała głaz, ale dyski tnące uległy silnemu starciu (+35% zużycia)!',
      },
    ],
  }));

  const pickedGenerator = eventGenerators[Math.floor(Math.random() * eventGenerators.length)];
  return pickedGenerator();
}

// Tick simulation step
export function advanceSimulationStep(state: GameState, dtDays: number): GameState {
  if (state.status !== 'playing') {
    return state;
  }

  const nextDay = state.day + dtDays;
  const newLogs: GameState['logs'] = [...state.logs];

  const addLog = (text: string, type: 'info' | 'warning' | 'success' | 'danger') => {
    newLogs.unshift({
      id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      day: Math.floor(nextDay),
      text,
      type,
      timestamp: `${String(8 + Math.floor((nextDay % 1) * 12)).padStart(2, '0')}:00`,
    });
    if (newLogs.length > 50) newLogs.pop();
  };

  const dtGameMinutes = (dtDays / 0.04) * 0.15;
  const nextGameTimeMinutes = (state.gameTimeMinutes || 0) + dtGameMinutes;

  // 1-minute Transition time countdown if coming from planning mode
  let newTransitionSeconds = state.transitionSecondsRemaining || 0;
  if (newTransitionSeconds > 0) {
    newTransitionSeconds = Math.max(0, newTransitionSeconds - (dtGameMinutes * 60));
  }

  const techBonuses = getTechBonuses(state.techTree, state.activeAnthropologicalBuffs, state.districtAchievements);

  // 1. Advance Tech Tree research (Scaled to minutes)
  const updatedTechTree = state.techTree.map((tech) => {
    if (tech.status !== 'researching') return tech;
    const newProgressMin = (tech.progressMinutes || 0) + dtGameMinutes;
    const isCompleted = newProgressMin >= tech.durationMinutes;

    if (isCompleted) {
      addLog(`🔬 ODKRYCIE B+R: Ukończono badania nad technologią "${tech.name}"! Korzyści: ${tech.benefitsSummary}.`, 'success');
      return {
        ...tech,
        progressMinutes: tech.durationMinutes,
        progressDays: tech.durationDays,
        status: 'completed' as const,
      };
    }
    return {
      ...tech,
      progressMinutes: Number(newProgressMin.toFixed(2)),
      progressDays: Number((tech.progressDays + dtDays).toFixed(2)),
    };
  });

  // Unlock higher tiers
  const fullyUnlockedTechTree = updatedTechTree.map((tech) => {
    if (tech.status === 'locked') {
      const allPrereqsMet = tech.prerequisites.every((reqId) =>
        updatedTechTree.some((t) => t.id === reqId && t.status === 'completed')
      );
      if (allPrereqsMet) {
        addLog(`💡 Odblokowano nową technologię do badań: "${tech.name}".`, 'info');
        return { ...tech, status: 'available' as const };
      }
    }
    return tech;
  });

  // 1.5. Progress Deferred Events (10-minute game-time limit, +10% penalty per minute deferred)
  let forcedEventFromDeferred: DynamicEvent | null = null;
  const updatedDeferredEvents: typeof state.deferredEvents = [];

  state.deferredEvents.forEach((item) => {
    const nextLeft = item.deferredMinutesLeft - dtGameMinutes;
    const nextDeferred = item.minutesDeferred + dtGameMinutes;

    if (nextLeft <= 0) {
      addLog(`🚨 ALARM: Czas na odłożony incydent "${item.event.title}" upłynął (10 min zwłoki)! Kary osiągnęły maksimum (+100%)!`, 'danger');
      if (!forcedEventFromDeferred) {
        forcedEventFromDeferred = item.event;
      }
    } else {
      updatedDeferredEvents.push({
        ...item,
        deferredMinutesLeft: Number(nextLeft.toFixed(2)),
        minutesDeferred: Number(nextDeferred.toFixed(2)),
      });
    }
  });

  // 2. Advance TBMs & Bones
  const katarzynaResult = updateTBM(state.tbmKatarzyna, dtDays, techBonuses);
  katarzynaResult.logs.forEach((log) => addLog(log, log.includes('⚠️') || log.includes('🚨') ? 'warning' : 'info'));

  const faustynaResult = updateTBM(state.tbmFaustyna, dtDays, techBonuses);
  faustynaResult.logs.forEach((log) => addLog(log, log.includes('⚠️') || log.includes('🚨') ? 'warning' : 'info'));

  let newBonesCollected = state.historicalBonesCollected + katarzynaResult.bonesDiscovered + faustynaResult.bonesDiscovered;

  // Prompt for anthropological identification only when crossing the threshold
  const wasBelowThreshold = state.historicalBonesCollected < state.bonesRequiredForIdentification;
  let newPendingChoices = state.pendingIdentificationChoices;
  if (wasBelowThreshold && newBonesCollected >= state.bonesRequiredForIdentification && !newPendingChoices) {
    newPendingChoices = generateAnthropologicalBuffOptions();
    addLog(`🏛️ ARCHIVES & LAB: Zgromadzono ${newBonesCollected} kości historycznych! Laboratorium antropologiczne UŁ gotowe do pełnej identyfikacji szczątków. Kliknij przycisk w nagłówku, aby wybrać wzmocnienie!`, 'success');
  }

  const totalIntegrityDelta = katarzynaResult.integrityDelta + faustynaResult.integrityDelta;
  const newIntegrity = Math.max(0, Math.min(100, state.structuralIntegrityPercent + totalIntegrityDelta));

  // 3. Traffic simulation
  const { updatedStreets, overallTrafficFlow } = calculateTrafficImpact(
    state.streets,
    katarzynaResult.nextTBM.currentDistanceMeters,
    techBonuses.trafficBonusPct
  );

  // Check for road catastrophe on risky open corridors
  let roadCatastropheOccurred = state.roadCatastropheOccurred || false;
  let catastropheEvent: DynamicEvent | null = null;
  if (!roadCatastropheOccurred && !forcedEventFromDeferred && !state.activeEvent) {
    const riskyCorridor = updatedStreets.find(s => s.mode === 'risky_open_corridor' && (s.collapseRiskPercent || 0) > 40);
    if (riskyCorridor && Math.random() < 0.08 * dtDays) {
      roadCatastropheOccurred = true;
      catastropheEvent = {
        id: `catastrophe_sinkhole_${Date.now()}`,
        title: `Zapadlisko Drogowe & Zawał Podbudowy: ${riskyCorridor.name}`,
        category: 'external_factor',
        location: `${riskyCorridor.name} (Strefa Drążenia TBM)`,
        description: `Decyzja o specjalnym niezablokowaniu ulicy i utrzymaniu ciężkiego ruchu nad drążonym tunelem doprowadziła do osunięcia się nawodnionej podbudowy! W jezdni powstał 4-metrowy krater, a ruch miejski został całkowicie sparaliżowany!`,
        urgencyDaysLeft: 2,
        resolved: false,
        choices: [
          {
            label: 'Ekspresowa Iniekcja Żywic Geopolimerowych i Płyty Stalowe',
            description: 'Błyskawiczne utwardzenie gruntu i ułożenie ciężkich płyt stalowych nad lejem.',
            costPLN: 1_200_000,
            delayDays: 1,
            publicTrustChange: -5,
            structuralIntegrityChange: +4,
            cutterWearChange: 0,
            logFeedback: 'Zapadlisko ustabilizowano geopolimerem w 24 godziny.',
          },
          {
            label: 'Uruchomienie Polisy Ubezpieczeniowej Ryzyka Budowlanego (CAR/EAR)',
            description: 'Pokrycie kosztów likwidacji szkody z funduszu ubezpieczeniowego megaprojektu.',
            costPLN: 250_000,
            delayDays: 1,
            publicTrustChange: +5,
            structuralIntegrityChange: +2,
            cutterWearChange: 0,
            logFeedback: 'Ubezpieczyciel wypłacił odszkodowanie i sfinansował naprawę drogi.',
          },
          {
            label: 'Zamknięcie Odcinka i Przekierowanie na Objazdy MPK',
            description: 'Oficjalne przyznanie się do błędu i wprowadzenie pełnego objazdu.',
            costPLN: 400_000,
            delayDays: 2,
            publicTrustChange: -18,
            structuralIntegrityChange: 0,
            cutterWearChange: 0,
            logFeedback: 'Decyzja wywołała oburzenie mieszkańców i wielogodzinne korki w centrum.',
          },
        ],
      };
      addLog(`🚨 KATASTROFA DROGOWA: Zapadlisko jezdni na ${riskyCorridor.name} w wyniku niezablokowania drogi!`, 'danger');
    }
  }

  // Operating costs with tech discount
  const baseDetourCosts = updatedStreets.reduce((sum, s) => sum + (s.mode !== 'normal' ? s.detourCostPerDay : 0), 0);
  let effectiveDailyOp = state.dailyOperatingCostPLN;
  if (techBonuses.dailyCostReductionPct > 0) {
    effectiveDailyOp *= (100 - techBonuses.dailyCostReductionPct) / 100;
  }
  const totalDailyBurn = (effectiveDailyOp + baseDetourCosts) * dtDays;
  let newBudget = state.budgetPLN - totalDailyBurn;

  // 4. Progress active Side Jobs (Scaled to minutes like B+R)
  let sideIncomeThisTick = 0;
  let newlyFinishedContractsCount = 0;
  const widzewPayoutMultiplier = state.districtAchievements.some((a) => a.id === 'widzew' && a.unlocked) ? 1.05 : 1.0;

  const updatedSideJobs = state.sideJobs.map((job) => {
    if (job.status !== 'in_progress') return job;
    const newProgressMin = (job.progressMinutes || 0) + dtGameMinutes;
    if (newProgressMin >= job.durationMinutes) {
      const finalReward = Math.round(job.rewardPLN * widzewPayoutMultiplier);
      sideIncomeThisTick += finalReward;
      newlyFinishedContractsCount += 1;
      const widzewTag = widzewPayoutMultiplier > 1 ? ' (+5% bonus Widzew)' : '';
      addLog(`💰 Sukces: Ukończono kontrakt "${job.title}". Wpłynęło +${(finalReward / 1_000_000).toFixed(2)} mln PLN${widzewTag}!`, 'success');
      return {
        ...job,
        progressMinutes: job.durationMinutes,
        progressDays: job.durationDays,
        status: 'completed' as const,
      };
    }
    return {
      ...job,
      progressMinutes: Number(newProgressMin.toFixed(2)),
      progressDays: Number((job.progressDays + dtDays).toFixed(2)),
    };
  });
  newBudget += sideIncomeThisTick;

  // 5. Progress active Citizen Help Jobs (Scaled to minutes like B+R)
  let helpRewardIncome = 0;
  let trustFromHelp = 0;
  const updatedHelpJobs = state.citizenHelpJobs.map((job) => {
    if (job.status !== 'in_progress') return job;
    const newProgMin = (job.progressMinutes || 0) + dtGameMinutes;
    if (newProgMin >= job.durationMinutes) {
      const finalReward = Math.round(job.budgetRewardPLN * widzewPayoutMultiplier);
      helpRewardIncome += finalReward;
      trustFromHelp += job.reputationBonusPct;
      newlyFinishedContractsCount += 1;
      const widzewTag = widzewPayoutMultiplier > 1 ? ' (+5% bonus Widzew)' : '';
      addLog(`🤝 Sukces: Ukończono pomoc dla mieszkańców "${job.title}"! Nagroda: +${(finalReward / 1_000_000).toFixed(2)} mln PLN${widzewTag}, +${job.reputationBonusPct}% zaufania!`, 'success');
      return {
        ...job,
        progressMinutes: job.durationMinutes,
        progressDays: job.requiredDays,
        status: 'completed' as const,
      };
    }
    return {
      ...job,
      progressMinutes: Number(newProgMin.toFixed(2)),
      progressDays: Number((job.progressDays + dtDays).toFixed(2)),
    };
  });
  newBudget += helpRewardIncome;

  const totalCompletedContracts = (state.completedContractsCount || 0) + newlyFinishedContractsCount;

  // 6. Citizen complaints urgency
  let trustDelta = trustFromHelp;
  const updatedComplaints = state.complaints.map((c) => {
    if (c.resolved) return c;
    const newDaysLeft = c.urgencyDaysLeft - dtDays;
    if (newDaysLeft <= 0) {
      let penalty = c.severity === 'critical' ? 15 : c.severity === 'high' ? 8 : 4;
      if (techBonuses.noiseReductionPct > 0) {
        penalty = Math.round(penalty * ((100 - techBonuses.noiseReductionPct) / 100));
      }
      trustDelta -= penalty;
      addLog(`🚨 Niezadowolenie: Skarga obywatelska (${c.residentName}) przedawniła się bez reakcji!`, 'danger');
      return {
        ...c,
        urgencyDaysLeft: 0,
        resolved: true,
      };
    }
    return {
      ...c,
      urgencyDaysLeft: Number(newDaysLeft.toFixed(1)),
    };
  });

  let newTrust = Math.max(0, Math.min(100, state.publicTrustPercent + trustDelta));

  // 7. Check milestones
  let totalMilestoneRewards = 0;
  const updatedMilestones = state.milestones.map((m) => {
    if (m.completed) return m;
    const achieved =
      (m.id === 'm2_faustyna_branch_1' && faustynaResult.nextTBM.currentDistanceMeters >= m.requiredMeters) ||
      (m.id !== 'm2_faustyna_branch_1' && katarzynaResult.nextTBM.currentDistanceMeters >= m.requiredMeters);

    if (achieved) {
      totalMilestoneRewards += m.rewardPLN;
      addLog(`🏆 KAMIEŃ MILOWY: ${m.title}! Przebicie do ${m.stationName}. Wypłata transzy funduszy unijnych: +${(m.rewardPLN / 1_000_000).toFixed(1)} mln PLN!`, 'success');
      return {
        ...m,
        completed: true,
      };
    }
    return m;
  });
  newBudget += totalMilestoneRewards;

  // 8. Dynamic Event Trigger
  let currentEvent = forcedEventFromDeferred || catastropheEvent || state.activeEvent;
  if (!currentEvent && Math.floor(nextDay) > Math.floor(state.day)) {
    const faustynaDist = faustynaResult.nextTBM.currentDistanceMeters;
    const katarzynaDist = katarzynaResult.nextTBM.currentDistanceMeters;

    // Żubardź vermin events (max 1 or 2 occurrences in this area)
    if (faustynaDist >= 120 && state.zubardzRatEventCount === 0) {
      currentEvent = generateZubardzVerminEvent(Math.floor(nextDay), 1);
      addLog(`⚡ WYDARZENIE SPECJALNE: ${currentEvent.title}!`, 'warning');
    } else if (faustynaDist >= 450 && state.zubardzRatEventCount === 1) {
      currentEvent = generateZubardzVerminEvent(Math.floor(nextDay), 2);
      addLog(`⚡ WYDARZENIE SPECJALNE: ${currentEvent.title}!`, 'warning');
    } else if (katarzynaDist >= 1450 && state.historicalGoldDiscoveredPLN === 0) {
      // Historical Jewish gold cache & relics in the Center of Łódź
      currentEvent = generateJewishGoldDiscoveryEvent(Math.floor(nextDay));
      addLog(`⚡ WYDARZENIE SPECJALNE: ${currentEvent.title}!`, 'warning');
    } else if (Math.floor(nextDay) % 8 === 0 && Math.random() < 0.35) {
      currentEvent = generateRandomEvent(Math.floor(nextDay), state.zubardzRatEventCount);
      addLog(`⚡ WYDARZENIE SPECJALNE: ${currentEvent.title}!`, 'warning');
    }
  }

  // 9. District Achievements Evaluation (5 official districts of Łódź, max 5% boost each)
  const totalRingsInstalled = katarzynaResult.nextTBM.ringsInstalled + faustynaResult.nextTBM.ringsInstalled;
  const completedTechCount = fullyUnlockedTechTree.filter((t) => t.status === 'completed').length;
  const katarzynaCurrentDist = katarzynaResult.nextTBM.currentDistanceMeters;

  let achievementJustUnlocked = false;
  const newlyUpdatedAchievements = state.districtAchievements.map((ach) => {
    if (ach.unlocked) return ach;

    let unlocked = false;
    let progressPercent = 0;
    let currentProgressText = '';

    switch (ach.id) {
      case 'baluty': {
        const reinforcedCount = state.buildings.filter((b) => b.underpinningReinforced).length;
        const verminHandled = state.zubardzRatEventCount >= 1;
        unlocked = verminHandled && reinforcedCount >= 5;
        const sub1 = Math.min(5, reinforcedCount) / 5;
        const sub2 = verminHandled ? 1 : 0;
        progressPercent = Math.min(100, Math.round((sub1 * 0.7 + sub2 * 0.3) * 100));
        currentProgressText = `${reinforcedCount} / 5 kamienic, gryzonie: ${verminHandled ? 'zneutralizowane' : 'oczekiwanie'}`;
        break;
      }
      case 'srodmiescie': {
        unlocked = katarzynaCurrentDist >= 2200 && !roadCatastropheOccurred && overallTrafficFlow >= 70;
        const distPct = Math.min(1, katarzynaCurrentDist / 2200);
        const flowPct = overallTrafficFlow >= 70 ? 1 : overallTrafficFlow / 70;
        progressPercent = Math.min(100, Math.round((distPct * 0.7 + flowPct * 0.3) * 100));
        currentProgressText = `${Math.floor(katarzynaCurrentDist)} / 2200 m (Płynność: ${overallTrafficFlow}%${roadCatastropheOccurred ? ', zapadlisko!' : ''})`;
        break;
      }
      case 'polesie': {
        unlocked = totalRingsInstalled >= 650;
        progressPercent = Math.min(100, Math.round((totalRingsInstalled / 650) * 100));
        currentProgressText = `${totalRingsInstalled} / 650 pierścieni`;
        break;
      }
      case 'widzew': {
        unlocked = totalCompletedContracts >= 10;
        progressPercent = Math.min(100, Math.round((totalCompletedContracts / 10) * 100));
        currentProgressText = `${totalCompletedContracts} / 10 zleceń`;
        break;
      }
      case 'gorna': {
        unlocked = completedTechCount >= 10 && nextDay >= 30 && newTrust >= 80 && newBudget >= 15_000_000;
        const techPart = Math.min(10, completedTechCount) / 10;
        const dayPart = Math.min(30, nextDay) / 30;
        const trustPart = newTrust >= 80 ? 1 : newTrust / 80;
        progressPercent = Math.min(100, Math.round((techPart * 0.4 + dayPart * 0.3 + trustPart * 0.3) * 100));
        currentProgressText = `${completedTechCount}/10 B+R, Dzień ${Math.floor(nextDay)}/30, Zaufanie: ${Math.round(newTrust)}%`;
        break;
      }
    }

    if (unlocked) {
      achievementJustUnlocked = true;
      addLog(`🏅 ODBLOKOWANO OSIĄGNIĘCIE: "${ach.title}" (${ach.districtName})! Aktywowano stały pasywny bonus: ${ach.statBoostLabel}!`, 'success');
      return {
        ...ach,
        unlocked: true,
        unlockedAtDay: Math.floor(nextDay),
        progressPercent: 100,
        currentProgressText: 'Ukończone (Aktywny bonus)',
      };
    }

    return {
      ...ach,
      progressPercent,
      currentProgressText,
    };
  });

  if (achievementJustUnlocked && typeof window !== 'undefined') {
    try {
      const unlockedIds = newlyUpdatedAchievements.filter((a) => a.unlocked).map((a) => a.id);
      localStorage.setItem('lodz_tunnel_achievements', JSON.stringify(unlockedIds));
    } catch {}
  }

  // 10. Reputation history tracking
  const repHistory = [...state.reputationHistory];
  if (Math.floor(nextDay) > Math.floor(state.day)) {
    repHistory.push({ day: Math.floor(nextDay), trust: Math.round(newTrust) });
    if (repHistory.length > 30) repHistory.shift();
  }

  // 11. Win/Loss evaluation
  // Goal: dig the whole tunnel AND do not end in the negative with budget
  let finalStatus: GameState['status'] = state.status;
  let gameOverReason: GameOverReason | undefined = undefined;

  const allMilestonesDone = updatedMilestones.every((m) => m.completed);
  const katarzynaDone = katarzynaResult.nextTBM.currentDistanceMeters >= katarzynaResult.nextTBM.targetDistanceMeters;
  const faustynaDone = faustynaResult.nextTBM.currentDistanceMeters >= faustynaResult.nextTBM.targetDistanceMeters;
  const allTunnelsCompleted = (katarzynaDone && faustynaDone) || allMilestonesDone;

  if (allTunnelsCompleted && newBudget >= 0 && newIntegrity > 0) {
    finalStatus = 'gameover';
    gameOverReason = 'victory';
    addLog('🎉 WIELKIE ZWYCIĘSTWO: Cały tunel pod Łodzią wykopany i budżet na plusie! Zdobywasz Złoty Kawałek Tarczy!', 'success');
  } else if (newBudget < 0) {
    finalStatus = 'gameover';
    gameOverReason = 'bankruptcy';
    addLog('❌ BANKRUCTWO: Budżet na minusie! Nie udało się zrealizować budowy tunelu w ramach budżetu.', 'danger');
  } else if (newIntegrity <= 5) {
    finalStatus = 'gameover';
    gameOverReason = 'building_collapse';
    addLog('❌ KATASTROFA BUDOWLANA: Nadmierne osiadanie gruntu spowodowało uszkodzenie zabytkowych kamienic w Śródmieściu!', 'danger');
  } else if (newTrust <= 5) {
    finalStatus = 'gameover';
    gameOverReason = 'public_revolt';
    addLog('❌ BUNT MIESZKAŃCÓW: Masowe protesty i blokada placów budowy w Łodzi doprowadziły do wypowiedzenia kontraktu!', 'danger');
  } else if (nextDay > state.maxDays) {
    finalStatus = 'gameover';
    gameOverReason = 'deadline_missed';
    addLog('❌ PRZEKROCZONY TERMIN: Upłynął unijny termin rozliczenia dotacji dla Łódzkiego Węzła Kolejowego.', 'danger');
  }

  return {
    ...state,
    status: finalStatus,
    gameOverReason,
    day: Number(nextDay.toFixed(2)),
    budgetPLN: Math.round(newBudget),
    publicTrustPercent: Math.round(newTrust),
    structuralIntegrityPercent: Math.round(newIntegrity),
    trafficFlowPercent: overallTrafficFlow,
    tbmKatarzyna: katarzynaResult.nextTBM,
    tbmFaustyna: faustynaResult.nextTBM,
    streets: updatedStreets,
    complaints: updatedComplaints,
    citizenHelpJobs: updatedHelpJobs,
    sideJobs: updatedSideJobs,
    techTree: fullyUnlockedTechTree,
    activeEvent: currentEvent,
    deferredEvents: updatedDeferredEvents,
    gameTimeMinutes: nextGameTimeMinutes,
    transitionSecondsRemaining: newTransitionSeconds,
    roadCatastropheOccurred,
    milestones: updatedMilestones,
    logs: newLogs,
    totalSideIncomePLN: state.totalSideIncomePLN + sideIncomeThisTick + helpRewardIncome,
    completedContractsCount: totalCompletedContracts,
    reputationHistory: repHistory,
    historicalBonesCollected: newBonesCollected,
    pendingIdentificationChoices: newPendingChoices,
    districtAchievements: newlyUpdatedAchievements,
  };
}

// User Action Handlers
export function inspectBuilding(state: GameState, buildingId: string | null): GameState {
  return {
    ...state,
    selectedBuildingId: buildingId,
  };
}

export function installBuildingSensor(state: GameState, buildingId: string): GameState {
  const building = state.buildings.find((b) => b.id === buildingId);
  if (!building || building.sensorsInstalled) return state;

  const cost = 80_000;
  if (state.budgetPLN < cost) return state;

  const updatedBuildings = state.buildings.map((b) =>
    b.id === buildingId ? { ...b, sensorsInstalled: true, stabilityPercent: Math.min(100, b.stabilityPercent + 4) } : b
  );

  const newLogs = [
    {
      id: `log_bld_sensor_${Date.now()}`,
      day: Math.floor(state.day),
      text: `📡 Zainstalowano elektroniczny czujnik tensometryczny na fasadzie: ${building.name} (-80 tys. PLN).`,
      type: 'info' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    budgetPLN: state.budgetPLN - cost,
    buildings: updatedBuildings,
    structuralIntegrityPercent: Math.min(100, state.structuralIntegrityPercent + 1),
    logs: newLogs.slice(0, 50),
  };
}

export function reinforceBuildingUnderpinning(state: GameState, buildingId: string): GameState {
  const building = state.buildings.find((b) => b.id === buildingId);
  if (!building || building.underpinningReinforced) return state;

  const cost = 750_000;
  if (state.budgetPLN < cost) return state;

  const updatedBuildings = state.buildings.map((b) =>
    b.id === buildingId ? { ...b, underpinningReinforced: true, stabilityPercent: Math.min(100, b.stabilityPercent + 12) } : b
  );

  const newLogs = [
    {
      id: `log_bld_reinforce_${Date.now()}`,
      day: Math.floor(state.day),
      text: `🏗️ Wykonano ciśnieniową iniekcję mikrocementu pod fundamentami: ${building.name} (-750 tys. PLN, +12% stabilności obiektu).`,
      type: 'success' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    budgetPLN: state.budgetPLN - cost,
    buildings: updatedBuildings,
    structuralIntegrityPercent: Math.min(100, state.structuralIntegrityPercent + 3),
    tenementBuildingsProtected: state.tenementBuildingsProtected + 1,
    logs: newLogs.slice(0, 50),
  };
}

export function chooseAnthropologicalBuff(state: GameState, buffId: string): GameState {
  if (!state.pendingIdentificationChoices || state.pendingIdentificationChoices.length === 0) return state;

  const chosenBuff =
    state.pendingIdentificationChoices.find((b) => b.id === buffId) ||
    state.pendingIdentificationChoices[0];
  if (!chosenBuff) return state;

  let extraBudget = 0;
  let extraTrust = 0;
  if (chosenBuff.category === 'budget') extraBudget = 5_000_000;
  if (chosenBuff.category === 'trust') extraTrust = 15;

  const newLogs = [
    {
      id: `log_buff_${Date.now()}`,
      day: Math.floor(state.day),
      text: `🔬 Ukończono identyfikację antropologiczną szczątków! Wybrano wzmocnienie: "${chosenBuff.title}" (${chosenBuff.effectLabel}). Godny pochówek na cmentarzu w Łodzi.`,
      type: 'success' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    historicalBonesCollected: Math.max(0, state.historicalBonesCollected - state.bonesRequiredForIdentification),
    identifiedPersonsCount: state.identifiedPersonsCount + 1,
    activeAnthropologicalBuffs: [...state.activeAnthropologicalBuffs, chosenBuff],
    pendingIdentificationChoices: null,
    budgetPLN: state.budgetPLN + extraBudget,
    publicTrustPercent: Math.min(100, state.publicTrustPercent + extraTrust),
    logs: newLogs.slice(0, 50),
  };
}

export function startTechResearch(state: GameState, techId: string): GameState {
  const tech = state.techTree.find((t) => t.id === techId);
  if (!tech || tech.status !== 'available') return state;

  if (state.budgetPLN < tech.costPLN) return state;

  const hasActiveResearch = state.techTree.some((t) => t.status === 'researching');
  if (hasActiveResearch) return state;

  const updatedTechTree = state.techTree.map((t) =>
    t.id === techId ? { ...t, status: 'researching' as const } : t
  );

  const newLogs = [
    {
      id: `log_research_${Date.now()}`,
      day: Math.floor(state.day),
      text: `🔬 Rozpoczęto projekt badawczo-rozwojowy (B+R): "${tech.name}" (Inwestycja: -${(tech.costPLN / 1_000_000).toFixed(2)} mln PLN).`,
      type: 'info' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    budgetPLN: state.budgetPLN - tech.costPLN,
    techTree: updatedTechTree,
    logs: newLogs.slice(0, 50),
  };
}

export function startCitizenHelpJobContract(state: GameState, helpJobId: string): GameState {
  const job = state.citizenHelpJobs.find((j) => j.id === helpJobId);
  if (!job || job.status !== 'available') return state;

  const updatedHelpJobs = state.citizenHelpJobs.map((j) =>
    j.id === helpJobId ? { ...j, status: 'in_progress' as const } : j
  );

  const newLogs = [
    {
      id: `log_help_${Date.now()}`,
      day: Math.floor(state.day),
      text: `🤝 Podjęto zadanie pomocy dla mieszkańców: "${job.title}" dla ${job.beneficiary}.`,
      type: 'info' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    citizenHelpJobs: updatedHelpJobs,
    logs: newLogs.slice(0, 50),
  };
}

export function deferActiveEvent(state: GameState): GameState {
  if (!state.activeEvent) return state;

  const eventToDefer = state.activeEvent;
  const newDeferred: typeof state.deferredEvents[number] = {
    event: eventToDefer,
    deferredMinutesLeft: 10.0, // Max 10 minutes game-time
    minutesDeferred: 0,
  };

  const newLogs = [
    {
      id: `log_defer_${Date.now()}`,
      day: Math.floor(state.day),
      text: `⏳ Odłożono incydent "${eventToDefer.title}" (Maksymalnie 10 minut czasu gry. Każda kolejna minuta powiększy straty i koszty o +10%!).`,
      type: 'warning' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    activeEvent: null,
    deferredEvents: [...state.deferredEvents, newDeferred],
    logs: newLogs.slice(0, 50),
  };
}

export function resolveDynamicEvent(state: GameState, choiceIndex: number, eventIdOrIndex?: string | number): GameState {
  let event: DynamicEvent | null = null;
  let deferredMinutes = 0;
  let remainingDeferred = state.deferredEvents;

  if (typeof eventIdOrIndex === 'number') {
    if (eventIdOrIndex >= 0 && eventIdOrIndex < state.deferredEvents.length) {
      event = state.deferredEvents[eventIdOrIndex].event;
      deferredMinutes = state.deferredEvents[eventIdOrIndex].minutesDeferred;
      remainingDeferred = state.deferredEvents.filter((_, idx) => idx !== eventIdOrIndex);
    }
  } else if (typeof eventIdOrIndex === 'string') {
    const foundIdx = state.deferredEvents.findIndex((d) => d.event.id === eventIdOrIndex);
    if (foundIdx !== -1) {
      event = state.deferredEvents[foundIdx].event;
      deferredMinutes = state.deferredEvents[foundIdx].minutesDeferred;
      remainingDeferred = state.deferredEvents.filter((_, idx) => idx !== foundIdx);
    }
  }

  if (!event) {
    event = state.activeEvent;
  }

  if (!event) return state;

  const choice = event.choices[choiceIndex];
  if (!choice) return state;

  // Each minute deferred worsens negative impacts by +10%, but does NOT increase positive rewards!
  const penaltyMultiplier = 1 + 0.10 * Math.min(10, Math.floor(deferredMinutes));
  const finalCost = Math.round(choice.costPLN * penaltyMultiplier);
  const finalTrustChange = choice.publicTrustChange < 0 ? Math.round(choice.publicTrustChange * penaltyMultiplier) : choice.publicTrustChange;
  const finalIntegrityChange = choice.structuralIntegrityChange < 0 ? Math.round(choice.structuralIntegrityChange * penaltyMultiplier) : choice.structuralIntegrityChange;
  const finalCutterWearChange = choice.cutterWearChange > 0 ? Number((choice.cutterWearChange * penaltyMultiplier).toFixed(1)) : choice.cutterWearChange;

  if (state.budgetPLN < finalCost) {
    return state;
  }

  let zubardzCount = state.zubardzRatEventCount;
  if (event.category === 'urban_vermin') {
    zubardzCount += 1;
  }

  const newBudget = state.budgetPLN - finalCost + (choice.goldFoundPLN || 0);
  const newDay = state.day + choice.delayDays;
  const newTrust = Math.max(0, Math.min(100, state.publicTrustPercent + finalTrustChange));
  const newIntegrity = Math.max(0, Math.min(100, state.structuralIntegrityPercent + finalIntegrityChange));

  const newKatarzynaWear = Math.min(100, state.tbmKatarzyna.cutterWearPercent + finalCutterWearChange);
  const newBones = state.historicalBonesCollected + (choice.bonesFound || 0);
  const newGoldDiscovered = state.historicalGoldDiscoveredPLN + (choice.goldFoundPLN || 0);

  const delayPenaltyNote = deferredMinutes >= 1 ? ` (Uwzględniono karę za zwłokę: +${Math.round((penaltyMultiplier - 1) * 100)}%)` : '';

  const newLogs = [
    {
      id: `log_evt_res_${Date.now()}`,
      day: Math.floor(state.day),
      text: `⚡ Rozwiązano wydarzenie "${event.title}": ${choice.label}.${delayPenaltyNote} ${choice.logFeedback}`,
      type: finalTrustChange >= 0 ? ('success' as const) : ('warning' as const),
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    day: Number(newDay.toFixed(2)),
    budgetPLN: Math.round(newBudget),
    publicTrustPercent: Math.round(newTrust),
    structuralIntegrityPercent: Math.round(newIntegrity),
    tbmKatarzyna: {
      ...state.tbmKatarzyna,
      cutterWearPercent: Number(newKatarzynaWear.toFixed(1)),
    },
    activeEvent: state.activeEvent?.id === event.id ? null : state.activeEvent,
    deferredEvents: remainingDeferred,
    zubardzRatEventCount: zubardzCount,
    historicalBonesCollected: newBones,
    historicalGoldDiscoveredPLN: newGoldDiscovered,
    logs: newLogs.slice(0, 50),
  };
}

export function setPlanningMode(state: GameState, isPlanning: boolean): GameState {
  return {
    ...state,
    isPlanningMode: isPlanning,
  };
}

export function resumeFromPlanning(state: GameState): GameState {
  return {
    ...state,
    status: 'playing',
    speed: 1,
    isPlanningMode: false,
    transitionSecondsRemaining: 60, // 1-minute settings transition countdown
    logs: [
      {
        id: `log_resume_${Date.now()}`,
        day: Math.floor(state.day),
        text: '⚙️ Rozpoczęto 1-minutowy okres przejścia ustawień: adaptacja ciśnień hydraulicznych, przesterowanie ruchu i uruchomienie maszyn.',
        type: 'info' as const,
        timestamp: 'Teraz',
      },
      ...state.logs,
    ].slice(0, 50),
  };
}

export function setTBMControl(
  state: GameState,
  tbmId: 'katarzyna' | 'faustyna',
  updates: Partial<Pick<TBMState, 'rpm' | 'thrustPressureBar' | 'slurryPressureBar' | 'status' | 'foamInjectionActive' | 'foamRateLitersMin' | 'groutPressureBar' | 'hyperbaricMode' | 'torqueMode'>>
): GameState {
  const targetKey = tbmId === 'katarzyna' ? 'tbmKatarzyna' : 'tbmFaustyna';
  const current = state[targetKey];
  const updated: TBMState = {
    ...current,
    ...updates,
  };

  const logMessage = `${current.name}: Zmiana parametrów sterowniczych (Obroty: ${updated.rpm.toFixed(1)} RPM, Nacisk: ${updated.thrustPressureBar} bar, Płuczka: ${updated.slurryPressureBar.toFixed(1)} bar, Piana: ${updated.foamInjectionActive ? `${updated.foamRateLitersMin} L/min` : 'Wył.'}, Iniekcja spoiwa: ${updated.groutPressureBar.toFixed(1)} bar).`;

  const newLogs = [
    {
      id: `log_tbm_${Date.now()}`,
      day: Math.floor(state.day),
      text: logMessage,
      type: 'info' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    [targetKey]: updated,
    logs: newLogs.slice(0, 50),
  };
}

export function performTBMMaintenance(state: GameState, tbmId: 'katarzyna' | 'faustyna'): GameState {
  const targetKey = tbmId === 'katarzyna' ? 'tbmKatarzyna' : 'tbmFaustyna';
  const current = state[targetKey];

  const techBonuses = getTechBonuses(state.techTree, state.activeAnthropologicalBuffs);
  let cost = 850_000;
  if (techBonuses.maintenanceCostReductionPct > 0) {
    cost = Math.round(cost * ((100 - techBonuses.maintenanceCostReductionPct) / 100));
  }

  if (state.budgetPLN < cost) {
    return state;
  }

  const updated: TBMState = {
    ...current,
    status: 'maintenance',
  };

  const newLogs = [
    {
      id: `log_maint_${Date.now()}`,
      day: Math.floor(state.day),
      text: `🔧 Rozpoczęto hiperbaryczną wymianę dysków skrawających dla ${current.name} (Koszt: -${(cost / 1000).toFixed(0)} tys. PLN).`,
      type: 'warning' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    budgetPLN: state.budgetPLN - cost,
    [targetKey]: updated,
    logs: newLogs.slice(0, 50),
  };
}

export function setStreetTrafficMode(
  state: GameState,
  streetId: string,
  mode: StreetCorridor['mode']
): GameState {
  const targetStreet = state.streets.find((s) => s.id === streetId);
  if (!targetStreet) return state;

  const modeLabels: Record<StreetCorridor['mode'], string> = {
    normal: 'Ruch Standardowy',
    lane_reduction: 'Zwężenie do 1 Pasa',
    tram_bypass_zlines: 'Autobusy Zastępcze Z-Linie',
    full_detour: 'Pełny Objazd',
    logistics_priority: 'Zielona Fala dla Tubingów TBM',
    police_patrol_detour: 'Patrol Policji i Objazd Dynamiczny',
    risky_open_corridor: 'Przejazd na Własne Ryzyko (Bez Blokady)',
  };

  const updatedStreets = state.streets.map((s) => (s.id === streetId ? { ...s, mode } : s));

  const newLogs = [
    {
      id: `log_traffic_${Date.now()}`,
      day: Math.floor(state.day),
      text: `🚦 Zmiana organizacji ruchu na ${targetStreet.name}: tryb "${modeLabels[mode]}".`,
      type: 'info' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    streets: updatedStreets,
    logs: newLogs.slice(0, 50),
  };
}

export function resolveCitizenComplaintTicket(
  state: GameState,
  complaintId: string,
  optionIndex: number
): GameState {
  const complaint = state.complaints.find((c) => c.id === complaintId);
  if (!complaint || complaint.resolved) return state;

  const option = complaint.options[optionIndex];
  if (!option) return state;

  if (state.budgetPLN < option.costPLN) {
    return state;
  }

  const updatedComplaints = state.complaints.map((c) => (c.id === complaintId ? { ...c, resolved: true } : c));

  const newBudget = state.budgetPLN - option.costPLN;
  const newTrust = Math.max(0, Math.min(100, state.publicTrustPercent + option.publicTrustChange));
  const newIntegrity = Math.max(0, Math.min(100, state.structuralIntegrityPercent + option.stabilityBonus));

  const newLogs = [
    {
      id: `log_res_${Date.now()}`,
      day: Math.floor(state.day),
      text: `✅ Rozwiązano zgłoszenie (${complaint.residentName}): wybrano "${option.label}".`,
      type: 'info' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    budgetPLN: Math.round(newBudget),
    publicTrustPercent: Math.round(newTrust),
    structuralIntegrityPercent: Math.round(newIntegrity),
    complaints: updatedComplaints,
    logs: newLogs.slice(0, 50),
  };
}

export function startSideJobContract(state: GameState, jobId: string): GameState {
  const job = state.sideJobs.find((j) => j.id === jobId);
  if (!job || job.status !== 'available') return state;

  if (state.budgetPLN < job.costPLN) {
    return state;
  }

  const updatedJobs = state.sideJobs.map((j) => (j.id === jobId ? { ...j, status: 'in_progress' as const } : j));

  const newLogs = [
    {
      id: `log_job_start_${Date.now()}`,
      day: Math.floor(state.day),
      text: `🏗️ Rozpoczęto kontrakt pomocniczy: "${job.title}".`,
      type: 'info' as const,
      timestamp: 'Teraz',
    },
    ...state.logs,
  ];

  return {
    ...state,
    budgetPLN: state.budgetPLN - job.costPLN,
    sideJobs: updatedJobs,
    logs: newLogs.slice(0, 50),
  };
}

export function prestigeResetGame(state: GameState): GameState {
  const newShards = (state.goldenShieldShards || 0) + 1;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('lodz_tunnel_golden_shards', String(newShards));
    } catch {}
  }

  // Preserve unlocked achievements
  const unlockedAchievementIds = state.districtAchievements.filter((a) => a.unlocked).map((a) => a.id);
  const freshAchievements = createInitialDistrictAchievements().map((a) => ({
    ...a,
    unlocked: unlockedAchievementIds.includes(a.id) || a.unlocked,
    progressPercent: unlockedAchievementIds.includes(a.id) || a.unlocked ? 100 : a.progressPercent,
    currentProgressText: unlockedAchievementIds.includes(a.id) || a.unlocked ? 'Ukończone (Aktywny bonus)' : a.currentProgressText,
  }));

  const initial = createInitialGameState();
  const prestigeBonusBudget = Math.round(INITIAL_BUDGET_PLN * (1 + newShards * 0.05)); // +5% starting budget per shard!

  return {
    ...initial,
    status: 'playing',
    speed: 1,
    budgetPLN: prestigeBonusBudget,
    goldenShieldShards: newShards,
    districtAchievements: freshAchievements,
    logs: [
      {
        id: `log_prestige_start_${Date.now()}`,
        day: 1,
        text: `✨ NOWA GRA+ (PRESTIŻ): Zdobyto Złoty Kawałek Tarczy! Posiadasz łącznie: ${newShards} szt. Przyznano grant honorowy: +${((prestigeBonusBudget - INITIAL_BUDGET_PLN) / 1_000_000).toFixed(1)} mln PLN do budżetu startowego!`,
        type: 'success',
        timestamp: '07:00',
      },
      ...initial.logs,
    ],
  };
}

export function resetGame(state: GameState): GameState {
  const currentShards = state.goldenShieldShards || 0;
  const unlockedAchievementIds = state.districtAchievements.filter((a) => a.unlocked).map((a) => a.id);
  const freshAchievements = createInitialDistrictAchievements().map((a) => ({
    ...a,
    unlocked: unlockedAchievementIds.includes(a.id) || a.unlocked,
    progressPercent: unlockedAchievementIds.includes(a.id) || a.unlocked ? 100 : a.progressPercent,
    currentProgressText: unlockedAchievementIds.includes(a.id) || a.unlocked ? 'Ukończone (Aktywny bonus)' : a.currentProgressText,
  }));

  const initial = createInitialGameState();
  return {
    ...initial,
    status: 'playing',
    speed: 1,
    goldenShieldShards: currentShards,
    districtAchievements: freshAchievements,
    logs: [
      {
        id: `log_restart_${Date.now()}`,
        day: 1,
        text: '🔄 Zresetowano plac budowy. Nowe podejście do drążenia Łódzkiego Tunelu Średnicowego.',
        type: 'info',
        timestamp: '07:00',
      },
    ],
  };
}

