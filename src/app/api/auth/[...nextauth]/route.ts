import NextAuth, { SessionStrategy } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/db";

export const authOptions = {
    adapter: PrismaAdapter(prisma),
    session: {
        strategy: "jwt" as SessionStrategy,
    },
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
        CredentialsProvider({
            name: "InterMock Account",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "user@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email) return null;

<<<<<<< HEAD
                try {
                    // Try to find or create the mock user in the real DB
                    let user = await prisma.user.findUnique({
                        where: { email: credentials.email }
                    });

                    if (!user) {
                        user = await prisma.user.create({
                            data: {
                                email: credentials.email,
                                name: "Mock Candidate",
                            }
                        });
                    }

                    return { id: user.id, name: user.name, email: user.email };
                } catch (error) {
                    console.error("Authentication DB connection failed, using fallback:", error);
                    // Fallback for development: Allow login even if DB is down
                    return { 
                        id: "fallback-user-id", 
                        name: "Mock Candidate (Fallback)", 
                        email: credentials.email 
                    };
                }
=======
                // For development: Find or create the mock user in the real DB
                let user = await prisma.user.findUnique({
                    where: { email: credentials.email }
                });

                if (!user) {
                    user = await prisma.user.create({
                        data: {
                            email: credentials.email,
                            name: "Mock Candidate",
                        }
                    });
                }

                return { id: user.id, name: user.name, email: user.email };
>>>>>>> origin/v0.5
            }
        })
    ],
    pages: {
        signIn: "/auth/signin",
    },
    callbacks: {
        async session({ session, token }: any) {
            if (token && session.user) {
                session.user.id = token.sub;
            }
            return session;
        }
    }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
