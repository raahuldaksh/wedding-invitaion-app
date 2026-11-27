import dns from "dns";
import { MongoClient, type Db } from "mongodb";

if (typeof window !== "undefined") {
  throw new Error("lib/server/db.ts must only be imported on the server.");
}

if (process.env.MONGODB_URI?.trim().startsWith("mongodb+srv://")) {
  try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  } catch {
    // Ignore in restricted runtimes
  }
}

declare global {
  var __mongoClientPromise: Promise<MongoClient> | undefined;
}

export async function getDatabase(): Promise<Db> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (uri.startsWith("mongodb+srv://")) {
    try {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    } catch {
      // Ignore if DNS servers cannot be overridden in restricted runtimes
    }
  }

  if (!globalThis.__mongoClientPromise) {
    const client = new MongoClient(uri);
    globalThis.__mongoClientPromise = client.connect().catch((err) => {
      globalThis.__mongoClientPromise = undefined;
      throw err;
    });
  }

  const client = await globalThis.__mongoClientPromise;
  const dbName = process.env.MONGODB_DB?.trim() || "wedding_invitation";
  return client.db(dbName);
}

export interface RsvpDocument {
  guestName: string;
  phone: string;
  side: "bride" | "groom";
  response: "attending" | "not_attending";
  createdAt: Date;
  updatedAt: Date;
}
