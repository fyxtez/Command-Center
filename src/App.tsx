import { useState } from 'react';
import { Toolbar } from './components/Toolbar/Toolbar';
import { EngineStatus } from './components/EngineStatus/EngineStatus';
import { MicIndicator } from './components/MicIndicator/MicIndicator';
import { Pipeline } from './components/Pipeline/Pipeline';
import { CommandMatches } from './components/CommandMatches/CommandMatches';
import { Drawer } from './components/Drawer/Drawer';
import { HistoryPanel } from './components/HistoryPanel/HistoryPanel';
import { SettingsPanel } from './components/SettingsPanel/SettingsPanel';
import { useEngineStatus } from './hooks/useEngineStatus';
import { useCommands } from './hooks/useCommands';
import { useHistory } from './hooks/useHistory';
import { useListeningState } from './hooks/useListeningState';
import { usePipelineState } from './hooks/usePipelineState';
import { useMatchResult } from './hooks/useMatchResult';
import { useAudioLevel } from './hooks/useAudioLevel';
import './App.css';

function App() {
  const [historyOpen, setHistoryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const engineStatus = useEngineStatus();
  const listeningState = useListeningState();
  const audioLevel = useAudioLevel();
  const pipelineState = usePipelineState();
  const matchResult = useMatchResult();
  const history = useHistory();
  const { commands, addCommand, editCommand, removeCommand, toggleCommand } = useCommands();

  return (
    <div className="app">
      <div className="wrap">
        <Toolbar onOpenHistory={() => setHistoryOpen(true)} onOpenSettings={() => setSettingsOpen(true)} />

        <EngineStatus status={engineStatus} />

        <MicIndicator
          state={listeningState}
          audioLevel={audioLevel}
          onClick={() => {
            // TODO: see MicIndicator.tsx — wire to a real backend action, if any.
          }}
        />

        <Pipeline state={pipelineState} />

        <CommandMatches result={matchResult} />

        <div className="footnote">
          {/* TODO: remove once this is a real, wired-up app */}
          UI skeleton — not yet connected to a Tauri backend.
        </div>
      </div>

      <Drawer open={settingsOpen} title="settings" onClose={() => setSettingsOpen(false)}>
        <SettingsPanel
          commands={commands}
          onAdd={addCommand}
          onEdit={editCommand}
          onRemove={removeCommand}
          onToggle={toggleCommand}
        />
      </Drawer>

      <Drawer
        open={historyOpen}
        title="history"
        onClose={() => setHistoryOpen(false)}
        headerExtra={<span className="drawer-count">{history.length} entries</span>}
      >
        <HistoryPanel entries={history} />
      </Drawer>
    </div>
  );
}

export default App;