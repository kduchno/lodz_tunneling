/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialGameState,
  updateTBM,
  calculateTrafficImpact,
  advanceSimulationStep,
  setTBMControl,
  performTBMMaintenance,
  setStreetTrafficMode,
  resolveCitizenComplaintTicket,
  startSideJobContract,
  startTechResearch,
  resolveDynamicEvent,
  startCitizenHelpJobContract,
  getTechBonuses,
  installBuildingSensor,
  reinforceBuildingUnderpinning,
  chooseAnthropologicalBuff,
  generateRandomEvent,
  deferActiveEvent,
  resumeFromPlanning,
  setPlanningMode,
  prestigeResetGame,
  resetGame,
} from './simulation';

test('createInitialGameState initializes historic buildings, bone counter and metrics', () => {
  const state = createInitialGameState();
  assert.equal(state.status, 'title');
  assert.equal(state.buildings.length, 8);
  assert.ok(state.buildings.some((b) => b.id === 'zielona_6'));
  assert.ok(state.buildings.some((b) => b.id === 'manufaktura_ogrodowa'));
  assert.ok(state.buildings.some((b) => b.id === 'zubardz_houses'));
  assert.ok(state.buildings.some((b) => b.id === 'piotrkowska_86'));
  assert.ok(state.buildings.some((b) => b.id === 'cerkiew_aleksandra'));
  assert.equal(state.historicalBonesCollected, 4);
  assert.equal(state.bonesRequiredForIdentification, 12);
  assert.equal(state.zubardzRatEventCount, 0);
});

test('installBuildingSensor and reinforceBuildingUnderpinning upgrade building stability', () => {
  const state = createInitialGameState();
  const targetId = '1maja_16';
  const initialBudget = state.budgetPLN;

  // Sensor
  const sensorState = installBuildingSensor(state, targetId);
  const sensorBld = sensorState.buildings.find((b) => b.id === targetId)!;
  assert.equal(sensorBld.sensorsInstalled, true);
  assert.equal(sensorState.budgetPLN, initialBudget - 80_000);

  // Underpinning
  const reinforcedState = reinforceBuildingUnderpinning(sensorState, targetId);
  const reinfBld = reinforcedState.buildings.find((b) => b.id === targetId)!;
  assert.equal(reinfBld.underpinningReinforced, true);
  assert.ok(reinfBld.stabilityPercent > sensorBld.stabilityPercent);
});

test('chooseAnthropologicalBuff consumes required bones and adds active buff', () => {
  let state = createInitialGameState();
  state.historicalBonesCollected = 14;
  state.pendingIdentificationChoices = [
    {
      id: 'test_buff_1',
      title: 'Test Buff Trust',
      category: 'trust',
      description: 'Desc',
      iconName: 'HeartHandshake',
      effectLabel: '+15% trust',
    },
    {
      id: 'test_buff_2',
      title: 'Test Buff Budget',
      category: 'budget',
      description: 'Desc',
      iconName: 'Coins',
      effectLabel: '+5M PLN',
    },
    {
      id: 'test_buff_3',
      title: 'Test Buff Cutters',
      category: 'cutter_durability',
      description: 'Desc',
      iconName: 'Disc',
      effectLabel: '-20% wear',
    },
  ];

  const nextState = chooseAnthropologicalBuff(state, 'test_buff_2');
  assert.equal(nextState.pendingIdentificationChoices, null);
  assert.equal(nextState.historicalBonesCollected, 2); // 14 - 12 = 2
  assert.equal(nextState.identifiedPersonsCount, 1);
  assert.equal(nextState.budgetPLN, state.budgetPLN + 5_000_000);
});

test('generateRandomEvent can produce Zubardz rats and Jewish gold discovery', () => {
  let sawZubardz = false;
  let sawGold = false;

  for (let i = 0; i < 30; i++) {
    const evt = generateRandomEvent(i, 0);
    if (evt.category === 'urban_vermin') sawZubardz = true;
    if (evt.category === 'historical_discovery') sawGold = true;
  }

  assert.ok(sawZubardz, 'Should generate Zubardz vermin event when count < 2');
  assert.ok(sawGold, 'Should generate historic gold discovery event');
});

