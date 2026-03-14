# 🗄️ Database Strategy & Schema: InterviewMock.ai

For a scalable, performance-driven application like **InterviewMock.ai**, I recommend using **PostgreSQL** coupled with **Prisma ORM**. PostgreSQL is the industry standard for relational data (users, sessions, scores), while Prisma provides typesafe database access, making development remarkably efficient.

---

## 🏛️ Why PostgreSQL + Prisma?
1.  **Relational Integrity**: Perfect for mapping **Users** to their **Interviews** and **Badges**.
2.  **JSONB Support**: Ideal for storing AI-generated feedback and metadata within a structured record.
3.  **Type Safety**: Automatically generates TypeScript interfaces from your schema, preventing runtime database errors.

---

## 🏗️ Proposed Prisma Schema (`schema.prisma`)

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// --- USER MODELS ---

model User {
  id              String           @id @default(cuid())
  name            String?
  email           String           @unique
  emailVerified   DateTime?
  image           String?
  accounts        Account[]
  sessions        Session[]
  
  // Profile Context
  targetRole      String?          // SWE, PM, UX
  experienceLevel String?          // Junior, Senior, Lead
  
  // Progress & Stats
  readinessScore  Float            @default(0.0)
  streakCount     Int              @default(0)
  lastActive      DateTime         @default(now())
  
  // Relations
  resumes         Resume[]         // Max 3 resumes per user
  interviews      Interview[]
  unlockedBadges  UserBadge[]
}

model Resume {
  id              String           @id @default(cuid())
  userId          String
  user            User             @relation(fields: [userId], references: [id])
  
  fileName        String
  fileUrl         String           // Link to the original PDF/DOCX
  fileSize        Int              // In bytes
  parsedText      String?          @db.Text // Cached text for AI context
  createdAt       DateTime         @default(now())
  isPrimary       Boolean          @default(false)
}

// --- INTERVIEW MODELS ---

model Interview {
  id              String           @id @default(cuid())
  userId          String
  user            User             @relation(fields: [userId], references: [id])
  
  role            String           // e.g., "Software Engineer"
  difficulty      String           // "Senior", "Junior"
  createdAt       DateTime         @default(now())
  
  overallScore    Float?           // 0.0 - 10.0
  feedback        String?          @db.Text
  
  // STAR Breakdown (JSON storage)
  evaluationData  Json?            // { "situation": 8, "task": 7, ... }
  
  // Full Conversation History
  messages        ChatMessage[]
}

model ChatMessage {
  id              String           @id @default(cuid())
  interviewId     String
  interview       Interview        @relation(fields: [interviewId], references: [id])
  
  role            String           // "ai" or "user"
  content         String           @db.Text
  timestamp       DateTime         @default(now())
}

// --- GAMIFICATION MODELS ---

model Badge {
  id              String           @id @default(cuid())
  name            String           @unique
  description     String
  icon            String           // Emoji or SVG path
  users           UserBadge[]
}

model UserBadge {
  userId          String
  badgeId         String
  unlockedAt      DateTime         @default(now())
  
  user            User             @relation(fields: [userId], references: [id])
  badge           Badge            @relation(fields: [badgeId], references: [id])

  @@id([userId, badgeId])
}

// --- NEXTAUTH MODELS ---

model Account {
  id                 String  @id @default(cuid())
  userId             String
  type               String
  provider           String
  providerAccountId  String
  refresh_token      String?  @db.Text
  access_token       String?  @db.Text
  expires_at         Int?
  token_type         String?
  scope              String?
  id_token           String?  @db.Text
  session_state      String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

---

## 🛠️ Implementation Steps
1.  **Initialize Prisma**: Run `npx prisma init`.
2.  **Provision Cloud DB**: Set up a free-tier database on **Supabase** or **Neon.tech**.
3.  **Sync Schema**: Run `npx prisma db push` to create the tables.
4.  **Connect NextAuth**: Update `src/app/api/auth/[...nextauth]/route.ts` to use the `@next-auth/prisma-adapter`.

> [!TIP]
> **Why JSON for Evaluation?**: Storing the score breakdown (`starBreakdown`) as a JSON field gives you flexibility. If you decide to add more metrics (like "Tone" or "Technical Accuracy") later, you won't need to change the database schema—just the JSON payload!

---

**Would you like me to start setting up the Prisma client and NextAuth adapter for you?**
