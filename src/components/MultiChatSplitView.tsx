import React, { useState, useEffect } from 'react';
import type { SessionSummary, SessionId } from '../types.js';
import { ActiveChatPane } from './ActiveChatPane.js';

export interface MultiChatSplitViewProps {
  currentSessionId?: SessionId;
  allSessions: SessionSummary[];
  sessionsService: any;
}

export function MultiChatSplitView({
  currentSessionId,
  allSessions,
  sessionsService,
}: MultiChatSplitViewProps): React.JSX.Element {
  // Array of session IDs assigned to each split pane (default: 2 panes)
  const [paneSessionIds, setPaneSessionIds] = useState<(SessionId | undefined)[]>(() => {
    const validSessions = allSessions.filter((s) => !s.blank);
    const first = currentSessionId || validSessions[0]?.id;
    const second = validSessions.find((s) => s.id !== first)?.id || validSessions[1]?.id;
    return [first, second];
  });

  // If currentSessionId changed and pane 0 was empty, initialize it
  useEffect(() => {
    if (paneSessionIds.length === 0 || (paneSessionIds[0] === undefined && currentSessionId)) {
      const validSessions = allSessions.filter((s) => !s.blank);
      const first = currentSessionId || validSessions[0]?.id;
      const second = validSessions.find((s) => s.id !== first)?.id || validSessions[1]?.id;
      setPaneSessionIds([first, second]);
    }
  }, [currentSessionId, allSessions]);

  const handleSelectSession = (paneIdx: number, newId: SessionId) => {
    setPaneSessionIds((prev) => {
      const copy = [...prev];
      copy[paneIdx] = newId;
      return copy;
    });
  };

  const handleAddPane = () => {
    if (paneSessionIds.length >= 4) return;
    const validSessions = allSessions.filter((s) => !s.blank);
    const unused = validSessions.find((s) => !paneSessionIds.includes(s.id))?.id;
    setPaneSessionIds((prev) => [...prev, unused || validSessions[0]?.id]);
  };

  const handleClosePane = (paneIdx: number) => {
    if (paneSessionIds.length <= 1) return;
    setPaneSessionIds((prev) => prev.filter((_, idx) => idx !== paneIdx));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%', flex: 1, minHeight: 0 }}>
      {/* Top Split Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 14px', background: 'var(--dsw-alias-fill-l2, #252528)', borderBottom: '1px solid var(--dsw-alias-border-l2, #333338)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--dsw-alias-label-secondary, #cccccc)' }}>
          <span style={{ fontWeight: 600, color: 'var(--dsw-alias-label-primary, #ffffff)' }}>Side-by-Side Chats:</span>
          <span>{paneSessionIds.length} Active {paneSessionIds.length === 1 ? 'Pane' : 'Panes'}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {paneSessionIds.length < 4 && (
            <button
              type="button"
              className="dsh-ms-filter-btn"
              onClick={handleAddPane}
              title="Add another chat pane side-by-side"
            >
              ➕ Add Split Pane
            </button>
          )}
        </div>
      </div>

      {/* Side-by-Side Split Panes */}
      <div className="dsh-split-container">
        {paneSessionIds.map((sid, idx) => (
          <ActiveChatPane
            key={idx}
            paneIndex={idx}
            sessionId={sid}
            allSessions={allSessions}
            sessionsService={sessionsService}
            onSelectSession={(newId) => handleSelectSession(idx, newId)}
            onClosePane={() => handleClosePane(idx)}
            canClose={paneSessionIds.length > 1}
          />
        ))}
      </div>
    </div>
  );
}
