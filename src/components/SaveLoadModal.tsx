/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import {
  Download,
  Upload,
  Copy,
  Check,
  AlertCircle,
  X,
  FileText,
  Save,
  HardDrive,
  Calendar,
  Coins,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { GameState } from '../game/types';
import { sound } from '../game/audio';

interface SaveLoadModalProps {
  state: GameState;
  isOpen: boolean;
  onClose: () => void;
  onLoadGame: (loadedState: GameState) => void;
}

export const SaveLoadModal: React.FC<SaveLoadModalProps> = ({
  state,
  isOpen,
  onClose,
  onLoadGame,
}) => {
  const [activeTab, setActiveTab] = useState<'save' | 'load'>('save');
  const [copied, setCopied] = useState(false);
  const [pastedJson, setPastedJson] = useState('');
  const [previewSave, setPreviewSave] = useState<GameState | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Validate loaded state object structure
  const validateSaveState = (obj: any): obj is GameState => {
    if (!obj || typeof obj !== 'object') return false;
    if (typeof obj.day !== 'number' || typeof obj.budgetPLN !== 'number') return false;
    if (!obj.tbmKatarzyna || !obj.tbmFaustyna) return false;
    if (!Array.isArray(obj.buildings) || !Array.isArray(obj.techTree)) return false;
    return true;
  };

  // 1. Export save as downloadable text file (.json)
  const handleDownloadSaveFile = () => {
    sound.playClick();
    try {
      const exportData = {
        saveVersion: '1.2.0',
        exportedAt: new Date().toISOString(),
        game: 'Łódzki Tunel Średnicowy - Symulator Kolejowo-Górniczy',
        state: state,
      };

      const jsonStr = JSON.stringify(exportData.state, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      const safeDay = Math.floor(state.day);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      link.href = url;
      link.download = `lodz_tunel_zapis_dzien_${safeDay}_${timestamp}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setSuccessMessage(`Pomyślnie wyeksportowano plik: ${link.download}`);
      setTimeout(() => setSuccessMessage(null), 4000);
    } catch (err: any) {
      setErrorMessage(`Błąd eksportu pliku: ${err?.message || 'Nieznany błąd'}`);
    }
  };

  // 2. Copy JSON state to clipboard
  const handleCopyClipboard = () => {
    sound.playClick();
    try {
      const jsonStr = JSON.stringify(state, null, 2);
      navigator.clipboard.writeText(jsonStr);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMessage('Nie udało się skopiować do schowka.');
    }
  };

  // 3. Handle File Input Upload from local disk
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setPreviewSave(null);

    const file = e.target.files?.[0];
    if (!file) return;

    sound.playClick();
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const parsed = JSON.parse(content);

        // Accept both pure GameState or wrapped export object
        const targetState = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;

        if (validateSaveState(targetState)) {
          setPreviewSave(targetState);
          setSuccessMessage(`Poprawnie odczytano plik "${file.name}". Sprawdź podgląd i kliknij "Wczytaj Grę".`);
        } else {
          setErrorMessage('Błąd: Wybrany plik nie posiada wymaganych pól stanu gry Łódzkiego Tunelu Średnicowego.');
        }
      } catch (err: any) {
        setErrorMessage(`Błąd parsowania pliku tekstowego: ${err?.message || 'Nieprawidłowy format JSON'}`);
      }
    };

    reader.onerror = () => {
      setErrorMessage('Błąd odczytu pliku z dysku lokalnego.');
    };

    reader.readAsText(file);
  };

  // 4. Parse manually pasted JSON text
  const handleParsePastedJson = () => {
    setErrorMessage(null);
    setPreviewSave(null);

    if (!pastedJson.trim()) {
      setErrorMessage('Wklej najpierw tekst zapisu gry w formacie JSON.');
      return;
    }

    try {
      const parsed = JSON.parse(pastedJson.trim());
      const targetState = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;

      if (validateSaveState(targetState)) {
        setPreviewSave(targetState);
        setSuccessMessage('Poprawnie zinterpretowano wklejony tekst JSON. Sprawdź podgląd i kliknij "Wczytaj Grę".');
      } else {
        setErrorMessage('Błąd: Wklejony tekst nie odpowiada strukturze zapisu gry.');
      }
    } catch (err: any) {
      setErrorMessage(`Nieprawidłowa składnia JSON: ${err?.message || 'Błąd formatu'}`);
    }
  };

  // 5. Confirm and apply loaded state
  const handleConfirmLoad = () => {
    if (!previewSave) return;
    sound.playPayout();
    onLoadGame({
      ...previewSave,
      status: 'playing',
      speed: 1,
      logs: [
        {
          id: `log_load_${Date.now()}`,
          day: Math.floor(previewSave.day),
          text: `📂 Wczytano stan gry z pliku: Dzień ${Math.floor(previewSave.day)}, Budżet: ${(previewSave.budgetPLN / 1_000_000).toFixed(1)} mln PLN.`,
          type: 'success',
          timestamp: 'Teraz',
        },
        ...(previewSave.logs || []).slice(0, 45),
      ],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-neutral-100 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-neutral-950 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-tech uppercase tracking-wider text-neutral-100">
                Lokalny Zapis i Odczyt Gry
              </h2>
              <p className="text-xs text-neutral-400 font-mono">
                Bez chmury • Bezpośredni plik tekstowy (.json) na Twoim dysku
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center border-b border-neutral-800 bg-neutral-950/50 px-6 pt-3 gap-2 text-xs font-mono">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('save');
              setErrorMessage(null);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg font-bold border-t border-x transition-all cursor-pointer ${
              activeTab === 'save'
                ? 'bg-neutral-900 border-neutral-700 text-amber-400 shadow-sm'
                : 'bg-transparent border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Save className="w-4 h-4" />
            <span>Zapisz Grę (Eksport do pliku)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setActiveTab('load');
              setErrorMessage(null);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg font-bold border-t border-x transition-all cursor-pointer ${
              activeTab === 'load'
                ? 'bg-neutral-900 border-neutral-700 text-cyan-400 shadow-sm'
                : 'bg-transparent border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Wczytaj Grę (Import z dysku)</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto max-h-[70vh] flex flex-col gap-4">
          {/* Notifications */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5 font-mono">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2.5 font-mono">
              <Check className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>{successMessage}</span>
            </div>
          )}

          {activeTab === 'save' ? (
            /* TAB 1: SAVE / EXPORT */
            <div className="flex flex-col gap-5">
              {/* Current Game Telemetry Summary */}
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Dzień Budowy</div>
                  <div className="text-amber-400 font-bold text-sm">Dzień {Math.floor(state.day)} / {state.maxDays}</div>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Stan Budżetu</div>
                  <div className="text-emerald-400 font-bold text-sm">{(state.budgetPLN / 1_000_000).toFixed(1)} mln PLN</div>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Katarzyna (Ø13m)</div>
                  <div className="text-neutral-200 font-bold text-sm">{Math.round(state.tbmKatarzyna.currentDistanceMeters)} m</div>
                </div>
                <div>
                  <div className="text-[10px] text-neutral-500 uppercase">Faustyna (Ø8.7m)</div>
                  <div className="text-cyan-400 font-bold text-sm">{Math.round(state.tbmFaustyna.currentDistanceMeters)} m</div>
                </div>
              </div>

              {/* Action 1: Download JSON File */}
              <div className="p-4 rounded-xl bg-neutral-950/80 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-neutral-100 flex items-center gap-2">
                    <Download className="w-4 h-4 text-amber-400" />
                    Pobierz Plik Zapisu na Dysk (.json)
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Zapisuje pełny stan placu budowy do czytelnego pliku tekstowego na Twoim komputerze.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadSaveFile}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-tech font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>ZAPISZ PLIK (.JSON)</span>
                </button>
              </div>

              {/* Action 2: Copy to Clipboard */}
              <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-neutral-200 flex items-center gap-2">
                    <Copy className="w-4 h-4 text-neutral-400" />
                    Kopiuj Kod Zapisu do Schowka
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Możesz też skopiować tekst JSON i wkleić go w dowolnym edytorze lub wysłać znajomemu.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyClipboard}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-mono text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Skopiowano!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Kopiuj do Schowka</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* TAB 2: LOAD / IMPORT */
            <div className="flex flex-col gap-5">
              {/* File Input Upload Box */}
              <div className="p-5 rounded-xl border-2 border-dashed border-cyan-500/40 bg-cyan-950/10 hover:bg-cyan-950/20 transition-colors flex flex-col items-center justify-center text-center gap-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".json,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="save-file-input"
                />

                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <Upload className="w-6 h-6" />
                </div>

                <div>
                  <label
                    htmlFor="save-file-input"
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-tech font-bold text-xs transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>WYBIERZ PLIK ZAPISU Z DYSKU (.JSON)</span>
                  </label>
                  <p className="text-[11px] text-neutral-400 mt-2 font-mono">
                    Wybierz wcześniej wygenerowany plik <code className="text-cyan-300">lodz_tunel_zapis_*.json</code>
                  </p>
                </div>
              </div>

              {/* Paste JSON manually (Alternative) */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                  <span>Alternatywnie: Wklej kod JSON ze schowka</span>
                  {pastedJson && (
                    <button
                      type="button"
                      onClick={() => setPastedJson('')}
                      className="text-neutral-500 hover:text-neutral-300"
                    >
                      Wyczyść
                    </button>
                  )}
                </div>
                <textarea
                  rows={3}
                  value={pastedJson}
                  onChange={(e) => setPastedJson(e.target.value)}
                  placeholder="Wklej tutaj zawartość pliku JSON..."
                  className="w-full p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono focus:outline-none focus:border-cyan-500 resize-none"
                />
                <button
                  type="button"
                  onClick={handleParsePastedJson}
                  className="self-end px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono transition-colors cursor-pointer"
                >
                  Zweryfikuj wklejony tekst
                </button>
              </div>

              {/* Preview of Loaded Game State Before Applying */}
              {previewSave && (
                <div className="p-4 rounded-xl bg-neutral-950 border border-cyan-500/50 flex flex-col gap-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-tech uppercase text-cyan-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      Wykryto Prawidłowy Zapis Gry
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">
                      Status: {previewSave.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono bg-neutral-900 p-3 rounded-lg border border-neutral-800">
                    <div>
                      <div className="text-[10px] text-neutral-500 uppercase">Dzień</div>
                      <div className="font-bold text-neutral-100">Dzień {Math.floor(previewSave.day)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-neutral-500 uppercase">Budżet</div>
                      <div className="font-bold text-emerald-400">{(previewSave.budgetPLN / 1_000_000).toFixed(1)} mln PLN</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-neutral-500 uppercase">Katarzyna</div>
                      <div className="font-bold text-amber-400">{Math.round(previewSave.tbmKatarzyna.currentDistanceMeters)} m</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-neutral-500 uppercase">Faustyna</div>
                      <div className="font-bold text-cyan-400">{Math.round(previewSave.tbmFaustyna.currentDistanceMeters)} m</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmLoad}
                    className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-tech font-bold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Check className="w-5 h-5" />
                    <span>ZAŁADUJ STAN I WZNÓW GRĘ</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
          <span>Format: Czysty JSON (UTF-8)</span>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="hover:text-neutral-300"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
};
