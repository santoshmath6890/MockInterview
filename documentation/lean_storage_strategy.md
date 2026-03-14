# 🍃 Ultra-Lean Storage Strategy: InterviewMock.ai

To keep your storage footprint as small as possible (ideally staying within **Free Tiers** forever), we can implement the following "Thin Data" principles.

---

## 1. 📄 Text-Only Resumes (The 100x Efficiency)
Instead of storing the original `.pdf` or `.docx` file (which can be 500KB - 2MB each), we will **parse it on the client/edge** and only store the **plain text**.
*   **Result**: 2,000 KB file ➡️ **5 KB** of plain text.
*   **Storage Saved**: ~99% per user.

## 2. 💬 Smart Transcript Handling
Transcripts are your highest growth area. We can use a **"Summarize & Archive"** approach:
*   **Active Sessions**: Keep full word-for-word transcripts for the user's last 3 interviews.
*   **Older Sessions**: Use the AI to generate a **3-paragraph summary** and a score breakdown, then **delete the 5,000-word transcript**.
*   **Why?**: Users rarely read word-for-word transcripts from 6 months ago, but they care about the feedback and score history.

## 3. 🖼️ SVG & Iconography over Images
Continue our current trend of avoiding binary images:
*   **User Avatars**: Use generating patterns (e.g., [DiceBear](https://dicebear.com/)) or Emojis.
*   **Badges**: Use **SVG code** stored as strings in the DB or hardcoded in the frontend. SVGs take up virtually zero database space compared to PNGs.

## 4. 🧮 Incremental Stat Updates
Instead of the database calculating your "Average Score" by searching through 1,000 rows every time you load the dashboard:
*   **The Strategy**: Store a `totalPoints` and `interviewCount` on the `User` table. Update them exactly once when an interview ends.
*   **Efficiency**: One row read ➡️ Hundreds of rows avoided.

## 5. 📉 No "Bloat" Tables
*   **Logging**: Do not store debug logs (like "User clicked button X") in your SQL database. Use a free service like **Axiom** or **Sentry** for that.
*   **Session Data**: Use **JWT (JSON Web Tokens)** for authentication. JWTs are stored in the user's browser, meaning your database doesn't need a "Sessions" table to track who is logged in.

---

## 🛠️ Comparison: Standard vs. Ultra-Lean (10k Users)

| Metric | Standard Approach | Ultra-Lean Approach |
| :--- | :--- | :--- |
| **Resume Storage** | 10 GB (Binary) | **50 MB (Text)** |
| **History Storage** | 2 GB (Full logs) | **200 MB (Summaries)** |
| **Assets** | 500 MB (Images) | **0 MB (Code/Emoji)** |
| **Total Size** | **~12.5 GB** | **~250 MB** |

> [!TIP]
> **Priority #1**: When we implement the Resume feature, let's incorporate a text-conversion step immediately. This is the single biggest "Storage Win" you can achieve.

---

**Would you like me to create a "Text-Extraction" utility that converts PDF uploads to simple strings for this purpose?**
