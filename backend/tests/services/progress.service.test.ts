import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotFoundError } from '../../src/errors/http-errors.js';
import { progressService } from '../../src/services/progress.service.js';

const mocks = vi.hoisted(() => ({
  movementsRepository: {
    findById: vi.fn(),
  },
  progressRepository: {
    findByUserIdAndMovementId: vi.fn(),
    markCompleted: vi.fn(),
    createCompleted: vi.fn(),
    createIncomplete: vi.fn(),
    markIncomplete: vi.fn(),
    findCompletedByUserIdAndDanceId: vi.fn(),
    getCompletedCountPerDance: vi.fn(),
  },
  achievementsService: {
    checkMovesAchievements: vi.fn(),
    checkDanceAchievements: vi.fn(),
    checkStreakAchievements: vi.fn(),
  },
  achievementsRepository: {
    findByKeys: vi.fn(),
  },
  challengesService: {
    checkAndResolve: vi.fn(),
  },
  challengesRepository: {
    findDuelsByUserId: vi.fn(),
    findDuelById: vi.fn(),
  },
}));

vi.mock('../../src/repositories/movements.repository.js', () => ({
  movementsRepository: mocks.movementsRepository,
}));

vi.mock('../../src/repositories/progress.repository.js', () => ({
  progressRepository: mocks.progressRepository,
}));

vi.mock('../../src/services/achievements.service.js', () => ({
  achievementsService: mocks.achievementsService,
}));

vi.mock('../../src/repositories/achievements.repository.js', () => ({
  achievementsRepository: mocks.achievementsRepository,
}));

vi.mock('../../src/services/challenges.service.js', () => ({
  challengesService: mocks.challengesService,
}));

vi.mock('../../src/repositories/challenges.repository.js', () => ({
  challengesRepository: mocks.challengesRepository,
}));

describe('progressService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.movementsRepository.findById.mockResolvedValue({ id: 15 });
    mocks.progressRepository.findByUserIdAndMovementId.mockResolvedValue(null);
    mocks.progressRepository.createCompleted.mockResolvedValue({ id: 1, is_completed: true });
    mocks.progressRepository.markCompleted.mockResolvedValue({ id: 2, is_completed: true });
    mocks.progressRepository.createIncomplete.mockResolvedValue({ id: 3, is_completed: false });
    mocks.progressRepository.markIncomplete.mockResolvedValue({ id: 4, is_completed: false });
    mocks.achievementsService.checkMovesAchievements.mockResolvedValue([]);
    mocks.achievementsService.checkDanceAchievements.mockResolvedValue([]);
    mocks.achievementsService.checkStreakAchievements.mockResolvedValue([]);
    mocks.achievementsRepository.findByKeys.mockResolvedValue([]);
    mocks.challengesRepository.findDuelsByUserId.mockResolvedValue([]);
  });

  it('creates completed progress and returns no achievements when none are unlocked', async () => {
    const result = await progressService.markMovementCompleted(1, 15);

    expect(mocks.progressRepository.createCompleted).toHaveBeenCalledWith(1, 15);
    expect(result).toEqual({ progress: { id: 1, is_completed: true }, newAchievements: [], resolvedDuel: null });
  });

  it('marks existing progress completed and loads unlocked achievements', async () => {
    mocks.progressRepository.findByUserIdAndMovementId.mockResolvedValue({ id: 55 });
    mocks.achievementsService.checkMovesAchievements.mockResolvedValue(['first_move']);
    mocks.achievementsService.checkDanceAchievements.mockResolvedValue(['first_dance']);
    mocks.achievementsService.checkStreakAchievements.mockResolvedValue(['streak_3']);
    mocks.achievementsRepository.findByKeys.mockResolvedValue([{ key: 'first_move' }, { key: 'first_dance' }, { key: 'streak_3' }]);

    const result = await progressService.markMovementCompleted(1, 15);

    expect(mocks.progressRepository.markCompleted).toHaveBeenCalledWith(55);
    expect(mocks.achievementsRepository.findByKeys).toHaveBeenCalledWith(['first_move', 'first_dance', 'streak_3']);
    expect(result.newAchievements).toHaveLength(3);
  });

  it('throws NotFoundError when completing or uncompleting a missing movement', async () => {
    mocks.movementsRepository.findById.mockResolvedValue(null);

    await expect(progressService.markMovementCompleted(1, 999)).rejects.toThrow(NotFoundError);
    await expect(progressService.markMovementIncomplete(1, 999)).rejects.toThrow(NotFoundError);
  });

  it('creates incomplete progress when no progress record exists', async () => {
    await expect(progressService.markMovementIncomplete(1, 15)).resolves.toEqual({ id: 3, is_completed: false });
    expect(mocks.progressRepository.createIncomplete).toHaveBeenCalledWith(1, 15);
  });

  it('marks existing progress incomplete', async () => {
    mocks.progressRepository.findByUserIdAndMovementId.mockResolvedValue({ id: 77 });

    await expect(progressService.markMovementIncomplete(1, 15)).resolves.toEqual({ id: 4, is_completed: false });
    expect(mocks.progressRepository.markIncomplete).toHaveBeenCalledWith(77);
  });

  it('resolves the first active duel that becomes completed', async () => {
    mocks.challengesRepository.findDuelsByUserId.mockResolvedValue([
      { id: 1, status: 'completed' },
      { id: 2, status: 'active' },
      { id: 3, status: 'active' },
    ]);
    mocks.challengesRepository.findDuelById
      .mockResolvedValueOnce({ id: 2, status: 'active' })
      .mockResolvedValueOnce({ id: 3, status: 'completed' });

    await expect(progressService.resolveActiveDuel(1)).resolves.toEqual({ id: 3, status: 'completed' });
    expect(mocks.challengesService.checkAndResolve).toHaveBeenCalledWith(2);
    expect(mocks.challengesService.checkAndResolve).toHaveBeenCalledWith(3);
  });

  it('returns null when there are no completed active duels', async () => {
    mocks.challengesRepository.findDuelsByUserId.mockResolvedValue([{ id: 2, status: 'active' }]);
    mocks.challengesRepository.findDuelById.mockResolvedValue({ id: 2, status: 'active' });

    await expect(progressService.resolveActiveDuel(1)).resolves.toBeNull();
  });

  it('delegates read methods to the repository', () => {
    progressService.getCompletedProgressByDanceId(1, 6);
    progressService.getCompletedCountPerDance(1);

    expect(mocks.progressRepository.findCompletedByUserIdAndDanceId).toHaveBeenCalledWith(1, 6);
    expect(mocks.progressRepository.getCompletedCountPerDance).toHaveBeenCalledWith(1);
  });
});
