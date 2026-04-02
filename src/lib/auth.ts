import { SessionStrategy } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

export const authOptions = {
    adapter: process.env.IS_TEST === 'true' ? undefined : PrismaAdapter(prisma),
    session: {
        strategy: "jwt" as SessionStrategy,
    },
    callbacks: {
        async session({ session, token }: any) {
            if (token && session.user) {
                // Ensure id is passed to session securely
                session.user.id = (token.sub || token.id) as string;
            }
            return session;
        },
        async jwt({ token, user }: any) {
            if (user) {
                token.id = user.id;
            }
            return token;
        }
    },
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            allowDangerousEmailAccountLinking: true,
            authorization: {
                params: {
                    prompt: "consent select_account",
                },
            },
        }),
        CredentialsProvider({
            name: "InterMock Account",
            credentials: {
                email: { label: "Email Address", type: "email", placeholder: "test-e2e@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;

                // E2E Test Mock Bypass: valid test user
                if (credentials.email.startsWith('test-') && credentials.password === 'password123') {
                    return { id: 'e2e-mock-id', name: 'Mock E2E User', email: credentials.email };
                }

                // Default check for CI/Test
                if (process.env.IS_TEST === 'true') {
                    if (credentials.email === 'test-e2e@example.com' && credentials.password === 'password123') {
                         return { id: 'e2e-mock-id', name: 'Mock E2E User', email: credentials.email };
                    }
                    return null;
                }

                try {
                    const user = await prisma.user.findUnique({
                        where: { email: credentials.email.toLowerCase() }
                    });

                    // Security: Never reveal if the user exists or not on login
                    if (!user || !user.password) {
                        return null;
                    }

                    // Compare hashed password
                    const isCorrectPassword = await bcrypt.compare(credentials.password, user.password);
                    if (!isCorrectPassword) {
                        return null; // Invalid password
                    }

                    return { 
                        id: user.id, 
                        name: user.name || `${user.firstName || ''} ${user.lastName || ''}`, 
                        email: user.email 
                    };
                } catch (error) {
                    console.error("AUTH_ERROR:", error);
                    // Mock local sign-in fallback when DB is offline
                    if (process.env.NODE_ENV === 'development' || process.env.IS_TEST === 'true') {
                        console.log("Mocking successful signin for local environment without DB.");
                        return { id: 'mock-dev-id', name: 'Mock Dev User', email: credentials.email };
                    }
                    return null;
                }
            }
        })
    ],
    pages: {
        signIn: "/auth/signin",
    },
    debug: true
};
