import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

// Reuse one client while Next.js reloads files in development
export const client = globalThis.mongoClient ?? new MongoClient(uri);
globalThis.mongoClient = client;

export const db = client.db(process.env.DB_NAME || "pizzahub");
