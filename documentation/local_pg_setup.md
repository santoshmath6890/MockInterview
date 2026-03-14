# 🐳 Local PostgreSQL with Docker Desktop

Since you've chosen to stay with **PostgreSQL**, here is the exact workflow to get your local environment synced with the project.

---

## 1. Start the Container
Open your terminal (PowerShell or Command Prompt) and run:

```powershell
docker run --name interview-db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres
```
*   **Username**: `postgres`
*   **Password**: `password`
*   **Port**: `5432`

## 2. Configure Environment Variables
Open your `.env` file in the project root and add/update the `DATABASE_URL`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/postgres?schema=public"
```

## 3. Push the Schema
Once Docker shows the container is "Running", tell Prisma to create your tables:

```bash
npx prisma db push
```
> [!TIP]
> This command will create all the tables for Users, Resumes, and Interviews automatically.

## 4. Verify with Prisma Studio
To see your data in a beautiful dashboard, run:

```bash
npx prisma studio
```
It will open a tab in your browser at `http://localhost:5555`.

---

## 🛠️ Next Steps After Setup
Once you have the database running, I can help you:
1.  **Migrate Gamification**: Move the current "Mock Progress" into the real database.
2.  **User Seeding**: Create a few "Mock" users so your dashboard isn't empty on the first run.
3.  **Resume Integration**: Start saving those PDF uploads to the `Resume` table.

---

**Let me know once Docker is ready and you've run `npx prisma db push`!**
