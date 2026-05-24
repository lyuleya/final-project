import type { NextFunction, Request, Response } from 'express';
import { challengesService } from '../services/challenges.service.js';
import { parseIdOrThrow } from '../utils/parse-id.js';
import { BadRequestError } from '../errors/http-errors.js';
import { getIo } from '../socket/socket.js';

export const challengesController = {
  async getTemplates(request: Request, response: Response, next: NextFunction) {
    try {
      const templates = await challengesService.getTemplates();
      response.json(templates);
    } catch (error) {
      next(error);
    }
  },

  async createTemplate(request: Request, response: Response, next: NextFunction) {
    try {
      const template = await challengesService.createCustomTemplate(
        request.userId,
        request.body,
      );
      response.status(201).json(template);
    } catch (error) {
      next(error);
    }
  },

  async createDuel(request: Request, response: Response, next: NextFunction) {
    try {
      const duel = await challengesService.createDuel(request.userId, {
        template_id: parseIdOrThrow(request.body.template_id, 'template_id'),
        opponent_id: parseIdOrThrow(request.body.opponent_id, 'opponent_id'),
      });

      getIo()
        .to(`user:${duel.opponent_id}`)
        .emit('challenge:invited', { duel });

      response.status(201).json(duel);
    } catch (error) {
      next(error);
    }
  },

  async respondToDuel(request: Request, response: Response, next: NextFunction) {
    try {
      const duelId = parseIdOrThrow(request.params.duelId, 'duel id');

      const { accept } = request.body;
      if (typeof accept !== 'boolean') {
        throw new BadRequestError('accept must be a boolean');
      }

      const duel = await challengesService.respondToDuel(
        duelId,
        request.userId,
        accept,
      );

      const io = getIo();
      const event = accept ? 'challenge:accepted' : 'challenge:declined';
      io.to(`user:${duel.initiator_id}`).emit(event, { duel });
      io.to(`user:${duel.opponent_id}`).emit(event, { duel });

      if (accept) {
        io.to(`user:${duel.opponent_id}`).emit('challenge:started', { duel });
      }

      response.json(duel);
    } catch (error) {
      next(error);
    }
  },

  async getMyDuels(request: Request, response: Response, next: NextFunction) {
    try {
      const duels = await challengesService.getDuelsByUser(request.userId);
      response.json(duels);
    } catch (error) {
      next(error);
    }
  },

  async getPendingInvitations(request: Request, response: Response, next: NextFunction) {
    try {
      const invitations = await challengesService.getPendingInvitations(request.userId);
      response.json(invitations);
    } catch (error) {
      next(error);
    }
  },

  async getAcceptedDuels(request: Request, response: Response, next: NextFunction) {
    try {
      const duels = await challengesService.getAcceptedDuels(request.userId);
      response.json(duels);
    } catch (error) {
      next(error);
    }
  },

  async getFinishedDuels(request: Request, response: Response, next: NextFunction) {
    try {
      const duels = await challengesService.getFinishedDuels(request.userId);
      response.json(duels);
    } catch (error) {
      next(error);
    }
  },

  async getDuelProgress(request: Request, response: Response, next: NextFunction) {
    try {
      const duelId = parseIdOrThrow(request.params.duelId, 'duel id');
      await challengesService.checkAndResolve(duelId);
      const progress = await challengesService.getDuelProgress(duelId, request.userId);
      response.json(progress);
    } catch (error) {
      next(error);
    }
  },
};