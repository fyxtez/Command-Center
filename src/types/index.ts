// Shared types for the Personal Command Center UI.
// These mirror the concepts in the README (commands, actions, pipeline,
// history) and are intentionally backend-agnostic — once src-tauri exposes
// real commands/events, the payloads should be typed to match these shapes
// (or these should be adjusted to match the payloads, whichever is truer).

export type EngineConnectionStatus = 'connected' | 'connecting' | 'offline';

export interface EngineStatus {
  connection: EngineConnectionStatus;
  commandCount: number;
  actionCount: number;
  activeCooldowns: number;
}

export type CommandStatus = 'EXECUTED' | 'REJECTED' | 'COOLDOWN' | 'DISABLED';

export interface CommandConfig {
  id: string;
  name: string;
  aliases: string[];
  actionId: string;
  threshold: number; // 0..1
  cooldownSeconds: number;
  enabled: boolean;
  cooldownUntil: number | null; // epoch ms, null when not on cooldown
  executionCount: number;
  lastUsedAt: number | null; // epoch ms, null if never used
}

export interface NewCommandInput {
  name: string;
  aliases: string[];
  cooldownSeconds: number;
  threshold: number; // 0..1
}

export interface MatchCandidate {
  commandId: string;
  commandName: string;
  score: number; // 0..1
}

export interface MatchResult {
  recognizedText: string;
  candidates: MatchCandidate[];
  winnerCommandId: string | null;
  status: CommandStatus | null;
  reason: string | null;
}

export type PipelineStageId =
  | 'voice'
  | 'stt'
  | 'normalize'
  | 'match'
  | 'cooldown'
  | 'execute'
  | 'history';

export interface PipelineState {
  activeStage: PipelineStageId | null;
  rejectedStage: PipelineStageId | null;
}

export type ListeningState = 'idle' | 'listening' | 'processing';

// Instantaneous input amplitude, 0..1. Streamed from the backend (mic RMS or
// similar) — this is what actually drives the mic indicator's ring motion
// now, instead of a fake looping CSS animation.
export type AudioLevel = number;

export interface HistoryEntry {
  id: string;
  time: string;
  recognizedText: string;
  matchedCommandId: string | null;
  score: number | null;
  status: CommandStatus;
}