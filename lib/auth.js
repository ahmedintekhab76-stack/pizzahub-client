import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { db } from "./db.js";

// At least 6 characters, one uppercase and one lowercase letter
const strongPassword = (p) => typeof p === "string" && p.length >= 6 && /[A-Z]/.test(p) && /[a-z]/.test(p);

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  emailAndPassword: { enabled: true, minPasswordLength: 6 },

  socialProviders: process.env.GOOGLE_CLIENT_ID
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {},

  user: {
    modelName: "users",
    // input: false means the browser can never set this field
    additionalFields: {
      role: { type: "string", defaultValue: "customer", input: true },
      businessName: { type: "string", required: false, input: true },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      isBlocked: { type: "boolean", defaultValue: false, input: false },
      needsRole: { type: "boolean", defaultValue: false, input: false },
      subscriptionPlan: { type: "string", defaultValue: "free", input: false },
      subscriptionExpiresAt: { type: "date", required: false, input: false },
      stripeSubscriptionId: { type: "string", required: false, input: false },
      cancelAtPeriodEnd: { type: "boolean", required: false, input: false },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user, ctx) => ({
          data: {
            ...user,
            // Nobody can register as admin
            role: user.role === "vendor" ? "vendor" : "customer",
            // Google users choose their role after the first sign in
            needsRole: Boolean(ctx?.path?.startsWith("/callback")),
          },
        }),
      },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email" && !strongPassword(ctx.body?.password)) {
        throw new APIError("BAD_REQUEST", {
          message: "Password needs 6+ characters with an uppercase and a lowercase letter",
        });
      }
      if (ctx.path === "/change-password" && !strongPassword(ctx.body?.newPassword)) {
        throw new APIError("BAD_REQUEST", { message: "New password is too weak" });
      }
      if (ctx.path === "/update-user") {
        // Role cannot be changed from the profile page
        if (ctx.body?.role !== undefined) {
          throw new APIError("FORBIDDEN", { message: "You cannot change your role" });
        }
        const session = await getSessionFromCtx(ctx);
        if (session?.user.isBlocked) {
          throw new APIError("FORBIDDEN", { message: "Your account is blocked" });
        }
      }
    }),
  },

  // JWT for the Express server. Public keys are served at /api/auth/jwks
  plugins: [
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => ({ email: user.email, role: user.role }),
      },
    }),
  ],
});