test('resolveDynamicEvent handles gold discovery adding funds and bones', () => {
  const state = createInitialGameState();
  state.activeEvent = {
    id: 'test_gold_event',
    title: 'Odkrycie Złotego Skarbu',
    category: 'historical_discovery',
    location: 'Zielona',
    description: 'Gold found',
    urgencyDaysLeft: 3,
    resolved: false,
    choices: [
      {
        label: 'Przekazanie do Skarbu Państwa',
        description: 'Legalne przekazanie',
        costPLN: 0,
        delayDays: 1,
        publicTrustChange: +16,
        structuralIntegrityChange: 0,
        cutterWearChange: 0,
        goldFoundPLN: 14_000_000,
        bonesFound: 4,
        logFeedback: 'Success',
      },
    ],
  };

  const initialBudget = state.budgetPLN;
  const initialBones = state.historicalBonesCollected;

  const nextState = resolveDynamicEvent(state, 0);
  assert.equal(nextState.budgetPLN, initialBudget + 14_000_000);
  assert.equal(nextState.historicalBonesCollected, initialBones + 4);
  assert.equal(nextState.historicalGoldDiscoveredPLN, 14_000_000);
});

test('tech tree contains 20 technologies scaled to minutes', () => {
  const state = createInitialGameState();
  assert.equal(state.techTree.length, 20);
  assert.ok(state.techTree.every((t) => t.durationMinutes > 0 && t.durationMinutes <= 180));
  assert.ok(state.techTree.some((t) => t.id === 'tech_polymer_foam'));
  assert.ok(state.techTree.some((t) => t.id === 'tech_police_patrol_protocol'));
  assert.ok(state.techTree.some((t) => t.id === 'tech_disaster_contingency_insurance'));
});

test('deferActiveEvent moves event to deferredEvents queue with 10 min limit', () => {
  let state = createInitialGameState();
  state.activeEvent = {
    id: 'test_event',
    title: 'Wibracje w Piwnicy',
    category: 'geological_surprise',
    location: 'Zielona',
    description: 'Opis',
    urgencyDaysLeft: 2,
    resolved: false,
    choices: [
      {
        label: 'Działanie',
        description: 'Opis',
        costPLN: 100_000,
        delayDays: 0,
        publicTrustChange: -5,
        structuralIntegrityChange: -2,
        cutterWearChange: 5,
        logFeedback: 'Done',
      },
    ],
  };

  const deferredState = deferActiveEvent(state);
  assert.equal(deferredState.activeEvent, null);
  assert.equal(deferredState.deferredEvents.length, 1);
  assert.equal(deferredState.deferredEvents[0].deferredMinutesLeft, 10);
  assert.equal(deferredState.deferredEvents[0].minutesDeferred, 0);

  // Simulate 3 minutes deferred: penalty should be +30% on negatives
  deferredState.deferredEvents[0].minutesDeferred = 3.2; // 3 full minutes
  const resolvedState = resolveDynamicEvent(deferredState, 0, 'test_event');
  assert.equal(resolvedState.deferredEvents.length, 0);
  // Cost was 100k, +30% penalty = 130k
  assert.equal(resolvedState.budgetPLN, deferredState.budgetPLN - 130_000);
  // Trust penalty was -5, +30% = -6.5 -> Math.round(-6.5) = -6 -> 82 - 6 = 76
  assert.equal(resolvedState.publicTrustPercent, deferredState.publicTrustPercent - 6);
});

test('resumeFromPlanning activates 1-minute settings transition countdown', () => {
  let state = createInitialGameState();
  state.status = 'paused';
  state.isPlanningMode = true;

  const resumed = resumeFromPlanning(state);
  assert.equal(resumed.status, 'playing');
  assert.equal(resumed.isPlanningMode, false);
  assert.equal(resumed.transitionSecondsRemaining, 60);
});

test('setTBMControl supports foam conditioning and grout pressure', () => {
  let state = createInitialGameState();
  const updated = setTBMControl(state, 'katarzyna', {
    foamInjectionActive: true,
    foamRateLitersMin: 80,
    groutPressureBar: 3.5,
    torqueMode: 'high_torque',
  });

  assert.equal(updated.tbmKatarzyna.foamInjectionActive, true);
  assert.equal(updated.tbmKatarzyna.foamRateLitersMin, 80);
  assert.equal(updated.tbmKatarzyna.groutPressureBar, 3.5);
  assert.equal(updated.tbmKatarzyna.torqueMode, 'high_torque');
});

