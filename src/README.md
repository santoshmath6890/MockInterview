# InterviewMock.ai - Layered Architecture

This project follows a layered architecture to ensure scalability and high-performance AI integration.

## 📁 Source Structure

### 1. Presentation Layer (`src/app` & `src/components`)
- **App Router**: Routes, layouts, and page-specific logic.
- **Components**: Reusable UI elements (Navigation, Cards, etc.) grouped in component folders.

### 2. Application Layer (`src/application`)
- **Services**: Business logic, session management, and adaptive difficulty algorithms.

### 3. AI & ML Layer (`src/ai`)
- **Models**: NLP intent detection and STAR format analysis.
- **Prompts**: Engineered AI personas and instruction templates.

### 4. Data Layer (`src/data`)
- **Models**: Database schemas (PostgreSQL/MongoDB).
- **Repositories**: Data access and transcript storage.

### 5. Integration Layer (`src/integrations`)
- **Auth**: NextAuth configuration and SSO.
- **Scheduling**: Calendar APIs (Calendly/Zoom).
- **Parser**: Resume and LinkedIn profile extraction.

### 6. Admin & Ops Layer (`src/admin`)
- **Monitoring**: Analytics and logging infrastructure.
- **Management**: User and content moderation tools.

### 🌐 Others
- `src/lib`: Common utility functions.
- `src/styles`: Global CSS and design tokens.
