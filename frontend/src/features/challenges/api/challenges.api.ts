import { API_BASE_URL } from '../../../shared/config/api';
import { authorizedFetchJson } from '../../../shared/api/http-client';
import type {
  ChallengeTemplate,
  ChallengeDuel,
  DuelProgress,
  CreateDuelDto,
  CreateTemplateDto,
} from '../types/challenges.types';

export function getTemplates(): Promise<ChallengeTemplate[]> {
  return authorizedFetchJson<ChallengeTemplate[]>(
    `${API_BASE_URL}/challenges/templates`,
  );
}

export function createTemplate(dto: CreateTemplateDto): Promise<ChallengeTemplate> {
  return authorizedFetchJson<ChallengeTemplate>(
    `${API_BASE_URL}/challenges/templates`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    },
  );
}

export function getMyDuels(): Promise<ChallengeDuel[]> {
  return authorizedFetchJson<ChallengeDuel[]>(`${API_BASE_URL}/challenges/me`);
}

export function createDuel(dto: CreateDuelDto): Promise<ChallengeDuel> {
  return authorizedFetchJson<ChallengeDuel>(`${API_BASE_URL}/challenges`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
}

export function respondToDuel(
  duelId: number,
  accept: boolean,
): Promise<ChallengeDuel> {
  return authorizedFetchJson<ChallengeDuel>(
    `${API_BASE_URL}/challenges/${duelId}/respond`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accept }),
    },
  );
}

export function getDuelProgress(duelId: number): Promise<DuelProgress> {
  return authorizedFetchJson<DuelProgress>(
    `${API_BASE_URL}/challenges/${duelId}/progress`,
  );
}

export function getPendingInvitations(): Promise<ChallengeDuel[]> {
  return authorizedFetchJson<ChallengeDuel[]>(`${API_BASE_URL}/challenges/invitations`);
}

export function getFinishedDuels(): Promise<ChallengeDuel[]> {
  return authorizedFetchJson<ChallengeDuel[]>(`${API_BASE_URL}/challenges/finished`);
}

export function getAcceptedDuels(): Promise<ChallengeDuel[]> {
  return authorizedFetchJson<ChallengeDuel[]>(`${API_BASE_URL}/challenges/accepted-notifications`);
}