/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  AnthropologicalBuff,
  BuildingInfo,
  CitizenComplaint,
  CitizenHelpJob,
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

export const INITIAL_BUDGET_PLN = 145_000_000;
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
    {
      id: 'tech_diamond_cutters',
      name: 'Diamentowe Dyski Skrawające z Węglikiem Wolframu',
      category: 'tbm_mechanics',
      tier: 1,
      prerequisites: [],
      costPLN: 3_200_000,
      durationDays: 3,
      progressDays: 0,
      status: 'available',
      description: 'Wzmocnione twardospiekami dyski rolkowe na tarczy skrawającej. Zwiększają tempo penetracji skał i redukują tempo zużycia ostrzy.',
      benefitsSummary: '+25% prędkość wiercenia TBM, -35% tempo zużycia dysków',
      effects: {
        tbmSpeedMultiplier: 1.25,
        cutterWearReductionPct: 35,
      },
    },
    {
      id: 'tech_georadar_3d',
      name: 'Wielospektralny Georadar 3D (Prześwietlanie Przodka)',
      category: 'geology_scanners',
      tier: 1,
      prerequisites: [],
      costPLN: 2_800_000,
      durationDays: 3,
      progressDays: 0,
      status: 'available',
      description: 'Skaner mikrofalowy montowany bezpośrednio w głowicy tarczy, wykrywający podziemne głazy narzutowe i pustki z wyprzedzeniem 20 metrów.',
      benefitsSummary: '-30% ryzyka przestojów, -25% ryzyko osiadania gruntu',
      effects: {
        subsidenceRiskReductionPct: 25,
      },
    },
    {
      id: 'tech_its_traffic',
      name: 'System Inteligentnego Sterowania Ruchem (ITS Łódź)',
      category: 'traffic_its',
      tier: 1,
      prerequisites: [],
      costPLN: 2_400_000,
      durationDays: 2,
      progressDays: 0,
      status: 'available',
      description: 'Integracja sygnalizacji świetlnej MPK z miejskim systemem telemetrycznym budowy. Zielona fala dla autobusów zastępczych i transportu tubingów.',
      benefitsSummary: '+20% średnia płynność ruchu, -40% kosztów objazdów dziennie',
      effects: {
        trafficFlowBonusPct: 20,
      },
    },
    {
      id: 'tech_noise_dampers',
      name: 'Poduszki Elastomerowe & Aktywne Tłumiki Drgań',
      category: 'noise_acoustics',
      tier: 1,
      prerequisites: [],
      costPLN: 1_900_000,
      durationDays: 2,
      progressDays: 0,
      status: 'available',
      description: 'System tłumienia wibracji niskoczęstotliwościowych na tarczy i w piwnicach kamienic. Eliminuje drżenie szyb i mebli w mieszkaniach.',
      benefitsSummary: '-45% skarg mieszkańców na hałas i drgania, +10% bazowe zaufanie',
      effects: {
        noiseComplaintMitigationPct: 45,
      },
    },
    {
      id: 'tech_safety_hyperbaric',
      name: 'Mobilny Kompleks Śluz Hiperbarycznych & BHP',
      category: 'worker_safety',
      tier: 1,
      prerequisites: [],
      costPLN: 3_500_000,
      durationDays: 3,
      progressDays: 0,
      status: 'available',
      description: 'Nowoczesny moduł komory dekompresyjnej dla nurków górniczych wymieniających dyski pod ciśnieniem 4 barów.',
      benefitsSummary: '-50% czas serwisu TBM, -35% koszt wymiany dysków',
      effects: {
        maintenanceCostReductionPct: 35,
      },
    },
    {
      id: 'tech_laser_guidance',
      name: 'Autonomiczne Laserowe Prowadzenie TBM (AI Gyro)',
      category: 'tbm_mechanics',
      tier: 2,
      prerequisites: ['tech_diamond_cutters'],
      costPLN: 5_200_000,
      durationDays: 4,
      progressDays: 0,
      status: 'locked',
      description: 'System mikrometrycznego pozycjonowania tarczy sprzężony z żyroskopem kwantowym. Perfekcyjna trajektoria pod fundamentami ul. Zielonej.',
      benefitsSummary: '+20% prędkość drążenia, -50% ryzyko uszkodzenia fundamentów',
      effects: {
        tbmSpeedMultiplier: 1.2,
        subsidenceRiskReductionPct: 50,
      },
    },
    {
      id: 'tech_bentonite_recycling',
      name: 'Stacja Odzysku Bentonitu & Ekologiczny Obieg Płuczki',
      category: 'tbm_mechanics',
      tier: 2,
      prerequisites: ['tech_diamond_cutters'],
      costPLN: 4_100_000,
      durationDays: 3,
      progressDays: 0,
      status: 'locked',
      description: 'Wirówki odszlamiające oczyszczające bentonit z urobku i zawracające 85% cieczy wodorozcieńczalnej do komory skrawającej.',
      benefitsSummary: '-25% dobowe koszty operacyjne budowy (-45 tys. PLN/dzień)',
      effects: {
        dailyCostReductionPct: 25,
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
      status: 'available',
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
  };

  return {
    status: 'title',
    day: 1,
    maxDays: MAX_DAYS,
    speed: 1,
    budgetPLN: INITIAL_BUDGET_PLN,
    dailyOperatingCostPLN: 185_000,
    publicTrustPercent: 82,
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
    reputationHistory: [{ day: 1, trust: 82 }],
    historicalBonesCollected: 4,
    bonesRequiredForIdentification: BONES_THRESHOLD,
    identifiedPersonsCount: 0,
    activeAnthropologicalBuffs: [],
    pendingIdentificationChoices: null,
    historicalGoldDiscoveredPLN: 0,
    zubardzRatEventCount: 0,
  };
}

