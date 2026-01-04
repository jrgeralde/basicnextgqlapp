import { betterAuth } from "better-auth";
import { pool } from "./db";

// Environment variables
const secret = process.env.BETTER_AUTH_SECRET || "supersecret";
const url = process.env.BETTER_AUTH_URL || "http://localhost:3000";
const cookieName = process.env.COOKIE_NAME || "auth_token";
const sessionTimeout = parseInt(process.env.SESSION_TIMEOUT_VALUE || "7200", 10); // in seconds

export const auth = betterAuth({
  database: pool,
  user: {
    modelName: "users",
  },
  session: {
    modelName: "sessions",
    expiresIn: sessionTimeout, // Session timeout in seconds
    cookieCache: {
        enabled: false,
        maxAge: 0,
    },
  },
  account: {
    modelName: "accounts",
  },
  verification: {
    modelName: "verifications",
  },
  secret,                   // JWT / token secret
  baseURL: url,             // App URL (used for redirects, etc.)
  emailAndPassword: {
      enabled: true,
  },
});
