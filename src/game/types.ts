/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GameSpeed = 0 | 1 | 2 | 5;

export type GameStateStatus = 'title' | 'playing' | 'paused' | 'gameover';

export type GameOverReason = 'victory' | 'bankruptcy' | 'public_revolt' | 'building_collapse' | 'deadline_missed';

export interface TechUpgrade {
  id: string;
  name: string;
  category: 'tbm_mechanics' | 'geology_scanners' | 'noise_acoustics' | 'traffic_its' | 'worker_safety';
  tier: 1 | 2 | 3;
  prerequisites: string[];
  costPLN: number;
  durationDays: number;
  progressDays: number;
  durationMinutes: number; // Scaled to minutes / hours of gameplay
  progressMinutes: number;
  status: 'locked' | 'available' | 'researching' | 'completed';
  description: string;
  benefitsSummary: string;
  effects: {
    tbmSpeedMultiplier?: number;
    cutterWearReductionPct?: number;
    noiseComplaintMitigationPct?: number;
    trafficFlowBonusPct?: number;
    dailyCostReductionPct?: number;
    maintenanceCostReductionPct?: number;
    subsidenceRiskReductionPct?: number;
    catastropheRiskReductionPct?: number;
  };
}

export interface DynamicEventChoice {
  label: string;
  description: string;
  costPLN: number;
  delayDays: number;
  publicTrustChange: number;
  structuralIntegrityChange: number;
  cutterWearChange: number;
  logFeedback: string;
  goldFoundPLN?: number;
  bonesFound?: number;
}

export interface DynamicEvent {
  id: string;
  title: string;
  category: 'geological_surprise' | 'equipment_failure' | 'external_factor' | 'historical_discovery' | 'urban_vermin';
  location: string;
  description: string;
  urgencyDaysLeft: number;
  resolved: boolean;
  choices: DynamicEventChoice[];
}

export interface TBMState {
  id: 'katarzyna' | 'faustyna';
  name: string;
  fullName: string;
  diameterMeters: number;
  tracks: 'double' | 'single';
  targetDistanceMeters: number;
  currentDistanceMeters: number;
  status: 'drilling' | 'ring_erection' | 'maintenance' | 'paused' | 'hazard_halt';
  rpm: number;
  thrustPressureBar: number;
  slurryPressureBar: number;
  targetSlurryBar: number;
  cutterWearPercent: number;
  slurryChamberIntegrity: number;
  ringsInstalled: number;
  soilExtractedTons: number;
  currentStratum: 'sandy_clay' | 'glacial_gravel' | 'dense_clay' | 'boulder_cluster' | 'groundwater_fault';
  stationPassed: string[];
  // Advanced Machine Controls requested by user:
  foamInjectionActive: boolean;
  foamRateLitersMin: number; // 0 to 120 L/min conditioning
  groutPressureBar: number; // 1.5 to 5.0 bar tail void grouting behind rings
  hyperbaricMode: boolean; // compressed air inspection
  torqueMode: 'cruise' | 'high_torque'; // gear selection
}

export interface StreetCorridor {
  id: string;
  name: string;
  surfaceArea: string;
  connectedStation: string;
  congestionPercent: number;
  mode: 'normal' | 'lane_reduction' | 'tram_bypass_zlines' | 'full_detour' | 'logistics_priority' | 'police_patrol_detour' | 'risky_open_corridor';
  detourCostPerDay: number;
  commuterSatisfaction: number;
  riskOfSubsidence: number;
  collapseRiskPercent?: number; // active especially in risky_open_corridor
}

export interface BuildingInfo {
  id: string;
  name: string;
  address: string;
  yearBuilt: number;
  architecturalStyle: string;
  historyDescription: string;
  engineeringSignificance: string;
  stabilityPercent: number;
  sensorsInstalled: boolean;
  underpinningReinforced: boolean;
}

export interface AnthropologicalBuff {
  id: string;
  title: string;
  category: 'trust' | 'budget' | 'cutter_durability' | 'stability' | 'traffic';
  description: string;
  iconName: string;
  effectLabel: string;
}

export interface CitizenComplaint {
  id: string;
  residentName: string;
  district: string;
  address: string;
  issue: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  urgencyDaysLeft: number;
  resolved: boolean;
  options: {
    label: string;
    description: string;
    costPLN: number;
    publicTrustChange: number;
    stabilityBonus: number;
    delayDays: number;
    type: 'assessment_team' | 'compensation' | 'mitigation_works';
  }[];
}

