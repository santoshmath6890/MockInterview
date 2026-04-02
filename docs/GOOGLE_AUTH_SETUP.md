# Google Authentication Implementation Guide

This documentation outlines the steps and configurations implemented to successfully enable the "Continue with Google" OAuth sign-in flow for the MockInterview application.

## 1. Environment Variables Configuration
To authenticate users via Google, the application requires an active Google Cloud Project with an OAuth Consent Screen and OAuth 2.0 Web Client credentials.

The following variables were added to the `.env` file:
```env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="secret596245mockinterview"

# Google OAuth Credentials
GOOGLE_CLIENT_ID="982869306230-gfunp07lnddnh2cijjij1tn0p6ro4g01.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="<your-google-client-secret-here>"
```
*Note: `NEXTAUTH_SECRET` is crucial for JSON Web Encryption (JWE) to work during local development and hot-reloading.*

## 2. NextAuth Provider Setup
The `GoogleProvider` was added and configured within the NextAuth configuration file (`src/lib/auth.ts`). 

### Key configurations applied:
1. **`allowDangerousEmailAccountLinking`**: 
   - **Why**: By default, NextAuth prevents OAuth accounts from automatically linking to existing accounts created via standard Email/Password credentials to prevent account hijacking.
   - **Fix**: Setting this to `true` allows users who previously created normal accounts to securely automatically link their newly authenticated Google account if the email addresses match.

2. **Account Picker Forced (`prompt: "consent select_account"`)**: 
   - **Why**: Google often skips the account picker if a user is already logged into a single Google Account on the browser, which makes it impossible to select a different Google account for testing or switching users.
   - **Fix**: Adding the `authorization` parameter explicitly forces the "Choose an account" screen every time the "Continue with Google" button is clicked.

```typescript
import GoogleProvider from "next-auth/providers/google";

providers: [
    GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID || "",
        clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        allowDangerousEmailAccountLinking: true,
        authorization: {
            params: {
                prompt: "consent select_account", // Forces account picker
            },
        },
    }),
    // ...other providers
]
```

## 3. Debugging Enhancements
To assist in tracing authentication failures (such as `OAuthAccountNotLinked` or `JWEDecryptionFailed`), NextAuth debugging was explicitly enabled:
```typescript
export const authOptions = {
    // ... config
    debug: true
};
```

## 4. Prisma Schema Compatibility
The existing Prisma schema (`prisma/schema.prisma`) was verified to ensure it possessed the required NextAuth/Prisma integration models:
- `Account` table (caches OAuth specific tokens and IDs)
- `Session` table
- `User` table
- `VerificationToken` table

No modifications were necessary here as the adapter schema baseline was already correctly implemented.