export function getTechBonuses(techTree: TechUpgrade[], activeBuffs: AnthropologicalBuff[] = []) {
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

  return {
    speedMultiplier,
    cutterWearReductionPct: Math.min(80, cutterWearReductionPct),
    noiseReductionPct: Math.min(80, noiseReductionPct),
    trafficBonusPct: Math.min(40, trafficBonusPct),
    dailyCostReductionPct: Math.min(60, dailyCostReductionPct),
    maintenanceCostReductionPct: Math.min(70, maintenanceCostReductionPct),
    subsidenceReductionPct: Math.min(75, subsidenceReductionPct),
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

  // Cutter disc wear calculation
  let stratumHardness = 1.0;
  if (tbm.currentStratum === 'boulder_cluster') stratumHardness = 2.8;
  if (tbm.currentStratum === 'glacial_gravel') stratumHardness = 1.6;
  if (tbm.currentStratum === 'dense_clay') stratumHardness = 1.1;

  let wearRate = (tbm.rpm * 0.4 + tbm.thrustPressureBar * 0.05) * stratumHardness * dtDays;
  if (bonuses.cutterWearReductionPct > 0) {
    wearRate *= (100 - bonuses.cutterWearReductionPct) / 100;
  }
  wearDelta = wearRate;
  const newWear = Math.min(100, tbm.cutterWearPercent + wearRate);

  if (newWear >= 95 && tbm.cutterWearPercent < 95) {
    logs.push(`🚨 ALARM: Dyski tnące ${tbm.name} są zużyte w ${Math.round(newWear)}%! Natychmiast zaplanuj przestój konserwacyjny!`);
  }

  const baseMetersPerDay = tbm.id === 'katarzyna' ? 14 : 18;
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

    if (street.id === 'zielona_zachodnia' && tbmKatarzynaMeters > 1400 && tbmKatarzynaMeters < 2100) {
      baseCongestion += 25;
    }
    if (street.id === 'ogrodowa_karskiego' && tbmKatarzynaMeters > 500 && tbmKatarzynaMeters < 1100) {
      baseCongestion += 20;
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
    } else if (street.mode === 'logistics_priority') {
      baseCongestion += 15;
      satisfaction = 70;
    }

    if (trafficBonusPct > 0) {
      baseCongestion = Math.max(10, baseCongestion - trafficBonusPct * 0.5);
      satisfaction = Math.min(100, satisfaction + 5);
    }

    const finalCongestion = Math.max(10, Math.min(95, baseCongestion));
    const flow = 100 - finalCongestion;
    totalFlow += flow;

    return {
      ...street,
      congestionPercent: Math.round(finalCongestion),
      commuterSatisfaction: Math.round(satisfaction),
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

  const techBonuses = getTechBonuses(state.techTree, state.activeAnthropologicalBuffs);

  // 1. Advance Tech Tree research
  const updatedTechTree = state.techTree.map((tech) => {
    if (tech.status !== 'researching') return tech;
    const newProgress = tech.progressDays + dtDays;
    if (newProgress >= tech.durationDays) {
      addLog(`🔬 ODKRYCIE B+R: Ukończono badania nad technologią "${tech.name}"! Korzyści: ${tech.benefitsSummary}.`, 'success');
      return {
        ...tech,
        progressDays: tech.durationDays,
        status: 'completed' as const,
      };
    }
    return {
      ...tech,
      progressDays: Number(newProgress.toFixed(1)),
    };
  });

  // Unlock tier 2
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

  // Operating costs with tech discount
  const baseDetourCosts = updatedStreets.reduce((sum, s) => sum + (s.mode !== 'normal' ? s.detourCostPerDay : 0), 0);
  let effectiveDailyOp = state.dailyOperatingCostPLN;
  if (techBonuses.dailyCostReductionPct > 0) {
    effectiveDailyOp *= (100 - techBonuses.dailyCostReductionPct) / 100;
  }
  const totalDailyBurn = (effectiveDailyOp + baseDetourCosts) * dtDays;
  let newBudget = state.budgetPLN - totalDailyBurn;

  // 4. Progress active Side Jobs
  let sideIncomeThisTick = 0;
  const updatedSideJobs = state.sideJobs.map((job) => {
    if (job.status !== 'in_progress') return job;
    const newProgress = job.progressDays + dtDays;
    if (newProgress >= job.durationDays) {
      sideIncomeThisTick += job.rewardPLN;
      addLog(`💰 Sukces: Ukończono kontrakt "${job.title}". Wpłynęło +${(job.rewardPLN / 1_000_000).toFixed(1)} mln PLN!`, 'success');
      return {
        ...job,
        progressDays: job.durationDays,
        status: 'completed' as const,
      };
    }
    return {
      ...job,
      progressDays: Number(newProgress.toFixed(1)),
    };
  });
  newBudget += sideIncomeThisTick;

  // 5. Progress active Citizen Help Jobs
  let helpRewardIncome = 0;
  let trustFromHelp = 0;
  const updatedHelpJobs = state.citizenHelpJobs.map((job) => {
    if (job.status !== 'in_progress') return job;
    const newProg = job.progressDays + dtDays;
    if (newProg >= job.requiredDays) {
      helpRewardIncome += job.budgetRewardPLN;
      trustFromHelp += job.reputationBonusPct;
      addLog(`🤝 Sukces: Ukończono pomoc dla mieszkańców "${job.title}"! Nagroda: +${(job.budgetRewardPLN / 1_000_000).toFixed(1)} mln PLN!`, 'success');
      return {
        ...job,
        progressDays: job.requiredDays,
        status: 'completed' as const,
      };
    }
    return {
      ...job,
      progressDays: Number(newProg.toFixed(1)),
    };
  });
  newBudget += helpRewardIncome;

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
  let currentEvent = state.activeEvent;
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

  // 9. Reputation history tracking
  const repHistory = [...state.reputationHistory];
  if (Math.floor(nextDay) > Math.floor(state.day)) {
    repHistory.push({ day: Math.floor(nextDay), trust: Math.round(newTrust) });
    if (repHistory.length > 30) repHistory.shift();
  }

  // 10. Win/Loss evaluation
  let finalStatus: GameState['status'] = state.status;
  let gameOverReason: GameOverReason | undefined = undefined;

  const allMilestonesDone = updatedMilestones.every((m) => m.completed);
  const katarzynaDone = katarzynaResult.nextTBM.currentDistanceMeters >= katarzynaResult.nextTBM.targetDistanceMeters;
  const faustynaDone = faustynaResult.nextTBM.currentDistanceMeters >= faustynaResult.nextTBM.targetDistanceMeters;

  if ((allMilestonesDone || (katarzynaDone && faustynaDone)) && newIntegrity > 15) {
    finalStatus = 'gameover';
    gameOverReason = 'victory';
    addLog('🎉 WIELKIE ZWYCIĘSTWO: Wszystkie tunele podziemnej Łodzi połączyły Łódź Fabryczną, Śródmieście, Polesie i Kaliską! Łódzkie Metro otwarte!', 'success');
  } else if (newBudget <= 0) {
    finalStatus = 'gameover';
    gameOverReason = 'bankruptcy';
    addLog('❌ BANKRUCTWO: Środki inwestycyjne wyczerpały się!', 'danger');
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
    milestones: updatedMilestones,
    logs: newLogs,
    totalSideIncomePLN: state.totalSideIncomePLN + sideIncomeThisTick + helpRewardIncome,
    reputationHistory: repHistory,
    historicalBonesCollected: newBonesCollected,
    pendingIdentificationChoices: newPendingChoices,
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

export function resolveDynamicEvent(state: GameState, choiceIndex: number): GameState {
  if (!state.activeEvent) return state;

  const event = state.activeEvent;
  const choice = event.choices[choiceIndex];
  if (!choice) return state;

  if (state.budgetPLN < choice.costPLN) {
    return state;
  }

  let zubardzCount = state.zubardzRatEventCount;
  if (event.category === 'urban_vermin') {
    zubardzCount += 1;
  }

  const newBudget = state.budgetPLN - choice.costPLN + (choice.goldFoundPLN || 0);
  const newDay = state.day + choice.delayDays;
  const newTrust = Math.max(0, Math.min(100, state.publicTrustPercent + choice.publicTrustChange));
  const newIntegrity = Math.max(0, Math.min(100, state.structuralIntegrityPercent + choice.structuralIntegrityChange));

  const newKatarzynaWear = Math.min(100, state.tbmKatarzyna.cutterWearPercent + choice.cutterWearChange);
  const newBones = state.historicalBonesCollected + (choice.bonesFound || 0);
  const newGoldDiscovered = state.historicalGoldDiscoveredPLN + (choice.goldFoundPLN || 0);

  const newLogs = [
    {
      id: `log_evt_res_${Date.now()}`,
      day: Math.floor(state.day),
      text: `⚡ Rozwiązano wydarzenie "${event.title}": ${choice.label}. ${choice.logFeedback}`,
      type: choice.publicTrustChange >= 0 ? ('success' as const) : ('warning' as const),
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
    activeEvent: null,
    zubardzRatEventCount: zubardzCount,
    historicalBonesCollected: newBones,
    historicalGoldDiscoveredPLN: newGoldDiscovered,
    logs: newLogs.slice(0, 50),
  };
}

export function setTBMControl(
  state: GameState,
  tbmId: 'katarzyna' | 'faustyna',
  updates: Partial<Pick<TBMState, 'rpm' | 'thrustPressureBar' | 'slurryPressureBar' | 'status'>>
): GameState {
  const targetKey = tbmId === 'katarzyna' ? 'tbmKatarzyna' : 'tbmFaustyna';
  const current = state[targetKey];
  const updated: TBMState = {
    ...current,
    ...updates,
  };

  const logMessage = `${current.name}: Zmiana parametrów (Obroty: ${updated.rpm.toFixed(1)} RPM, Nacisk: ${updated.thrustPressureBar} bar, Płuczka: ${updated.slurryPressureBar.toFixed(1)} bar).`;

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
