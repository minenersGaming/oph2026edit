import { betterAuth } from "better-auth";
import prisma from '@/server/db';
import type { BetterAuthOptions } from "better-auth/types";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from 'better-auth/next-js';
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

/* export const auth = betterAuth<BetterAuthOptions>({
	database: prismaAdapter(prisma, {
		provider: "mongodb",
	}),
	trustedOrigins: [process.env.CORS_ORIGIN || ""],
	emailAndPassword: {
		enabled: true,
	},
  plugins: [nextCookies()],
  socialProviders: {
	google: {
	  clientId: process.env.CLIENT_ID as string,
	  clientSecret: process.env.CLIENT_SECRET as string,
	},
  },
});
 */

export const { handlers, signIn, signOut, auth} = NextAuth({
	  providers: [],
})