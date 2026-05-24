import type { DanceDetails, DanceDto, Movement } from '../types/dance.types';
import { API_BASE_URL } from '../../../shared/config/api';
import { publicFetchJson } from '../../../shared/api/http-client';

export async function getDances(): Promise<DanceDto[]> {
  return publicFetchJson<DanceDto[]>(`${API_BASE_URL}/dances`);
}

export async function getDanceById(danceId: number): Promise<DanceDetails> {
  return publicFetchJson<DanceDetails>(`${API_BASE_URL}/dances/${danceId}`);
}

export async function getMovementsByDanceId(
  danceId: number,
): Promise<Movement[]> {
  return publicFetchJson<Movement[]>(
    `${API_BASE_URL}/dances/${danceId}/movements`,
  );
}