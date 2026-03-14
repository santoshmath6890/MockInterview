# 📋 Pending Tasks: InterviewMock.ai

The project currently has a stunning UI and basic "demo-level" functionality. Below is a breakdown of what's still missing or in a "mock" state.

## 🧠 Core Interview Engine
- [ ] **AI Model Integration**: 
    - [ ] Set up `HF_ACCESS_TOKEN` in `.env` for the Hugging Face Inference API.
    - [ ] Refine the system prompts in `src/ai/prompts/roles.ts` to ensure the AI stays in character and asks behavioral questions.
- [ ] **Resume Contextualization**: 
    - [ ] Implement a real resume parser (PDF/DOCX) using a library like `pdf-parse`.
    - [ ] Pass the parsed resume text to the AI system prompt in `src/app/api/interview/route.ts` so questions are tailored to the user's experience.
- [ ] **Real-time Scoring**: 
    - [ ] Move beyond the length-based mock scoring in `SessionService.calculateRealTimeScore` to sentiment or keyword-based analysis.
- [ ] **Session Reports**: 
    - [ ] Implement the "End Interview & Get Report" flow. This should call `EvaluationService` and navigate to a `/interviews/report/[id]` page.

## 👤 User Management & Persistence
- [ ] **Database Integration**: 
    - [ ] Replace `MOCK_PROGRESS` in `GamificationService` with actual database queries (PostgreSQL/MongoDB).
    - [ ] Connect `NextAuth` to a real adapter (e.g., Prisma Adapter) to store user accounts.
- [ ] **Interview History**: 
    - [ ] Save completed interview logs and scores to the database so they appear in the "Recent History" section of the Dashboard.
- [ ] **Profile Settings**: 
    - [ ] Build a settings page to let users update their "Role", "Experience level", and "Target industry" permanently.

## 🎨 UI/UX Improvements
- [ ] **Fix Interview Room Bugs**:
    - [ ] **Missing Imports**: `InterviewRoom.tsx` needs `Mic` and `Send` icons imported from `lucide-react`.
    - [ ] **Speech Recognition State**: Ensure `isListening` toggles correctly and handles permissions gracefully.
- [ ] **Mentor Page Functionality**:
    - [ ] **Filtering**: Make the category buttons (Engineering, Product, etc.) actually filter the `mentorsData` list.
    - [ ] **Booking Flow**: Implement a modal or new page for scheduling sessions with mentors.
- [ ] **Dashboard Analytics**:
    - [ ] Connect the `AreaChart` in `Analytics.tsx` to the user's actual past interview scores.

## 🚀 Deployment & Ops
- [ ] **Environment Setup**: Create a robust `.env` with keys for Hugging Face, Database URI, and NextAuth Secret.
- [ ] **Mobile Responsiveness**: Verify the "Glassmorphism" layout on smaller screens, particularly the dual-column Dashboard.

---
> [!TIP]
> **Priority Recommendation**: Focus on **Database Integration** and **Resume Parsing** first, as these turn the app from a demo into a personalized tool.
