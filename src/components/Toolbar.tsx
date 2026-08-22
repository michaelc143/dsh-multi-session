import React from 'react';
import type { FilterStatus, LayoutMode } from '../types.js';

export interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  layoutMode: LayoutMode;
  onLayoutChange: (layout: LayoutMode) => void;
  counts: {
    all: number;
    running: number;
    actionNeeded: number;
    completed: number;
  };
  pinnedCount: number;
  onClearPinned: () => void;
}

export function Toolbar({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  layoutMode,
  onLayoutChange,
  counts,
  pinnedCount,
  onClearPinned,
}: ToolbarProps): React.JSX.Element {
  return (
    <div className="dsh-ms-toolbar">
      <div className="dsh-ms-toolbar-left">
        <input
          type="text"
          className="dsh-ms-search-input"
          placeholder="Filter by title, ID, cwd..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <button
          type="button"
          className={`dsh-ms-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All <span className="dsh-ms-badge-count">{counts.all}</span>
        </button>

        <button
          type="button"
          className={`dsh-ms-filter-btn ${activeFilter === 'running' ? 'active' : ''}`}
          onClick={() => onFilterChange('running')}
        >
          🟢 Running <span className="dsh-ms-badge-count">{counts.running}</span>
        </button>

        <button
          type="button"
          className={`dsh-ms-filter-btn ${activeFilter === 'action-needed' ? 'active' : ''}`}
          onClick={() => onFilterChange('action-needed')}
        >
          🟡 Action Needed <span className="dsh-ms-badge-count">{counts.actionNeeded}</span>
        </button>

        <button
          type="button"
          className={`dsh-ms-filter-btn ${activeFilter === 'completed' ? 'active' : ''}`}
          onClick={() => onFilterChange('completed')}
        >
          🔵 Done <span className="dsh-ms-badge-count">{counts.completed}</span>
        </button>
      </div>

      <div className="dsh-ms-toolbar-right">
        {pinnedCount > 0 && (
          <button
            type="button"
            className="dsh-ms-filter-btn"
            onClick={onClearPinned}
            title="Clear all pinned session cards"
          >
            📌 Pinned ({pinnedCount}) ✕
          </button>
        )}

        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
          <span>Layout:</span>
          <select
            className="dsh-ms-layout-select"
            value={layoutMode}
            onChange={(e) => onLayoutChange(e.target.value as LayoutMode)}
          >
            <option value="2-split">2 Split (Side-by-Side)</option>
            <option value="3-split">3 Split</option>
            <option value="4-split">4 Split</option>
            <option value="auto">Auto Grid</option>
            <option value="list">List View</option>
          </select>
        </label>
      </div>
    </div>
  );
}
