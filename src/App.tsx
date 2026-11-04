/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from 'react';
import { GameSpeed, GameState, TBMState, StreetCorridor } from './game/types';
import {
  createInitialGameState,
  advanceSimulationStep,
  setTBMControl,
  performTBMMaintenance,
  setStreetTrafficMode,
  resolveCitizenComplaintTicket,
  startSideJobContract,
  startTechResearch,
  resolveDynamicEvent,
  deferActiveEvent,
  setPlanningMode,
  resumeFromPlanning,
  startCitizenHelpJobContract,
  inspectBuilding,
  installBuildingSensor,
  reinforceBuildingUnderpinning,
  chooseAnthropologicalBuff,
  generateAnthropologicalBuffOptions,
  prestigeResetGame,
  resetGame,
} from './game/simulation';
import { sound } from './game/audio';
import { TitleScreen } from './components/TitleScreen';
import { HeaderHUD } from './components/HeaderHUD';
import { TunnelMapView } from './components/TunnelMapView';
import { TBMControlPanel } from './components/TBMControlPanel';
import { TrafficDetourPanel } from './components/TrafficDetourPanel';
import { CitizenHelplinePanel } from './components/CitizenHelplinePanel';
import { SideJobsPanel } from './components/SideJobsPanel';
import { TechTreePanel } from './components/TechTreePanel';
import { MilestonesAndLogs } from './components/MilestonesAndLogs';
import { BuildingDetailModal } from './components/BuildingDetailModal';
import { AnthropologyModal } from './components/AnthropologyModal';
import { DynamicEventModal } from './components/DynamicEventModal';
import { DeferredEventsModal } from './components/DeferredEventsModal';
import { GameStatusModal } from './components/GameStatusModal';
import { AchievementsModal } from './components/AchievementsModal';
import { SaveLoadModal } from './components/SaveLoadModal';
import {
  HardHat,
  Car,
  PhoneCall,
  Coins,
  FlaskConical,
  FileText,
  Award,
} from 'lucide-react';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const initial = createInitialGameState();
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('autostart') === '1') {
        return {
          ...initial,
          status: 'playing',
        };
      }
    }
    return initial;
  });

  const [selectedTBM, setSelectedTBM] = useState<'katarzyna' | 'faustyna'>('katarzyna');
  const [activeTab, setActiveTab] = useState<'tbm' | 'traffic' | 'citizens' | 'side_jobs' | 'tech_tree' | 'milestones' | 'achievements'>('tbm');
  const [selectedStreetId, setSelectedStreetId] = useState<string | undefined>(undefined);
  const [isMuted, setIsMuted] = useState(sound.isMuted);
  const [audioVolume, setAudioVolume] = useState(sound.volume);
  const [isDeferredModalOpen, setIsDeferredModalOpen] = useState(false);
  const [isAchievementsModalOpen, setIsAchievementsModalOpen] = useState(false);
  const [isSaveLoadModalOpen, setIsSaveLoadModalOpen] = useState(false);

  // Sync document.body.dataset.state for ultra-mode compliance
  useEffect(() => {
    document.body.dataset.state = gameState.status;
  }, [gameState.status]);

  // Main simulation tick loop
  useEffect(() => {
    if (gameState.status !== 'playing' || gameState.speed === 0 || gameState.isPlanningMode) {
      return;
    }

    const intervalMs = 250;
    const timer = setInterval(() => {
      setGameState((prev) => {
        if (
          prev.status !== 'playing' ||
          prev.speed === 0 ||
          prev.isPlanningMode ||
          prev.activeEvent !== null ||
          prev.pendingIdentificationChoices !== null ||
          prev.selectedBuildingId !== null
        ) {
          return prev;
        }
        const dtDays = 0.04 * prev.speed;
        return advanceSimulationStep(prev, dtDays);
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [gameState.status, gameState.speed, gameState.isPlanningMode]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        sound.playClick();
        if (gameState.status === 'playing') {
          setGameState((prev) => ({
            ...prev,
            status: prev.speed === 0 ? 'playing' : 'paused',
            speed: prev.speed === 0 ? 1 : 0,
          }));
        } else if (gameState.status === 'paused') {
          setGameState((prev) => ({
            ...prev,
            status: 'playing',
            speed: 1,
            isPlanningMode: false,
          }));
        }
      } else if (e.key === 'm' || e.key === 'M') {
        const nextMuted = sound.toggleMute();
        setIsMuted(nextMuted);
      } else if (e.key === '1') {
        setGameState((prev) => ({ ...prev, speed: 1, isPlanningMode: false }));
      } else if (e.key === '2') {
        setGameState((prev) => ({ ...prev, speed: 2, isPlanningMode: false }));
      } else if (e.key === '5') {
        setGameState((prev) => ({ ...prev, speed: 5, isPlanningMode: false }));
      } else if (e.key === 'k' || e.key === 'K') {
        setSelectedTBM('katarzyna');
        setActiveTab('tbm');
      } else if (e.key === 'f' || e.key === 'F') {
        setSelectedTBM('faustyna');
        setActiveTab('tbm');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.status]);

  const handleStartGame = useCallback(() => {
    sound.startAmbientMusic();
    setGameState((prev) => ({
      ...prev,
      status: 'playing',
      speed: 1,
    }));
  }, []);

  const handleLoadGame = useCallback((loadedState: GameState) => {
    sound.startAmbientMusic();
    setGameState(loadedState);
  }, []);

  const handleRestart = useCallback(() => {
    sound.playClick();
    setGameState((prev) => resetGame(prev));
  }, []);

  const handlePrestigeReset = useCallback(() => {
    sound.playFanfare();
    setGameState((prev) => prestigeResetGame(prev));
  }, []);

  const handleReturnToTitle = useCallback(() => {
    sound.playClick();
    setGameState(createInitialGameState());
  }, []);

  const handleSetSpeed = useCallback((speed: GameSpeed) => {
    setGameState((prev) => ({
      ...prev,
      speed,
      status: speed === 0 ? 'paused' : 'playing',
      isPlanningMode: speed === 0 ? prev.isPlanningMode : false,
    }));
  }, []);

  const handleToggleMute = useCallback(() => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
    if (nextMuted) {
      sound.stopAmbientMusic();
    } else {
      sound.startAmbientMusic();
    }
  }, []);

  const handleUpdateTBM = useCallback(
    (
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
    ) => {
      setGameState((prev) => setTBMControl(prev, selectedTBM, updates));
    },
    [selectedTBM]
  );

  const handleMaintenance = useCallback(() => {
    setGameState((prev) => performTBMMaintenance(prev, selectedTBM));
  }, [selectedTBM]);

  const handleSetStreetMode = useCallback(
    (streetId: string, mode: StreetCorridor['mode']) => {
      setGameState((prev) => setStreetTrafficMode(prev, streetId, mode));
    },
    []
  );

  const handleResolveComplaint = useCallback(
    (complaintId: string, optionIndex: number) => {
      setGameState((prev) => resolveCitizenComplaintTicket(prev, complaintId, optionIndex));
    },
    []
  );

  const handleStartHelpJob = useCallback((helpJobId: string) => {
    setGameState((prev) => startCitizenHelpJobContract(prev, helpJobId));
  }, []);

  const handleStartJob = useCallback((jobId: string) => {
    setGameState((prev) => startSideJobContract(prev, jobId));
  }, []);

  const handleStartResearch = useCallback((techId: string) => {
    setGameState((prev) => startTechResearch(prev, techId));
  }, []);

  const handleResolveDynamicEvent = useCallback((choiceIndex: number) => {
    setGameState((prev) => resolveDynamicEvent(prev, choiceIndex));
  }, []);

  const handleDeferDynamicEvent = useCallback(() => {
    setGameState((prev) => deferActiveEvent(prev));
  }, []);

  const handleResolveDeferredChoice = useCallback((eventIndex: number, choiceIndex: number) => {
    setGameState((prev) => resolveDynamicEvent(prev, choiceIndex, eventIndex));
  }, []);

  const handleEnterPlanningMode = useCallback(() => {
    sound.playClick();
    setGameState((prev) => setPlanningMode(prev, true));
  }, []);

  const handleResumePlanning = useCallback(() => {
    sound.playClick();
    setGameState((prev) => resumeFromPlanning(prev));
  }, []);

  const handleStreetSelectFromMap = useCallback((streetId: string) => {
    setSelectedStreetId(streetId);
    setActiveTab('traffic');
  }, []);

  // Building inspection handlers
  const handleSelectBuilding = useCallback((buildingId: string) => {
    setGameState((prev) => inspectBuilding(prev, buildingId));
  }, []);

  const handleCloseBuildingModal = useCallback(() => {
    setGameState((prev) => inspectBuilding(prev, null));
  }, []);

  const handleInstallSensor = useCallback((buildingId: string) => {
    setGameState((prev) => installBuildingSensor(prev, buildingId));
  }, []);

  const handleReinforceBuilding = useCallback((buildingId: string) => {
    setGameState((prev) => reinforceBuildingUnderpinning(prev, buildingId));
  }, []);

  // Anthropology Lab Handlers
  const handleOpenAnthropology = useCallback(() => {
    setGameState((prev) => {
      if (prev.pendingIdentificationChoices) return prev;
      if (prev.historicalBonesCollected >= prev.bonesRequiredForIdentification) {
        return {
          ...prev,
          pendingIdentificationChoices: generateAnthropologicalBuffOptions(),
        };
      }
      return prev;
    });
  }, []);

  const handleChooseAnthropologicalBuff = useCallback((buffId: string) => {
    setGameState((prev) => chooseAnthropologicalBuff(prev, buffId));
  }, []);

  if (gameState.status === 'title') {
    return (
      <>
        <TitleScreen
          onStart={handleStartGame}
          goldenShieldShards={gameState.goldenShieldShards}
          unlockedAchievementsCount={gameState.districtAchievements.filter((a) => a.unlocked).length}
          onOpenSaveLoad={() => setIsSaveLoadModalOpen(true)}
        />
        <SaveLoadModal
          state={gameState}
          isOpen={isSaveLoadModalOpen}
          onClose={() => setIsSaveLoadModalOpen(false)}
          onLoadGame={handleLoadGame}
        />
      </>
    );
  }

  const unresolvedComplaintsCount = gameState.complaints.filter((c) => !c.resolved).length;
  const activeTBM = selectedTBM === 'katarzyna' ? gameState.tbmKatarzyna : gameState.tbmFaustyna;
  const activeResearch = gameState.techTree.find((t) => t.status === 'researching');
  const selectedBuilding = gameState.buildings.find((b) => b.id === gameState.selectedBuildingId) || null;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans select-none antialiased">
      {/* Top Telemetry Header HUD */}
      <HeaderHUD
        state={gameState}
        onSetSpeed={handleSetSpeed}
        onToggleMute={handleToggleMute}
        isMuted={isMuted}
        volume={audioVolume}
        onSetVolume={(vol) => {
          setAudioVolume(vol);
          sound.setVolume(vol);
        }}
        unresolvedComplaintsCount={unresolvedComplaintsCount}
        onOpenAnthropology={handleOpenAnthropology}
        onResumePlanning={handleResumePlanning}
        onOpenDeferredEvents={() => setIsDeferredModalOpen(true)}
        onOpenAchievements={() => setIsAchievementsModalOpen(true)}
        onOpenSaveLoad={() => setIsSaveLoadModalOpen(true)}
      />

      {/* Main Playfield Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col gap-4">
        {/* Central Visual Map: Subterranean Cross-Section & Clickable Historic Buildings */}
        <TunnelMapView
          state={gameState}
          selectedTBM={selectedTBM}
          onSelectTBM={(tbmId) => {
            setSelectedTBM(tbmId);
            setActiveTab('tbm');
          }}
          onSelectStreet={handleStreetSelectFromMap}
          onSelectBuilding={handleSelectBuilding}
        />

        {/* Navigation Tabs for Lower Operational Panels */}
        <div className="flex items-center gap-1.5 border-b border-neutral-800 pb-2 overflow-x-auto text-xs font-mono">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('tbm');
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-tech font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'tbm'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
            }`}
          >
            <HardHat className="w-4 h-4" />
            <span>Sterowanie TBM ({selectedTBM === 'katarzyna' ? 'Katarzyna' : 'Faustyna'})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('traffic');
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-tech font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'traffic'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>Ruch Miejski & Objazdy MPK</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('citizens');
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-tech font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'citizens'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Infolinia & Pomoc Mieszkańcom</span>
            {unresolvedComplaintsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-rose-500 text-neutral-100 flex items-center justify-center text-[10px] font-bold">
                {unresolvedComplaintsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('tech_tree');
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-tech font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'tech_tree'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Badania B+R (20)</span>
            {activeResearch && (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('side_jobs');
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-tech font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'side_jobs'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span>Kontrakty Budżetowe ({gameState.sideJobs.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('milestones');
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-tech font-bold transition-all cursor-pointer shrink-0 ${
              activeTab === 'milestones'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'bg-neutral-900 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Kamienie Milowe & Raporty</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setIsAchievementsModalOpen(true);
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg font-tech font-bold transition-all cursor-pointer shrink-0 bg-neutral-900 text-neutral-300 hover:text-amber-300 hover:bg-neutral-800 border border-neutral-800"
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>Osiągnięcia Dzielnic ({gameState.districtAchievements.filter((a) => a.unlocked).length}/5)</span>
          </button>
        </div>

        {/* Tab Panel Views */}
        <div className="w-full">
          {activeTab === 'tbm' && (
            <TBMControlPanel
              tbm={activeTBM}
              budgetPLN={gameState.budgetPLN}
              onUpdateTBM={handleUpdateTBM}
              onMaintenance={handleMaintenance}
            />
          )}

          {activeTab === 'traffic' && (
            <TrafficDetourPanel
              streets={gameState.streets}
              trafficFlowPercent={gameState.trafficFlowPercent}
              onSetStreetMode={handleSetStreetMode}
              selectedStreetId={selectedStreetId}
            />
          )}

          {activeTab === 'citizens' && (
            <CitizenHelplinePanel
              complaints={gameState.complaints}
              citizenHelpJobs={gameState.citizenHelpJobs}
              budgetPLN={gameState.budgetPLN}
              publicTrustPercent={gameState.publicTrustPercent}
              reputationHistory={gameState.reputationHistory}
              onResolveComplaint={handleResolveComplaint}
              onStartHelpJob={handleStartHelpJob}
            />
          )}

          {activeTab === 'tech_tree' && (
            <TechTreePanel
              techTree={gameState.techTree}
              budgetPLN={gameState.budgetPLN}
              onStartResearch={handleStartResearch}
            />
          )}

          {activeTab === 'side_jobs' && (
            <SideJobsPanel
              sideJobs={gameState.sideJobs}
              budgetPLN={gameState.budgetPLN}
              onStartJob={handleStartJob}
            />
          )}

          {activeTab === 'milestones' && (
            <MilestonesAndLogs
              milestones={gameState.milestones}
              logs={gameState.logs}
              tbmKatarzyna={gameState.tbmKatarzyna}
              tbmFaustyna={gameState.tbmFaustyna}
            />
          )}
        </div>
      </main>

      {/* Building Lore & Inspection Modal */}
      <BuildingDetailModal
        building={selectedBuilding}
        budgetPLN={gameState.budgetPLN}
        onClose={handleCloseBuildingModal}
        onInstallSensor={handleInstallSensor}
        onReinforce={handleReinforceBuilding}
      />

      {/* Anthropological Laboratory Identification & 3 Buff Choices Modal */}
      <AnthropologyModal
        pendingChoices={gameState.pendingIdentificationChoices}
        identifiedCount={gameState.identifiedPersonsCount}
        onChooseBuff={handleChooseAnthropologicalBuff}
        onClose={() => setGameState((prev) => ({ ...prev, pendingIdentificationChoices: null }))}
      />

      {/* Dynamic Event Modal (Geological Surprises, Vermin, Gold Cache) with Deferral */}
      <DynamicEventModal
        event={gameState.activeEvent}
        budgetPLN={gameState.budgetPLN}
        onResolveChoice={handleResolveDynamicEvent}
        onDeferEvent={handleDeferDynamicEvent}
        canDefer={true}
      />

      {/* Deferred Events Queue Modal */}
      <DeferredEventsModal
        deferredEvents={gameState.deferredEvents}
        budgetPLN={gameState.budgetPLN}
        isOpen={isDeferredModalOpen}
        onClose={() => setIsDeferredModalOpen(false)}
        onResolveDeferredChoice={handleResolveDeferredChoice}
      />

      {/* District Achievements Modal */}
      <AchievementsModal
        isOpen={isAchievementsModalOpen}
        onClose={() => setIsAchievementsModalOpen(false)}
        achievements={gameState.districtAchievements}
        goldenShieldShards={gameState.goldenShieldShards}
      />

      {/* Local Disk Save / Load Modal */}
      <SaveLoadModal
        state={gameState}
        isOpen={isSaveLoadModalOpen}
        onClose={() => setIsSaveLoadModalOpen(false)}
        onLoadGame={handleLoadGame}
      />

      {/* Outcome / Pause Modals */}
      <GameStatusModal
        state={gameState}
        onResume={() => {
          setGameState((prev) => ({ ...prev, status: 'playing', speed: 1, isPlanningMode: false }));
        }}
        onRestart={handleRestart}
        onPrestigeReset={handlePrestigeReset}
        onReturnToTitle={handleReturnToTitle}
        onEnterPlanningMode={handleEnterPlanningMode}
      />
    </div>
  );
}
