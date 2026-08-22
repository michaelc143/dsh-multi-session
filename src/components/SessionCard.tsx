import React from 'react';
import type { SessionSummary, JobView } from '../types.js';

export interface SessionCardProps {
  session: SessionSummary;
  jobs?: readonly JobView[];
  isCurrent: boolean;
  isPinned: boolean;
  onTogglePin: () => void;
  onOpen: () => void;
}

function formatRelativeTime(timestamp: number): string {
  if (!timestamp) return 'recently';
  const diffMs = Date.now() - timestamp;
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}h ago`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay}d ago`;
}

export function SessionCard({
  session,
  jobs = [],
  isCurrent,
  isPinned,
  onTogglePin,
  onOpen,
}: SessionCardProps): React.JSX.Element {
  let statusClass = 'dsh-ms-status-idle';
  let statusText = 'Idle';

  if (session.running) {
    statusClass = 'dsh-ms-status-running';
    statusText = 'Running';
  } else if (session.pendingInteraction) {
    statusClass = 'dsh-ms-status-action';
    statusText = `Needs ${session.pendingInteraction}`;
  } else if (session.completed) {
    statusClass = 'dsh-ms-status-completed';
    statusText = 'Completed';
  }

  const activeJobs = jobs.filter((j) => j.running !== false);

  return (
    <div
      className={`dsh-ms-card ${isCurrent ? 'is-current' : ''} ${isPinned ? 'is-pinned' : ''}`}
    >
      <div className="dsh-ms-card-header">
        <div className="dsh-ms-card-header-left">
          <span
            className={`dsh-ms-status-indicator ${statusClass}`}
            title={`Status: ${statusText}`}
          />
          <span className="dsh-ms-card-title" title={session.displayTitle || session.id}>
            {session.displayTitle || session.id}
          </span>
          {session.agentPreset && (
            <span className="dsh-ms-preset-tag" title="Agent Preset">
              {session.agentPreset}
            </span>
          )}
        </div>

        <div className="dsh-ms-card-header-right">
          <button
            type="button"
            className="dsh-ms-icon-btn"
            onClick={onTogglePin}
            title={isPinned ? 'Unpin from top' : 'Pin to top'}
          >
            {isPinned ? '📌' : '📍'}
          </button>
        </div>
      </div>

      <div className="dsh-ms-card-body">
        <div className="dsh-ms-meta-row">
          <span className="dsh-ms-meta-label">ID</span>
          <span className="dsh-ms-code-badge" title={session.id}>
            {session.id.length > 16 ? `${session.id.slice(0, 16)}…` : session.id}
          </span>
        </div>

        {session.cwd && (
          <div className="dsh-ms-meta-row">
            <span className="dsh-ms-meta-label">CWD</span>
            <span className="dsh-ms-code-badge" title={session.cwd}>
              {session.cwd}
            </span>
          </div>
        )}

        {session.pendingInteraction && (
          <div className="dsh-ms-alert-badge dsh-ms-alert-approval">
            <span>⚠️</span>
            <span>Waiting for user {session.pendingInteraction}</span>
          </div>
        )}

        {activeJobs.length > 0 && (
          <div className="dsh-ms-alert-badge dsh-ms-alert-jobs">
            <span>⚙️</span>
            <span>
              {activeJobs.length} active background {activeJobs.length === 1 ? 'task' : 'tasks'}
            </span>
          </div>
        )}
      </div>

      <div className="dsh-ms-card-footer">
        <span className="dsh-ms-time-label">Updated {formatRelativeTime(session.updatedAt)}</span>
        <button
          type="button"
          className="dsh-ms-open-btn"
          onClick={onOpen}
          title="Open and focus this session"
        >
          <span>{isCurrent ? 'Viewing' : 'Focus Session'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
