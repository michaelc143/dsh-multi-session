/**
 * DeepSeek Harness Multi-Session View Plugin - Host Entry Point
 *
 * This plugin registers the host-side manifest for the multi-session side-by-side view.
 * The browser client half is discovered via package.json exports["./client"] and dsh.client.
 */

import type { Context } from '@deepseek-ai/cordis';

export function apply(_ctx: Context): void {
  // Host-side lifecycle hook for multi-session view plugin
}

export * from './types.js';
