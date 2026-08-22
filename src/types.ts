/**
 * Types for DSH Multi-Session Side-by-Side View Plugin
 */

export type SessionId = string;

export type PendingInteractionStatus = 'approval' | 'plan-review' | 'question';

export interface JobView {
  jobId: string;
  kind?: string;
  label?: string;
  running?: boolean;
  status?: string;
}

export interface SessionSummary {
  id: SessionId;
  title?: string;
  displayTitle: string;
  cwd?: string;
  agentPreset?: string;
  parentId?: SessionId;
  origin?: 'subagent';
  running: boolean;
  pendingInteraction?: PendingInteractionStatus;
  completed?: boolean;
  blank: boolean;
  updatedAt: number;
  projectionValues?: Record<string, unknown>;
}

export interface SessionListState {
  ids: SessionId[];
  byId: Record<SessionId, SessionSummary>;
  current: SessionId | undefined;
  phase?: string;
  jobsBySession?: Record<SessionId, readonly JobView[]>;
}

export type FilterStatus = 'all' | 'running' | 'action-needed' | 'completed';

export type LayoutMode = 'auto' | '2-split' | '3-split' | '4-split' | 'list';

export interface MultiSessionViewProps {
  sessionId?: SessionId;
  useSessions?: () => SessionListState;
  onOpenSession?: (id: SessionId) => void;
}
