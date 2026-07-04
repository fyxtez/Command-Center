import { useCallback, useEffect, useState } from 'react';
import type { CommandConfig, NewCommandInput } from '../types';
import { fetchCommands } from '../lib/tauriCommands';
// TODO: import createCommand, updateCommand, deleteCommand, setCommandEnabled
// from '../lib/tauriCommands' once wiring the real calls back in below.

export function useCommands() {
  const [commands, setCommands] = useState<CommandConfig[]>([]);

  useEffect(() => {
    fetchCommands()
      .then(setCommands)
      .catch(() => {
        // TODO: handle fetch error state
      });
  }, []);

  const addCommand = useCallback(async (input: NewCommandInput) => {
    // TODO: replace this local-only record with the one returned by
    // `createCommand(input)` once the backend assigns a real id/actionId.
    const localOnly: CommandConfig = {
      id: `local_${Date.now()}`,
      name: input.name,
      aliases: input.aliases,
      actionId: 'TODO_backend_assigns_this',
      threshold: input.threshold,
      cooldownSeconds: input.cooldownSeconds,
      enabled: true,
      cooldownUntil: null,
      executionCount: 0,
      lastUsedAt: null,
    };
    setCommands((prev) => [...prev, localOnly]);
  }, []);

  const editCommand = useCallback(async (id: string, input: NewCommandInput) => {
    setCommands((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              name: input.name,
              aliases: input.aliases,
              cooldownSeconds: input.cooldownSeconds,
              threshold: input.threshold,
            }
          : c,
      ),
    );
    // TODO: await updateCommand(id, input);
  }, []);

  const removeCommand = useCallback(async (id: string) => {
    setCommands((prev) => prev.filter((c) => c.id !== id));
    // TODO: await deleteCommand(id);
  }, []);

  const toggleCommand = useCallback(async (id: string) => {
    setCommands((prev) =>
      prev.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c)),
    );
    // TODO: await setCommandEnabled(id, /* new enabled value */ true);
  }, []);

  return { commands, addCommand, editCommand, removeCommand, toggleCommand };
}
