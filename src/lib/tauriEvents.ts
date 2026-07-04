import { listen, type UnlistenFn } from '@tauri-apps/api/event';
import type {
  ListeningState,
  PipelineState,
  MatchResult,
  HistoryEntry,
  EngineStatus,
  AudioLevel,
} from '../types';

// Keeps the import "used" until the real listen() calls below are
// uncommented — remove this once at least one TODO is filled in.
void listen;

// Event name strings below are placeholders — confirm/rename them to match
// whatever the Rust side actually emits once it exists. Each function
// currently registers no real listener and returns a no-op unlisten fn, so
// hooks that call these are safe to mount with no backend running.

export async function onListeningStateChange(
  _callback: (state: ListeningState) => void,
): Promise<UnlistenFn> {
  // TODO: return listen<ListeningState>('engine://listening-state', (e) => _callback(e.payload));
  return () => {};
}

export async function onPipelineUpdate(
  _callback: (state: PipelineState) => void,
): Promise<UnlistenFn> {
  // TODO: return listen<PipelineState>('engine://pipeline', (e) => _callback(e.payload));
  return () => {};
}

export async function onMatchResult(
  _callback: (result: MatchResult) => void,
): Promise<UnlistenFn> {
  // TODO: return listen<MatchResult>('engine://match-result', (e) => _callback(e.payload));
  return () => {};
}

export async function onHistoryAppended(
  _callback: (entry: HistoryEntry) => void,
): Promise<UnlistenFn> {
  // TODO: return listen<HistoryEntry>('engine://history-entry', (e) => _callback(e.payload));
  return () => {};
}

export async function onEngineStatusChange(
  _callback: (status: EngineStatus) => void,
): Promise<UnlistenFn> {
  // TODO: return listen<EngineStatus>('engine://status', (e) => _callback(e.payload));
  return () => {};
}

// Expected to fire frequently (e.g. every ~50-100ms) while the mic is open,
// carrying a single 0..1 amplitude/RMS value. This is what the mic
// indicator's rings pulse to — there's no client-side animation loop
// simulating this anymore, so if this never fires, the rings just sit
// still, which is the correct/honest behavior with no backend connected.
export async function onAudioLevelChange(
  _callback: (level: AudioLevel) => void,
): Promise<UnlistenFn> {
  // TODO: return listen<AudioLevel>('engine://audio-level', (e) => _callback(e.payload));
  return () => {};
}