export interface CitizenHelpJob {
  id: string;
  title: string;
  beneficiary: string;
  location: string;
  description: string;
  category: 'utility_reroute' | 'debris_clearance' | 'pedestrian_boardwalk' | 'heritage_cellar_salvage';
  budgetRewardPLN: number;
  reputationBonusPct: number;
  requiredDays: number;
  progressDays: number;
  durationMinutes: number; // Scaled to minutes like B+R
  progressMinutes: number;
  status: 'available' | 'in_progress' | 'completed';
}

export interface SideJob {
  id: string;
  title: string;
  client: string;
  category: 'georadar_scan' | 'historic_underpinning' | 'utility_conduit' | 'boulder_fracture' | 'archaeological_salvage';
  description: string;
  rewardPLN: number;
  costPLN: number;
  durationDays: number;
  progressDays: number;
  durationMinutes: number; // Scaled to minutes like B+R
  progressMinutes: number;
  status: 'available' | 'in_progress' | 'completed' | 'expired';
  hazardReductionTarget?: 'katarzyna' | 'faustyna' | 'traffic';
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  requiredMeters: number;
  rewardPLN: number;
  completed: boolean;
  stationName: string;
}

export interface LogMessage {
  id: string;
  day: number;
  text: string;
  type: 'info' | 'warning' | 'success' | 'danger';
  timestamp: string;
}

export interface DeferredEvent {
  event: DynamicEvent;
  deferredMinutesLeft: number; // starts at 10.0, counts down to 0
  minutesDeferred: number; // elapsed minutes, +10% penalty per minute deferred
}

export interface DistrictAchievement {
  id: 'baluty' | 'srodmiescie' | 'polesie' | 'widzew' | 'gorna';
  districtName: string;
  title: string;
  description: string;
  requirementText: string;
  unlocked: boolean;
  unlockedAtDay?: number;
  statBoostLabel: string;
  boostType: 'building_stability' | 'traffic_congestion' | 'tbm_speed' | 'contract_payout' | 'daily_operating_cost';
  boostPercent: number; // max 5%
  progressPercent: number; // 0 to 100
  currentProgressText: string;
}

export interface GameState {
  status: GameStateStatus;
  gameOverReason?: GameOverReason;
  day: number;
  maxDays: number;
  speed: GameSpeed;
  gameTimeMinutes: number; // total elapsed game minutes
  budgetPLN: number;
  dailyOperatingCostPLN: number;
  publicTrustPercent: number;
  structuralIntegrityPercent: number;
  trafficFlowPercent: number;
  tbmKatarzyna: TBMState;
  tbmFaustyna: TBMState;
  streets: StreetCorridor[];
  buildings: BuildingInfo[];
  selectedBuildingId: string | null;
  complaints: CitizenComplaint[];
  citizenHelpJobs: CitizenHelpJob[];
  sideJobs: SideJob[];
  techTree: TechUpgrade[];
  activeEvent: DynamicEvent | null;
  deferredEvents: DeferredEvent[]; // Postponable incidents queue (max 10 min)
  isPlanningMode: boolean; // paused modal closed to allow planning before unpausing
  transitionSecondsRemaining: number; // 1-minute (60s) settings transition time when resuming
  roadCatastropheOccurred: boolean;
  milestones: Milestone[];
  logs: LogMessage[];
  totalSideIncomePLN: number;
  tenementBuildingsProtected: number;
  completedContractsCount: number; // Total completed side jobs + citizen help jobs
  reputationHistory: { day: number; trust: number }[];
  // History & Archeology metrics requested by user:
  historicalBonesCollected: number;
  bonesRequiredForIdentification: number;
  identifiedPersonsCount: number;
  activeAnthropologicalBuffs: AnthropologicalBuff[];
  pendingIdentificationChoices: AnthropologicalBuff[] | null;
  historicalGoldDiscoveredPLN: number;
  zubardzRatEventCount: number; // 0, 1, or 2 max
  // Prestige & Achievements system:
  goldenShieldShards: number; // Złote Kawałki Tarczy zdobywane po ukończeniu tunelu na plusie
  districtAchievements: DistrictAchievement[]; // Osiągnięcia dla 5 dzielnic Łodzi (max 5% boost każde)
}
