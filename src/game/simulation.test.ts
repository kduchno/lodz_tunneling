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
