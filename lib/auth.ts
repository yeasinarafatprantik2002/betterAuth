import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import connect, { client } from "./db/db";
import { nextCookies } from "better-auth/next-js";

const db = await connect();

export const auth = betterAuth({
	database: mongodbAdapter(db, {
		client: client!,
	}),
	emailAndPassword: { enabled: true },
	plugins: [nextCookies()],
});
