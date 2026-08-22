import React, { useState, useEffect, useMemo } from 'react';
import type { SessionSummary, SessionListState, FilterStatus, LayoutMode, SessionId } from '../types.js';
import { ensureMultiSessionStyles } from '../styles.js';
import { MultiChatSplitView } from './MultiChatSplitView.js';
import { Toolbar } from './Toolbar.js';
import { SessionCard } from './SessionCard.js';

export interface MultiSessionViewProps {
  sessionId?: SessionId;
  useSessions?: <T = SessionListState>(selector?: (state: SessionListState) => T) => T;
  sessionsService?: any;
  onOpenSession?: (id: SessionId) => void;
}

export type ViewMode = 'split-chat' | 'overview-grid';

export function MultiSessionView({
  sessionId,
  useSessions,
  sessionsService,
  onOpenSession,
}: MultiSessionViewProps): React.JSX.Element {
  // Ensure styles are mounted
  useEffect(() => {
    ensureMultiSessionStyles();
  }, []);

  // Retrieve session state with selector function
  const sessionListFromHook = useSessions ? useSessions((s) => s) : undefined;

  // Fallback / direct subscription to sessions service
  const [directListState, setDirectListState] = useState<SessionListState>(() => {
    return sessionsService?.list?.get?.() || { ids: [], byId: {}, current: sessionId };
  });

  useEffect(() => {
    if (!sessionsService?.list?.subscribe) return;
    const unsub = sessionsService.list.subscribe(() => {
      setDirectListState(sessionsService.list.get());
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [sessionsService]);

  const sessionListState: SessionListState = sessionListFromHook || directListState || { ids: [], byId: {}, current: sessionId };

  // View mode: default to active side-by-side chats!
  const [viewMode, setViewMode] = useState<ViewMode>('split-chat');

  // Overview Grid State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('all');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('2-split');
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('dsh-multi-session-pinned');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('dsh-multi-session-pinned', JSON.stringify(pinnedIds));
    } catch {
      // Ignore storage errors
    }
  }, [pinnedIds]);

  const togglePin = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const clearPinned = () => setPinnedIds([]);

  const allSessions: SessionSummary[] = useMemo(() => {
    const byId = sessionListState.byId || {};
    return Object.values(byId).filter((s) => !s.blank);
  }, [sessionListState.byId]);

  // Compute status counts
  const counts = useMemo(() => {
    let running = 0;
    let actionNeeded = 0;
    let completed = 0;

    for (const s of allSessions) {
      if (s.running) running++;
      if (s.pendingInteraction) actionNeeded++;
      if (s.completed) completed++;
    }

    return {
      all: allSessions.length,
      running,
      actionNeeded,
      completed,
    };
  }, [allSessions]);

  // Filter and sort sessions for overview mode
  const filteredSessions = useMemo(() => {
    return allSessions
      .filter((s) => {
        if (activeFilter === 'running' && !s.running) return false;
        if (activeFilter === 'action-needed' && !s.pendingInteraction) return false;
        if (activeFilter === 'completed' && !s.completed) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = (s.displayTitle || '').toLowerCase().includes(q);
          const matchId = s.id.toLowerCase().includes(q);
          const matchCwd = (s.cwd || '').toLowerCase().includes(q);
          const matchPreset = (s.agentPreset || '').toLowerCase().includes(q);
          if (!matchTitle && !matchId && !matchCwd && !matchPreset) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const aPinned = pinnedIds.includes(a.id);
        const bPinned = pinnedIds.includes(b.id);
        if (aPinned && !bPinned) return -1;
        if (!aPinned && bPinned) return 1;
        return (b.updatedAt || 0) - (a.updatedAt || 0);
      });
  }, [allSessions, activeFilter, searchQuery, pinnedIds]);

  const gridClass = `dsh-ms-grid dsh-ms-grid-${layoutMode}`;

  return (
    <div className="dsh-multi-session-root">
      {/* Top Mode Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 14px', background: 'var(--dsw-alias-fill-l1, #252528)', borderBottom: '1px solid var(--dsw-alias-border-l2, #333338)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            className={`dsh-ms-filter-btn ${viewMode === 'split-chat' ? 'active' : ''}`}
            onClick={() => setViewMode('split-chat')}
            style={{ fontWeight: 600 }}
          >
            🪟 Side-by-Side Active Chats
          </button>
          <button
            type="button"
            className={`dsh-ms-filter-btn ${viewMode === 'overview-grid' ? 'active' : ''}`}
            onClick={() => setViewMode('overview-grid')}
          >
            📊 Sessions Overview ({allSessions.length})
          </button>
        </div>
      </div>

      {/* Main Body */}
      {viewMode === 'split-chat' ? (
        <MultiChatSplitView
          currentSessionId={sessionId || sessionListState.current}
          allSessions={allSessions}
          sessionsService={sessionsService}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', overflow: 'hidden' }}>
          <Toolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            layoutMode={layoutMode}
            onLayoutChange={setLayoutMode}
            counts={counts}
            pinnedCount={pinnedIds.length}
            onClearPinned={clearPinned}
          />

          <div className="dsh-ms-content-area">
            {filteredSessions.length === 0 ? (
              <div className="dsh-ms-empty-state">
                <span className="dsh-ms-empty-icon">📂</span>
                <span className="dsh-ms-empty-title">No sessions found</span>
                <p>Try adjusting your search query or filter to see more sessions.</p>
              </div>
            ) : (
              <div className={gridClass}>
                {filteredSessions.map((session) => (
                  <SessionCard
                    key={session.id}
                    session={session}
                    jobs={sessionListState.jobsBySession?.[session.id]}
                    isCurrent={session.id === sessionListState.current}
                    isPinned={pinnedIds.includes(session.id)}
                    onTogglePin={() => togglePin(session.id)}
                    onOpen={() => onOpenSession?.(session.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
