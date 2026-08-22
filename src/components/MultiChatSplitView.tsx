import React, { useState, useEffect } from 'react';
import type { SessionSummary, SessionId } from '../types.js';
import { ActiveChatPane } from './ActiveChatPane.js';

export interface MultiChatSplitViewProps {
  currentSessionId?: SessionId;
  allSessions: SessionSummary[];
  sessionsService: any;
  api?: any;
}

function getDefaultPaneSessionIds(
  currentSessionId: SessionId | undefined,
  allSessions: SessionSummary[],
): (SessionId | undefined)[] {
  const validSessions = allSessions.filter((s) => !s.blank);
  const validIds = new Set(validSessions.map((s) => s.id));
  const first = currentSessionId && validIds.has(currentSessionId)
    ? currentSessionId
    : validSessions[0]?.id;
  const second = validSessions.find((s) => s.id !== first)?.id;

  return [first, second];
}

export function MultiChatSplitView({
  currentSessionId,
  allSessions,
  sessionsService,
  api,
}: MultiChatSplitViewProps): React.JSX.Element {
  // Array of session IDs assigned to each split pane (default: 2 panes)
  const [paneSessionIds, setPaneSessionIds] = useState<(SessionId | undefined)[]>(() =>
    getDefaultPaneSessionIds(currentSessionId, allSessions),
  );

  // Sessions can arrive after the slot first mounts. Fill empty/invalid panes
  // without replacing a session the user has already selected.
  useEffect(() => {
    const validIds = new Set(allSessions.filter((s) => !s.blank).map((s) => s.id));
    if (validIds.size === 0) return;

    setPaneSessionIds((prev) => {
      const next = [...prev];
      const first = currentSessionId && validIds.has(currentSessionId)
        ? currentSessionId
        : allSessions.find((s) => !s.blank)?.id;

      if (next.length === 0) return getDefaultPaneSessionIds(currentSessionId, allSessions);
      if (!next[0] || !validIds.has(next[0])) next[0] = first;
      if (next.length > 1 && (!next[1] || !validIds.has(next[1]) || next[1] === next[0])) {
        next[1] = allSessions.find((s) => !s.blank && s.id !== next[0])?.id;
      }
      return next;
    });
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
    if (!unused) return;
    setPaneSessionIds((prev) => [...prev, unused]);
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
      <div
        className="dsh-split-container"
        style={{
          // Keep pane geometry explicit so host flex/grid rules cannot make
          // the children collapse into one full-width pane.
          gridTemplateColumns: `repeat(${paneSessionIds.length}, minmax(0, 1fr))`,
          gridTemplateRows: 'minmax(0, 1fr)',
        }}
      >
        {paneSessionIds.map((sid, idx) => (
          <ActiveChatPane
            key={idx}
            paneIndex={idx}
            sessionId={sid}
            allSessions={allSessions}
            sessionsService={sessionsService}
            api={api}
            onSelectSession={(newId) => handleSelectSession(idx, newId)}
            onClosePane={() => handleClosePane(idx)}
            canClose={paneSessionIds.length > 1}
          />
        ))}
      </div>
    </div>
  );
}
