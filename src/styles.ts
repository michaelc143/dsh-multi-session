/**
 * Scoped styles for DSH Multi-Session Plugin using DSH CSS tokens with safe fallbacks
 */

export const MULTI_SESSION_STYLES = `
:root {
  --dsh-ms-bg: #1f1f1d;
  --dsh-ms-surface: #252523;
  --dsh-ms-surface-raised: #2b2b28;
  --dsh-ms-border: rgba(255, 255, 255, 0.1);
  --dsh-ms-text: #f1f0eb;
  --dsh-ms-text-muted: #a5a39b;
  --dsh-ms-accent: #c7a879;
}

.dsh-multi-session-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  flex: 1;
  min-height: 0;
  min-width: 0;
  box-sizing: border-box;
  background: var(--dsh-ms-bg);
  color: var(--dsh-ms-text);
  font-family: var(--dsw-font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
  overflow: hidden;
}

.dsh-ms-mode-bar {
  display: flex;
  align-items: center;
  padding: 8px 18px;
  background: var(--dsh-ms-bg);
  border-bottom: 1px solid var(--dsh-ms-border);
  flex-shrink: 0;
}

.dsh-ms-mode-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dsh-ms-mode-tabs .dsh-ms-filter-btn {
  background: transparent;
  border: 0;
  border-radius: 4px;
  color: var(--dsh-ms-text-muted);
  padding: 6px 9px;
  font-weight: 500;
}

.dsh-ms-mode-tabs .dsh-ms-filter-btn:hover {
  background: var(--dsh-ms-surface);
  color: var(--dsh-ms-text);
}

.dsh-ms-mode-tabs .dsh-ms-filter-btn.active {
  background: transparent;
  color: var(--dsh-ms-text);
  box-shadow: inset 0 -1px var(--dsh-ms-accent);
}

/* Toolbar */
.dsh-ms-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 16px;
  background: var(--dsw-alias-fill-l1, #252528);
  border-bottom: 1px solid var(--dsw-alias-border-l2, #333336);
  flex-shrink: 0;
}

.dsh-ms-toolbar-left, .dsh-ms-toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.dsh-ms-search-input {
  background: var(--dsw-alias-fill-l2, #2c2c30);
  border: 1px solid var(--dsw-alias-border-l1, #3e3e42);
  border-radius: 6px;
  color: var(--dsw-alias-label-primary, #ffffff);
  padding: 6px 10px;
  font-size: 13px;
  outline: none;
  min-width: 180px;
  transition: border-color 0.15s ease;
}

.dsh-ms-search-input:focus {
  border-color: var(--dsw-accent-primary, #4a90e2);
}

.dsh-ms-filter-btn {
  background: var(--dsw-alias-fill-l2, #2c2c30);
  border: 1px solid var(--dsw-alias-border-l2, #38383c);
  color: var(--dsw-alias-label-secondary, #cccccc);
  padding: 5px 10px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.15s ease;
}

.dsh-ms-filter-btn:hover {
  background: var(--dsw-alias-fill-l3, #38383e);
  color: var(--dsw-alias-label-primary, #ffffff);
}

.dsh-ms-filter-btn.active {
  background: var(--dsw-accent-primary, #4a90e2);
  color: #ffffff;
  border-color: var(--dsw-accent-primary, #4a90e2);
  font-weight: 600;
}

.dsh-ms-layout-select {
  background: var(--dsw-alias-fill-l2, #2c2c30);
  border: 1px solid var(--dsw-alias-border-l1, #3e3e42);
  color: var(--dsw-alias-label-primary, #ffffff);
  border-radius: 6px;
  padding: 5px 8px;
  font-size: 12px;
  cursor: pointer;
  outline: none;
}

.dsh-ms-badge-count {
  background: rgba(255, 255, 255, 0.15);
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 11px;
}

/* Grid & Layouts */
.dsh-ms-content-area {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  box-sizing: border-box;
}

.dsh-ms-grid {
  display: grid;
  gap: 16px;
  width: 100%;
  height: 100%;
}

.dsh-ms-grid-auto {
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  align-content: start;
}

.dsh-ms-grid-2-split {
  grid-template-columns: repeat(2, 1fr);
  align-content: stretch;
}

.dsh-ms-grid-3-split {
  grid-template-columns: repeat(3, 1fr);
  align-content: stretch;
}

.dsh-ms-grid-4-split {
  grid-template-columns: repeat(4, 1fr);
  align-content: stretch;
}

.dsh-ms-grid-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Session Card */
.dsh-ms-card {
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-fill-l1, #232326);
  border: 1px solid var(--dsw-alias-border-l2, #333338);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: var(--dsw-shadow-lv1, 0 2px 8px rgba(0, 0, 0, 0.3));
  transition: all 0.2s ease;
  min-height: 220px;
}

.dsh-ms-card:hover {
  border-color: var(--dsw-alias-border-l1, #4f4f56);
  box-shadow: var(--dsw-shadow-lv2, 0 4px 16px rgba(0, 0, 0, 0.45));
}

.dsh-ms-card.is-current {
  border-color: var(--dsw-accent-primary, #4a90e2);
  box-shadow: 0 0 0 1px var(--dsw-accent-primary, #4a90e2);
}

.dsh-ms-card.is-pinned {
  border-left: 4px solid var(--dsw-accent-primary, #4a90e2);
}

.dsh-ms-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  background: var(--dsw-alias-fill-l2, #2a2a2e);
  border-bottom: 1px solid var(--dsw-alias-border-l2, #36363b);
  gap: 8px;
}

.dsh-ms-card-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow: hidden;
  flex: 1;
}

.dsh-ms-card-header-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.dsh-ms-status-indicator {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dsh-ms-status-running {
  background: #10b981;
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
  animation: dsh-ms-pulse 2s infinite;
}

.dsh-ms-status-action {
  background: #f59e0b;
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.6);
  animation: dsh-ms-pulse 1.5s infinite;
}

.dsh-ms-status-completed {
  background: #3b82f6;
}

.dsh-ms-status-idle {
  background: #6b7280;
}

@keyframes dsh-ms-pulse {
  0% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.15); }
  100% { opacity: 1; transform: scale(1); }
}

.dsh-ms-card-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #ffffff);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-ms-preset-tag {
  background: var(--dsw-alias-fill-l3, #38383f);
  color: var(--dsw-alias-label-secondary, #cccccc);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
  text-transform: uppercase;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.dsh-ms-icon-btn {
  background: transparent;
  border: none;
  color: var(--dsw-alias-label-secondary, #aaaaaa);
  padding: 4px 6px;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dsh-ms-icon-btn:hover {
  background: var(--dsw-alias-fill-l3, #3c3c42);
  color: var(--dsw-alias-label-primary, #ffffff);
}

.dsh-ms-card-body {
  padding: 14px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary, #b8b8be);
}

.dsh-ms-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  word-break: break-all;
}

.dsh-ms-meta-label {
  color: var(--dsw-alias-label-tertiary, #888890);
  min-width: 60px;
  font-size: 11px;
  text-transform: uppercase;
}

.dsh-ms-code-badge {
  background: var(--dsw-alias-fill-l2, #29292d);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 11px;
  color: var(--dsw-alias-label-primary, #e2e2e8);
}

.dsh-ms-alert-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.dsh-ms-alert-approval {
  background: rgba(245, 158, 11, 0.15);
  border: 1px solid rgba(245, 158, 11, 0.4);
  color: #fbbf24;
}

.dsh-ms-alert-jobs {
  background: rgba(59, 130, 246, 0.15);
  border: 1px solid rgba(59, 130, 246, 0.35);
  color: #60a5fa;
}

.dsh-ms-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: var(--dsw-alias-fill-l2, #27272b);
  border-top: 1px solid var(--dsw-alias-border-l2, #333338);
  gap: 8px;
}

.dsh-ms-open-btn {
  background: var(--dsw-accent-primary, #4a90e2);
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-ms-open-btn:hover {
  opacity: 0.9;
}

.dsh-ms-time-label {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #7e7e86);
}

/* Empty State */
.dsh-ms-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  color: var(--dsw-alias-label-secondary, #9999a0);
  gap: 12px;
}

.dsh-ms-empty-icon {
  font-size: 40px;
  opacity: 0.7;
}

.dsh-ms-empty-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #ffffff);
}

/* =========================================================================
   Active Split Chat Pane Styles (Side-by-Side Dual Chat)
   ========================================================================= */
.dsh-split-container {
  display: grid !important;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  height: 0;
  width: 100%;
  gap: 12px;
  padding: 12px;
  box-sizing: border-box;
  overflow: hidden;
}

.dsh-split-pane {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: none;
  min-width: 0;
  min-height: 0;
  height: auto;
  box-sizing: border-box;
  background: var(--dsh-ms-bg);
  border: 1px solid var(--dsh-ms-border);
  border-radius: 6px;
  overflow: hidden;
}

.dsh-split-pane-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: var(--dsh-ms-surface);
  border-bottom: 1px solid var(--dsh-ms-border);
  gap: 10px;
  flex-shrink: 0;
}

.dsh-split-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.dsh-split-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.dsh-pane-label {
  color: var(--dsh-ms-text-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.dsh-pane-session-select {
  background: transparent;
  border: 0;
  color: var(--dsh-ms-text);
  border-radius: 4px;
  padding: 4px 6px;
  font-size: 13px;
  font-weight: 600;
  outline: none;
  cursor: pointer;
  flex: 1;
  min-width: 0;
  text-overflow: ellipsis;
}

.dsh-pane-session-select:focus {
  outline: 1px solid var(--dsh-ms-accent);
}

.dsh-pane-model-select {
  max-width: 180px;
  min-width: 100px;
  background: transparent;
  border: 0;
  border-radius: 4px;
  color: var(--dsh-ms-text-muted);
  padding: 4px 6px;
  font-size: 11px;
  outline: none;
  cursor: pointer;
  text-overflow: ellipsis;
}

.dsh-pane-model-select:hover:not(:disabled),
.dsh-pane-model-select:focus {
  color: var(--dsh-ms-text);
  outline: 1px solid var(--dsh-ms-border);
}

.dsh-pane-model-select:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.dsh-pane-reasoning-select {
  max-width: 105px;
  min-width: 84px;
  background: transparent;
  border: 0;
  border-radius: 4px;
  color: var(--dsh-ms-text-muted);
  padding: 4px 5px;
  font-size: 10px;
  outline: none;
  cursor: pointer;
  text-overflow: ellipsis;
}

.dsh-pane-reasoning-select:hover:not(:disabled),
.dsh-pane-reasoning-select:focus {
  color: var(--dsh-ms-text);
  outline: 1px solid var(--dsh-ms-border);
}

.dsh-pane-reasoning-select:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.dsh-model-error {
  color: #e08b83;
  font-size: 10px;
  white-space: nowrap;
}

.dsh-running-pulse-badge {
  color: var(--dsh-ms-accent);
  font-size: 11px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
  animation: none;
}

.dsh-split-messages-container {
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 0;
}

.dsh-pane-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--dsw-alias-label-tertiary, #777780);
  text-align: center;
  gap: 10px;
  font-size: 13px;
}

.dsh-messages-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

.dsh-msg-row {
  display: flex;
  width: 100%;
}

.dsh-msg-user {
  justify-content: flex-end;
}

.dsh-msg-assistant {
  justify-content: flex-start;
}

.dsh-msg-bubble {
  max-width: 760px;
  border-radius: 0;
  padding: 0;
  font-size: 14px;
  line-height: 1.65;
  word-break: break-word;
}

.dsh-bubble-user {
  max-width: 82%;
  padding: 10px 14px;
  background: var(--dsh-ms-surface-raised);
  color: var(--dsh-ms-text);
  border-radius: 6px;
}

.dsh-bubble-assistant {
  background: transparent;
  color: var(--dsh-ms-text);
}

.dsh-msg-author {
  font-size: 10px;
  font-weight: 700;
  margin-bottom: 7px;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.dsh-msg-content {
  white-space: pre-wrap;
}

.dsh-reasoning-block {
  margin: 6px 0;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.25);
  border-left: 2px solid var(--dsh-ms-accent);
  overflow: hidden;
}

.dsh-reasoning-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: none;
  color: var(--dsh-ms-accent);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  cursor: pointer;
}

.dsh-reasoning-content {
  padding: 8px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #cccccc);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  white-space: pre-wrap;
}

.dsh-tool-call-badge {
  display: flex;
  flex-direction: column;
  background: var(--dsh-ms-surface);
  border: 1px solid var(--dsh-ms-border);
  border-radius: 6px;
  padding: 5px 8px;
  margin: 6px 0;
  font-size: 12px;
  color: var(--dsh-ms-text-muted);
  gap: 3px;
}

.dsh-tool-args {
  font-family: monospace;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, #cccccc);
  white-space: normal;
  overflow-wrap: anywhere;
}

.dsh-error-alert {
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #f87171;
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 12px;
}

.dsh-generating-indicator {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: transparent;
  color: var(--dsh-ms-text-muted);
  border-radius: 4px;
}

.dsh-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsh-ms-accent);
  animation: dsh-ms-pulse 1.2s infinite;
}

.dsh-dot:nth-child(2) { animation-delay: 0.2s; }
.dsh-dot:nth-child(3) { animation-delay: 0.4s; }

/* Split Composer Form */
.dsh-split-composer {
  display: flex;
  flex-direction: column;
  padding: 12px 16px 14px;
  background: var(--dsh-ms-surface);
  border-top: 1px solid var(--dsh-ms-border);
  gap: 8px;
  flex-shrink: 0;
}

.dsh-split-input {
  background: var(--dsh-ms-bg);
  border: 1px solid var(--dsh-ms-border);
  border-radius: 5px;
  color: var(--dsh-ms-text);
  padding: 10px 12px;
  font-size: 13px;
  font-family: inherit;
  resize: none;
  outline: none;
  transition: border-color 0.15s;
}

.dsh-split-input:focus {
  border-color: var(--dsh-ms-accent);
}

.dsh-split-composer-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.dsh-composer-btn {
  border: none;
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.dsh-send-btn {
  background: transparent;
  color: var(--dsh-ms-accent);
  border: 1px solid var(--dsh-ms-border);
}

.dsh-send-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.dsh-send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dsh-cancel-btn {
  background: transparent;
  border: 1px solid rgba(220, 38, 38, 0.45);
  color: #ffffff;
}

.dsh-empty-mark {
  width: 8px;
  height: 8px;
  border: 1px solid var(--dsh-ms-accent);
  border-radius: 50%;
  opacity: 0.8;
}

.dsh-empty-mark-spark {
  border-radius: 2px;
  transform: rotate(45deg);
}

`;

/**
 * Inject the styles into document head if not already present
 */
export function ensureMultiSessionStyles(): void {
  if (typeof document === 'undefined') return;
  const STYLE_ID = 'dsh-multi-session-plugin-styles';
  if (document.getElementById(STYLE_ID)) return;

  const styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  styleEl.textContent = MULTI_SESSION_STYLES;
  document.head.appendChild(styleEl);
}
