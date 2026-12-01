import { Skybridge } from 'skybridge/server';
import { z } from 'zod';
import { loadEnvFile } from 'node:process';
import { existsSync } from 'node:fs';

import { getMatches } from './api/footballApi.js';
import { buildBracket } from './services/bracket.service.js';
import { formatSeason } from './utils/formatSeason.js';

import { COMPETITION_CODE, MIN_SEASON, MAX_SEASON } from './constants/football.constants.js';

if (existsSync('.env')) {
  loadEnvFile('.env');
}

export const app = new Skybridge({
  name: 'football-bracket-mcp',
  version: '0.0.1',

  handler: (server) =>
    server.registerTool(
      {
        name: 'get-bracket',

        description:
          'Get the UEFA Champions League knockout bracket for a selected season, including matches, aggregate scores and winners.',

        inputSchema: {
          season: z
            .number()
            .int()
            .min(MIN_SEASON)
            .max(MAX_SEASON)
            .describe(
              'The starting year of the season. For example, 2024 means the 2024/25 season.',
            ),
        },

        annotations: {
          title: 'Get tournament bracket',
          readOnlyHint: true,
          destructiveHint: false,
          openWorldHint: true,
        },

        _meta: {
          'openai/toolInvocation/invoking': 'Loading tournament bracket…',

          'openai/toolInvocation/invoked': 'Tournament bracket ready.',
        },

        view: {
          component: 'bracket',
          description: 'Interactive UEFA Champions League tournament bracket',
          csp: {
            resourceDomains: ['https://crests.football-data.org'],
          },
        },
      },

      async ({ season }) => {
        try {
          const response = await getMatches(COMPETITION_CODE, season);

          const bracket = buildBracket(response);

          return {
            structuredContent: { bracket },

            content: [
              {
                type: 'text',
                text: `${bracket.competition.name} ${formatSeason(season)} tournament bracket. Winner: ${bracket.winner?.name ?? 'Not determined'}.`,
              },
            ],

            isError: false,
          };
        } catch (error) {
          console.error('Failed to load bracket:', error);

          return {
            content: [
              {
                type: 'text',
                text: 'Failed to load the tournament bracket. Please try again later.',
              },
            ],

            isError: true,
          };
        }
      },
    ),
});

export type AppType = typeof app;
