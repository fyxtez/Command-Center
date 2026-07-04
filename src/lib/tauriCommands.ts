import { invoke } from '@tauri-apps/api/core';
import type { CommandConfig, NewCommandInput, EngineStatus, HistoryEntry } from '../types';

// Keeps the import "used" until the real invoke() calls below are
// uncommented — remove this once at least one TODO is filled in.
void invoke;

// Every function below is a stub. None of them call `invoke` yet — they
// return empty/default data so the UI renders correctly with nothing
// connected. Once the corresponding #[tauri::command] handlers exist in
// src-tauri, uncomment the real call and delete the placeholder return.

export async function fetchEngineStatus(): Promise<EngineStatus> {
  // TODO: return invoke<EngineStatus>('get_engine_status');
  return {
    connection: 'offline',
    commandCount: 0,
    actionCount: 0,
    activeCooldowns: 0,
  };
}

export async function fetchCommands(): Promise<CommandConfig[]> {
  // TODO: return invoke<CommandConfig[]>('list_commands');
  return [];
}

export async function createCommand(_input: NewCommandInput): Promise<CommandConfig> {
  // TODO: return invoke<CommandConfig>('create_command', { input: _input });
  throw new Error('createCommand: backend not connected yet');
}

export async function updateCommand(_id: string, _input: NewCommandInput): Promise<CommandConfig> {
  // TODO: return invoke<CommandConfig>('update_command', { id: _id, input: _input });
  throw new Error('updateCommand: backend not connected yet');
}

export async function deleteCommand(_id: string): Promise<void> {
  // TODO: return invoke('delete_command', { id: _id });
}

export async function setCommandEnabled(_id: string, _enabled: boolean): Promise<void> {
  // TODO: return invoke('set_command_enabled', { id: _id, enabled: _enabled });
}

export async function fetchHistory(): Promise<HistoryEntry[]> {
  // TODO: return invoke<HistoryEntry[]>('list_history');
  return [];
}