test('district achievements initialize with 5 Lodz districts and max 5% boosts', () => {
  const state = createInitialGameState();
  assert.equal(state.districtAchievements.length, 5);
  const districtIds = state.districtAchievements.map((a) => a.id);
  assert.ok(districtIds.includes('baluty'));
  assert.ok(districtIds.includes('srodmiescie'));
  assert.ok(districtIds.includes('polesie'));
  assert.ok(districtIds.includes('widzew'));
  assert.ok(districtIds.includes('gorna'));

  for (const ach of state.districtAchievements) {
    assert.ok(ach.boostPercent <= 5, `Boost for ${ach.id} must be <= 5%`);
    assert.ok(ach.boostPercent > 0, `Boost for ${ach.id} must be > 0%`);
  }
});

test('citizen help jobs and side contracts have minute scaling', () => {
  const state = createInitialGameState();
  assert.ok(state.citizenHelpJobs.length > 0);
  assert.ok(state.sideJobs.length > 0);

  for (const job of state.citizenHelpJobs) {
    assert.ok(job.durationMinutes >= 5 && job.durationMinutes <= 60, 'Job duration must be scaled in minutes');
    assert.equal(job.progressMinutes, 0);
  }

  for (const contract of state.sideJobs) {
    assert.ok(contract.durationMinutes >= 5 && contract.durationMinutes <= 60, 'Contract duration must be scaled in minutes');
    assert.equal(contract.progressMinutes, 0);
  }
});

test('prestigeResetGame awards golden shield shard and grants +5% budget boost', () => {
  const state = createInitialGameState();
  state.goldenShieldShards = 1;
  const initialBudget = state.budgetPLN;

  const prestiged = prestigeResetGame(state);
  assert.equal(prestiged.goldenShieldShards, 2);
  assert.equal(prestiged.status, 'playing');
  assert.ok(prestiged.budgetPLN > initialBudget);
  assert.equal(prestiged.budgetPLN, Math.round(initialBudget * 1.10)); // 2 shards * 5% = +10%
});

test('resetGame preserves existing shards without awarding a new one', () => {
  const state = createInitialGameState();
  state.goldenShieldShards = 2;

  const reset = resetGame(state);
  assert.equal(reset.goldenShieldShards, 2);
  assert.equal(reset.status, 'playing');
});

test('save and load state serializes and deserializes accurately with JSON', () => {
  const state = createInitialGameState();
  state.day = 14.5;
  state.budgetPLN = 95_400_000;
  state.tbmKatarzyna.currentDistanceMeters = 720;
  state.tbmFaustyna.currentDistanceMeters = 410;
  state.goldenShieldShards = 3;

  const jsonExport = JSON.stringify(state);
  assert.ok(jsonExport.length > 500);

  const restored = JSON.parse(jsonExport);
  assert.equal(restored.day, 14.5);
  assert.equal(restored.budgetPLN, 95_400_000);
  assert.equal(restored.tbmKatarzyna.currentDistanceMeters, 720);
  assert.equal(restored.tbmFaustyna.currentDistanceMeters, 410);
  assert.equal(restored.goldenShieldShards, 3);
  assert.equal(restored.buildings.length, 8);
  assert.equal(restored.districtAchievements.length, 5);
});

test('difficulty is tuned to higher challenge: tighter starting budget and demanding requirements', () => {
  const state = createInitialGameState();
  assert.equal(state.budgetPLN, 115_000_000, 'Starting budget is tightened to 115M PLN');
  assert.equal(state.dailyOperatingCostPLN, 265_000, 'Daily operating cost reflects mega-project scale');

  const baluty = state.districtAchievements.find((a) => a.id === 'baluty')!;
  assert.ok(baluty.requirementText.includes('5 zabytków'), 'Bałuty requires 5 reinforced historic buildings');

  const srodmiescie = state.districtAchievements.find((a) => a.id === 'srodmiescie')!;
  assert.ok(srodmiescie.requirementText.includes('2200 m'), 'Śródmieście requires 2200m');

  const polesie = state.districtAchievements.find((a) => a.id === 'polesie')!;
  assert.ok(polesie.requirementText.includes('650 pierścieni'), 'Polesie requires 650 rings');

  const widzew = state.districtAchievements.find((a) => a.id === 'widzew')!;
  assert.ok(widzew.requirementText.includes('10 kontraktów'), 'Widzew requires 10 contracts');
});
