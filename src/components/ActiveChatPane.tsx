import React, { useState, useEffect, useRef } from 'react';
import type { SessionSummary, SessionId } from '../types.js';

export interface ActiveChatPaneProps {
  paneIndex: number;
  sessionId: SessionId | undefined;
  allSessions: SessionSummary[];
  sessionsService: any;
  onSelectSession: (newSessionId: SessionId) => void;
  onClosePane?: () => void;
  canClose?: boolean;
}

export function ActiveChatPane({
  paneIndex,
  sessionId,
  allSessions,
  sessionsService,
  onSelectSession,
  onClosePane,
  canClose = false,
}: ActiveChatPaneProps): React.JSX.Element {
  const [inputText, setInputText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedThinking, setExpandedThinking] = useState<Record<string, boolean>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Resolve session face and subscribe to snapshot
  const binding = sessionId && sessionsService?.binding ? sessionsService.binding(sessionId) : undefined;
  const sessionFace = binding?.session;

  const [snapshot, setSnapshot] = useState<any>(() => {
    return sessionFace?.get ? sessionFace.get() : sessionFace?.getSnapshot ? sessionFace.getSnapshot() : null;
  });

  useEffect(() => {
    if (!sessionFace) {
      setSnapshot(null);
      return;
    }

    // Initial snapshot
    setSnapshot(sessionFace.get ? sessionFace.get() : sessionFace.getSnapshot ? sessionFace.getSnapshot() : null);

    // Subscribe to session updates
    if (typeof sessionFace.subscribe === 'function') {
      const unsub = sessionFace.subscribe(() => {
        setSnapshot(sessionFace.get ? sessionFace.get() : sessionFace.getSnapshot ? sessionFace.getSnapshot() : null);
      });
      return () => {
        if (typeof unsub === 'function') unsub();
      };
    }
  }, [sessionFace, sessionId]);

  const currentSummary = allSessions.find((s) => s.id === sessionId);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [snapshot?.nodes, snapshot?.running]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || !sessionFace || isSubmitting) return;

    const text = inputText.trim();
    setInputText('');
    setIsSubmitting(true);

    try {
      if (typeof sessionFace.prompt === 'function') {
        await sessionFace.prompt([{ type: 'text', text }], 'queue');
      }
    } catch (err) {
      console.error(`Failed to send prompt to session ${sessionId}:`, err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCancel = async () => {
    if (!sessionFace?.cancel) return;
    try {
      await sessionFace.cancel();
    } catch (err) {
      console.error(`Failed to cancel session ${sessionId}:`, err);
    }
  };

  const toggleThinking = (key: string) => {
    setExpandedThinking((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="dsh-split-pane">
      {/* Pane Header */}
      <div className="dsh-split-pane-header">
        <div className="dsh-split-header-left">
          <span className="dsh-pane-badge">Pane {paneIndex + 1}</span>
          <select
            className="dsh-pane-session-select"
            value={sessionId || ''}
            onChange={(e) => onSelectSession(e.target.value)}
          >
            <option value="" disabled>
              Select a session...
            </option>
            {allSessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.running ? '🟢 ' : s.pendingInteraction ? '🟡 ' : '🔵 '}
                {s.displayTitle || s.id.slice(0, 16)}
              </option>
            ))}
          </select>
        </div>

        <div className="dsh-split-header-right">
          {currentSummary?.agentPreset && (
            <span className="dsh-ms-preset-tag">{currentSummary.agentPreset}</span>
          )}
          {currentSummary?.running && <span className="dsh-running-pulse-badge">Active</span>}
          {canClose && (
            <button
              type="button"
              className="dsh-ms-icon-btn"
              onClick={onClosePane}
              title="Close this split pane"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Pane Message Timeline */}
      <div className="dsh-split-messages-container">
        {!sessionId ? (
          <div className="dsh-pane-empty">
            <span style={{ fontSize: '32px' }}>💬</span>
            <p>Select a session above to view and chat with it in this pane.</p>
          </div>
        ) : !snapshot?.nodes || snapshot.nodes.length === 0 ? (
          <div className="dsh-pane-empty">
            <span style={{ fontSize: '32px' }}>✨</span>
            <p>No messages yet in this session. Type a prompt below to start!</p>
          </div>
        ) : (
          <div className="dsh-messages-list">
            {snapshot.nodes.map((node: any, idx: number) => {
              const nodeKey = `${node.kind}-${node.seq || idx}`;

              if (node.kind === 'user' || node.kind === 'steering') {
                const textContent = Array.isArray(node.content)
                  ? node.content.map((c: any) => c.text || '').join('\n')
                  : typeof node.content === 'string'
                  ? node.content
                  : JSON.stringify(node.content);

                return (
                  <div key={nodeKey} className="dsh-msg-row dsh-msg-user">
                    <div className="dsh-msg-bubble dsh-bubble-user">
                      <div className="dsh-msg-author">You</div>
                      <div className="dsh-msg-content">{textContent}</div>
                    </div>
                  </div>
                );
              }

              if (node.kind === 'assistant') {
                const blocks = node.blocks || [];
                return (
                  <div key={nodeKey} className="dsh-msg-row dsh-msg-assistant">
                    <div className="dsh-msg-bubble dsh-bubble-assistant">
                      <div className="dsh-msg-author">Assistant</div>
                      <div className="dsh-msg-content">
                        {blocks.map((block: any, bIdx: number) => {
                          if (block.kind === 'reasoning') {
                            const isExpanded = !!expandedThinking[`${nodeKey}-${bIdx}`];
                            return (
                              <div key={bIdx} className="dsh-reasoning-block">
                                <button
                                  type="button"
                                  className="dsh-reasoning-toggle"
                                  onClick={() => toggleThinking(`${nodeKey}-${bIdx}`)}
                                >
                                  <span>💭 Thinking Process</span>
                                  <span>{isExpanded ? '▲ Hide' : '▼ Show'}</span>
                                </button>
                                {isExpanded && (
                                  <div className="dsh-reasoning-content">{block.text}</div>
                                )}
                              </div>
                            );
                          }

                          if (block.kind === 'tool-call') {
                            return (
                              <div key={bIdx} className="dsh-tool-call-badge">
                                <span>🔧 {block.name || 'Tool Call'}</span>
                                {block.argsRaw && (
                                  <code className="dsh-tool-args">{block.argsRaw.slice(0, 100)}</code>
                                )}
                              </div>
                            );
                          }

                          if (block.kind === 'text') {
                            return (
                              <div key={bIdx} className="dsh-text-paragraph">
                                {block.text}
                              </div>
                            );
                          }

                          return null;
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              if (node.kind === 'turn-error') {
                return (
                  <div key={nodeKey} className="dsh-msg-row dsh-msg-error">
                    <div className="dsh-error-alert">
                      <span>⚠️ {node.message || 'Turn error occurred'}</span>
                    </div>
                  </div>
                );
              }

              return null;
            })}

            {snapshot?.running && (
              <div className="dsh-msg-row dsh-msg-assistant">
                <div className="dsh-generating-indicator">
                  <span className="dsh-dot" />
                  <span className="dsh-dot" />
                  <span className="dsh-dot" />
                  <span style={{ fontSize: '12px', marginLeft: '6px', color: 'var(--dsw-alias-label-secondary)' }}>
                    Agent is responding...
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Pane Composer Input */}
      {sessionId && (
        <form className="dsh-split-composer" onSubmit={handleSend}>
          <textarea
            className="dsh-split-input"
            placeholder={
              snapshot?.running
                ? 'Agent is generating... Type to steer'
                : 'Send message to this session (Enter to send)...'
            }
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
          />
          <div className="dsh-split-composer-actions">
            {snapshot?.running ? (
              <button
                type="button"
                className="dsh-composer-btn dsh-cancel-btn"
                onClick={handleCancel}
              >
                ⏹ Stop
              </button>
            ) : (
              <button
                type="submit"
                className="dsh-composer-btn dsh-send-btn"
                disabled={!inputText.trim() || isSubmitting}
              >
                Send ↑
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
