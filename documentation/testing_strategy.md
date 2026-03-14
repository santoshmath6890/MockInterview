# 🧪 Test Automation Strategy: InterviewMock.ai

To ensure the reliability of your AI interview platform, I recommend a multi-layered testing approach. Since you are using Next.js, the most modern and efficient combination is **Vitest** (for logic) and **Playwright** (for user flows).

---

## 🏗️ 1. Core Testing Stack

| Test Type | Recommended Tool | Purpose |
| :--- | :--- | :--- |
| **Unit / Service** | **Vitest** + **Testing Library** | Testing `SessionService`, `EvaluationService`, and individual UI components. |
| **End-to-End (E2E)** | **Playwright** | Testing the full "Happy Path": Config ➡️ Resume Upload ➡️ Interview Room ➡️ Result. |
| **AI Evaluation** | **Custom Assertions** | Validating that AI responses contain expected keywords or follow a specific JSON structure. |

---

## 🛠️ 2. Recommended Test Scenarios

### 🟢 Unit Tests (Service Logic)
- **Gamification Logic**: Verify that completing an interview correctly increments the `readinessScore` in `GamificationService`.
- **Session State**: Ensure `SessionService` correctly handles the transition from "Initial AI Message" to "User Response".
- **Resume Parsing**: Mock the PDF parsing logic to ensure special characters don't break the prompt generation.

### 🔵 E2E Tests (User Experience)
- **Resume Limit Logic**: Attempt to upload 4 resumes and verify that the 4th upload is blocked/alerted.
- **Role Selection**: Click "UX Designer", proceed to the room, and verify the AI initiates a design-specific interview.
- **Voice Toggle**: Enable voice mode and verify that the `SpeechSynthesis` API is triggered.

---

## 📝 3. Example Test Implementation

### Unit Test: `GamificationService.test.ts`
```typescript
import { describe, it, expect } from 'vitest';
import { GamificationService } from '@/application/services/GamificationService';

describe('GamificationService', () => {
    it('should increment total interviews when recorded', async () => {
        const initialCount = GamificationService.getProgress().totalInterviews;
        await GamificationService.recordInterviewCompletion(85);
        expect(GamificationService.getProgress().totalInterviews).toBe(initialCount + 1);
    });

    it('should update readiness score based on performance', async () => {
        const initialScore = GamificationService.getProgress().readinessScore;
        await GamificationService.recordInterviewCompletion(100);
        expect(GamificationService.getProgress().readinessScore).toBeGreaterThan(initialScore);
    });
});
```

### E2E Test: `resume-management.spec.ts` (Playwright)
```typescript
import { test, expect } from '@playwright/test';

test('should enforce the 3-resume upload limit', async ({ page }) => {
  await page.goto('/interviews/start');

  // Upload 3 dummy resumes
  for (let i = 1; i <= 3; i++) {
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.click('text=Upload New');
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles({
      name: `resume${i}.pdf`,
      mimeType: 'application/pdf',
      buffer: Buffer.from('dummy content'),
    });
  }

  // Verify the limit message and disabled button
  const uploadButton = page.locator('text=Upload New');
  await expect(uploadButton).toBeDisabled();
  await expect(page.locator('text=Max limit reached')).toBeVisible();
});
```

---

## 🚀 4. How to Set This Up

1.  **Install Dependencies**:
    ```bash
    npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @playwright/test
    ```
2.  **Vitest Config**: Create a `vitest.config.ts` to handle the Next.js aliases (`@/*`).
3.  **CI/CD Integration**: Add a GitHub Action to run these tests automatically on every Pull Request.

> [!TIP]
> **Testing AI is tricky**: Since AI responses are non-deterministic, use **Mocks** for your API calls during standard tests, and separate "Evaluation Tests" to verify the quality of the AI persona separately.

---

**Would you like me to generate the actual configuration files (vitest.config.ts and playwright.config.ts) to get you started?**
