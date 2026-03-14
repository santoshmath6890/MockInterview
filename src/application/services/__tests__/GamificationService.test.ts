import { describe, it, expect, beforeEach } from 'vitest';
import { GamificationService } from '../GamificationService';

describe('GamificationService', () => {
    it('should return initial progress', () => {
        const progress = GamificationService.getProgress();
        expect(progress).toBeDefined();
        expect(progress.readinessScore).toBe(78);
    });

    it('should increment total interviews when recorded', async () => {
        const initialCount = GamificationService.getProgress().totalInterviews;
        await GamificationService.recordInterviewCompletion(90);
        expect(GamificationService.getProgress().totalInterviews).toBe(initialCount + 1);
    });

    it('should update readiness score proportional to interview score', async () => {
        const initialScore = GamificationService.getProgress().readinessScore;
        await GamificationService.recordInterviewCompletion(100);
        const updatedScore = GamificationService.getProgress().readinessScore;
        expect(updatedScore).toBeGreaterThan(initialScore);
        expect(updatedScore).toBeCloseTo(initialScore + 10, 1);
    });
});
