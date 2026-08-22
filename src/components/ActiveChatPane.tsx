import React, { useState, useEffect, useRef } from 'react';
import type { SessionSummary, SessionId } from '../types.js';

export interface ActiveChatPaneProps {
  paneIndex: number;
  sessionId: SessionId | undefined;
  allSessions: SessionSummary[];
  sessionsService: any;
  api?: any;
  onSelectSession: (newSessionId: SessionId) => void;
  onClosePane?: () => void;
  canClose?: boolean;
}

export function ActiveChatPane({
  paneIndex,
  sessionId,
  allSessions,
  sessionsService,
  api,
  onSelectSession,
  onClosePane,
  canClose = false,
}: ActiveChatPaneProps): React.JSX.Element {
  const [inputText, setInputText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedThinking, setExpandedThinking] = useState<Record<string, boolean>>({});
  const [sessionModels, setSessionModels] = useState<any>(null);
  const [modelError, setModelError] = useState<string | null>(null);
  const [isSelectingModel, setIsSelectingModel] = useState(false);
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

  useEffect(() => {
    let cancelled = false;
    setSessionModels(null);
    setModelError(null);
    if (!sessionId || typeof api?.sessions?.models !== 'function') return;

    api.sessions.models({ sessionId }).then((response: any) => {
      if (cancelled) return;
      const result = response?.result;
      if (result?.ok) setSessionModels(result.value);
      else setModelError(result?.error?.message || 'Model list unavailable');
    }).catch((err: any) => {
      if (!cancelled) setModelError(err?.message || 'Model list unavailable');
    });

    return () => { cancelled = true; };
  }, [api, sessionId]);

  const handleModelChange = async (value: string) => {
    if (!value || typeof api?.sessions?.selectModel !== 'function') return;
    const separator = value.indexOf('::');
    const provider = separator >= 0 ? value.slice(0, separator) : '';
    const model = separator >= 0 ? value.slice(separator + 2) : value;
    if (!provider || !model) return;

    const selectedModel = sessionModels?.groups
      ?.find((group: any) => group.id === provider)?.models
      ?.find((candidate: any) => candidate.id === model);
    const reasoningEffort = selectedModel?.reasoning?.defaultEffort;
    setIsSelectingModel(true);
    setModelError(null);
    try {
      const response = await api.sessions.selectModel({
        sessionId,
        provider,
        model,
        ...(reasoningEffort ? { reasoningEffort } : {}),
      });
      const result = response?.result;
      if (!result?.ok) throw new Error(result?.error?.message || 'Model selection failed');
      setSessionModels((prev: any) => ({ ...prev, current: result.value.selected }));
    } catch (err: any) {
      setModelError(err?.message || 'Model selection failed');
    } finally {
      setIsSelectingModel(false);
    }
  };

  const currentModelEntry = sessionModels?.groups
    ?.find((group: any) => group.id === sessionModels?.current?.provider)?.models
    ?.find((model: any) => model.id === sessionModels?.current?.model);
  const reasoningEfforts = currentModelEntry?.reasoning?.efforts || [];

  const handleReasoningChange = async (reasoningEffort: string) => {
    const current = sessionModels?.current;
    if (!current || !reasoningEffort || typeof api?.sessions?.selectModel !== 'function') return;

    setIsSelectingModel(true);
    setModelError(null);
    try {
      const response = await api.sessions.selectModel({
        sessionId,
        provider: current.provider,
        model: current.model,
        reasoningEffort,
      });
      const result = response?.result;
      if (!result?.ok) throw new Error(result?.error?.message || 'Reasoning setting failed');
      setSessionModels((prev: any) => ({ ...prev, current: result.value.selected }));
    } catch (err: any) {
      setModelError(err?.message || 'Reasoning setting failed');
    } finally {
      setIsSelectingModel(false);
    }
  };

  const currentSummary = allSessions.find((s) => s.id === sessionId);
  const latestAssistant = [...(snapshot?.nodes || [])]
    .reverse()
    .find((node: any) => node.kind === 'assistant' && (node.requestConfig || node.provenance));
  const historicalModel = latestAssistant?.requestConfig || latestAssistant?.provenance;
  const visibleModel = sessionModels?.current || historicalModel;
  const visibleModelKey = visibleModel
    ? `${visibleModel.provider || 'unknown'}::${visibleModel.model}`
    : '';
  const modelIsSubagentOwned = modelError?.includes('subagent routing') ?? false;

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
          <span className="dsh-pane-label">{paneIndex + 1}</span>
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
                {s.displayTitle || s.id.slice(0, 16)}
              </option>
            ))}
          </select>
          <select
            className="dsh-pane-model-select"
            value={visibleModelKey}
            onChange={(e) => void handleModelChange(e.target.value)}
            disabled={!sessionModels || isSelectingModel || !!currentSummary?.running}
            title={currentSummary?.running ? 'Stop the session before changing its model' : 'Model for this session'}
            aria-label="Session model"
          >
            <option value="" disabled>
              {modelError ? (modelIsSubagentOwned ? 'Subagent-owned model' : 'Model unavailable') : 'Loading model...'}
            </option>
            {!sessionModels?.current && historicalModel && (
              <option value={visibleModelKey}>{historicalModel.model} · read-only</option>
            )}
            {sessionModels?.current && !sessionModels.groups?.some((group: any) =>
              group.id === sessionModels.current.provider && group.models?.some((model: any) => model.id === sessionModels.current.model)
            ) && (
              <option value={`${sessionModels.current.provider}::${sessionModels.current.model}`}>
                {sessionModels.current.model}
              </option>
            )}
            {sessionModels?.groups?.map((group: any) => (
              <optgroup key={group.id} label={group.name || group.id}>
                {group.models?.map((model: any) => (
                  <option key={`${group.id}::${model.id}`} value={`${group.id}::${model.id}`}>
                    {model.name || model.id}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <select
            className="dsh-pane-reasoning-select"
            value={sessionModels?.current?.reasoningEffort || ''}
            onChange={(e) => void handleReasoningChange(e.target.value)}
            disabled={!sessionModels || reasoningEfforts.length === 0 || isSelectingModel || !!currentSummary?.running}
            title={reasoningEfforts.length === 0 ? 'This model does not expose reasoning levels' : 'Reasoning amount for this session'}
            aria-label="Reasoning amount"
          >
            <option value="">Reasoning off</option>
            {reasoningEfforts.map((effort: any) => (
              <option key={effort.id} value={effort.id}>
                {effort.name || effort.id}
              </option>
            ))}
          </select>
        </div>

        <div className="dsh-split-header-right">
          {currentSummary?.agentPreset && (
            <span className="dsh-ms-preset-tag">{currentSummary.agentPreset}</span>
          )}
          {currentSummary?.running && <span className="dsh-running-pulse-badge">Active</span>}
          {modelError && (
            <span className="dsh-model-error" title={modelError}>
              {modelIsSubagentOwned ? 'Subagent-owned' : 'Model unavailable'}
            </span>
          )}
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
            <span className="dsh-empty-mark" aria-hidden="true" />
            <p>Select a session above to view and chat with it in this pane.</p>
          </div>
        ) : !snapshot?.nodes || snapshot.nodes.length === 0 ? (
          <div className="dsh-pane-empty">
            <span className="dsh-empty-mark dsh-empty-mark-spark" aria-hidden="true" />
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
                                  <span>Thinking process</span>
                                  <span>{isExpanded ? 'Hide' : 'Show'}</span>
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
                                <span>{block.name || 'Tool call'}</span>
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
