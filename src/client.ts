/**
 * DeepSeek Harness Multi-Session View Plugin - Client Entry Point
 *
 * Implements Approach 1: Registers a 'Multi-Session' tab in the conversation view slot.
 */

import React from 'react';
import type { Context } from '@deepseek-ai/cordis';
import { MultiSessionView } from './components/MultiSessionView.js';

export const inject = ['slots', 'sessions', 'connection'] as const;

export function apply(ctx: Context): void {
  const slots = (ctx as any).slots || ctx.get('slots');
  const sessions = (ctx as any).sessions || ctx.get('sessions');
  const connection = (ctx as any).connection || ctx.get('connection');

  if (!slots) {
    return;
  }

  // Register the Multi-Session tab in the conversation view slot
  slots.inject('conversation.view', () => {
    return slots.register(
      {
        name: 'conversation.view',
        id: 'multi-session',
        order: 20,
        label: 'Multi-Session',
        scope: 'session',
      },
      function MultiSessionConversationView(props: any) {
        return React.createElement(MultiSessionView, {
          sessionId: props.sessionId,
          useSessions: props.useSessions,
          sessionsService: sessions,
          api: connection?.api,
          onOpenSession: (targetSessionId: string) => {
            try {
              if (sessions && typeof sessions.open === 'function') {
                sessions.open(targetSessionId);
              }
            } catch (err) {
              console.error('Failed to switch session:', err);
            }
          },
        });
      }
    );
  });
}
