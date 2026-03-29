import { describe, it, expect } from 'vitest';
import { QuizGeneratorService } from '../QuizGeneratorService';
import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root
dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

describe('QuizGeneratorService (Integration)', () => {
    it('should generate a quiz using Hugging Face', async () => {
        if (!process.env.HF_ACCESS_TOKEN) {
            console.warn('Skipping AI test: No HF_ACCESS_TOKEN found');
            return;
        }

        try {
            const result = await QuizGeneratorService.generateQuiz('JavaScript', 'Easy', 3);
            console.log('AI Response Description:', result.description);
            expect(result.questions).toBeDefined();
            expect(result.questions.length).toBe(3);
            expect(result.description).toBeDefined();
        } catch (error) {
            console.error('AI Test Failed:', error);
            throw error;
        }
    }, 30000); // 30s timeout
});
