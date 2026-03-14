# 📊 Database Capacity Planning: 10k Users

Estimating the database size for **10,000 users** on InterviewMock.ai requires looking at three primary data types: **Core Profiles**, **Interview Metadata**, and the "heavy" data: **Full Transcripts**.

---

## 📐 Storage Breakdown Estimates

### 1. User Profiles & Stats
*   **Data**: Names, emails, hashed passwords, readiness scores, streaks, and basic metadata.
*   **Estimate**: ~1 KB per user.
*   **Total**: 1 KB × 10,000 = **10 MB** (Negligible).

### 2. Interview Sessions (Metadata + Reports)
*   **Data**: Session ID, role, difficulty, overall score, and the JSON evaluation report.
*   **Assumptions**: Each user completes an average of 5 interviews.
*   **Estimate**: ~2 KB per session.
*   **Total**: 2 KB × 5 sessions × 10,000 = **100 MB**.

### 3. Chat Transcripts (The Bulk)
*   **Data**: Every AI and User message stored line-by-line.
*   **Assumptions**: 
    *   10 messages per interview.
    *   Avg. 500 characters per message (text + metadata).
    *   5 sessions per user.
*   **Estimate**: 5 KB per interview.
*   **Total**: 5 KB × 5 sessions × 10,000 = **250 MB**.

---

## 📈 Final Estimated Database Size

| Component | Size (10k Users / 50k Sessions) |
| :--- | :--- |
| **User Data** | 10 MB |
| **Interview Metadata** | 100 MB |
| **Transcripts & Messages** | 250 MB |
| **Indexes & Overhead (20%)** | 72 MB |
| **Total Estimated Size** | **~432 MB** |

---

## 🚩 Factors That Could Increase Size
1.  **Resume Storage**: If you store the **raw parsed text** of every resume (avg. 10-20 KB), add **~100-200 MB** to the total if every user uploads one.
2.  **High Frequency Usage**: If power users perform 50+ interviews instead of 5, the "Transcripts" section could grow into the **Gigabyte (GB) range**.
3.  **Logs & Audit Trails**: System logs for security and tracking can often grow faster than actual user data.

---

## 💡 Recommendations for 10k Users
*   **Supabase / Neon (PostgreSQL)**: Their free/entry tiers typically offer **500 MB to 1 GB**, which would be **perfectly sufficient** for your first 10,000 users.
*   **Archiving Strategy**: Once a user has 20+ sessions, you can consider "archiving" the oldest transcripts to a colder storage (like AWS S3 or Supabase Storage) as JSON files to keep the main SQL database lean and fast.
*   **Indexing**: Ensure `userId` and `interviewId` are indexed strictly. At 50,000 session rows, queries without indexes will start to feel sluggish.

> [!NOTE]
> Even with 10k users, your database is relatively small by modern standards. **1 GB of storage is plenty** to get you up and running for a long time.
