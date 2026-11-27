import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { getDatabase } from "@/lib/server/db";

if (typeof window !== "undefined") {
  throw new Error("lib/server/guest-repository.ts is server-only.");
}

export type GuestRsvpStatus =
  | "pending"
  | "attending"
  | "not_attending"
  | "skipped";

export interface GuestRecord {
  guestId: string;
  tokenHash: string;
  accessTokenHash: string;
  guestName: string;
  rsvpStatus: GuestRsvpStatus;
  phone?: string;
  side?: "bride" | "groom";
  createdAt: string;
  updatedAt: string;
}

export interface GuestDashboardQuery {
  page: number;
  limit: number;
  search?: string;
  status?: "all" | GuestRsvpStatus;
}

export interface GuestDashboardResult {
  summary: {
    attendingCount: number;
    notAttendingCount: number;
    skippedCount: number;
    pendingCount: number;
    brideSideCount: number;
    groomSideCount: number;
    totalResponded: number;
    updatedAt: string;
  };
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
  };
  records: Array<{
    id: string;
    guestId: string;
    guestName: string;
    phone: string | null;
    side: "bride" | "groom" | null;
    rsvpStatus: GuestRsvpStatus;
    createdAt: string;
    updatedAt: string;
  }>;
}

const WEDDING_COUNTER_ID = "viv101226th";

export function formatGuestId(seq: number): string {
  const padded = String(seq).padStart(3, "0");
  return `${WEDDING_COUNTER_ID}G${padded}`;
}

export function hashGuestToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function createGuestAccessToken(guestId: string, tokenHash: string): string {
  const secret =
    process.env.SESSION_SECRET?.trim() || "dev-only-guest-access-secret";
  return crypto
    .createHmac("sha256", secret)
    .update(`${guestId}:${tokenHash}`)
    .digest("hex");
}

// ---------------------------------------------------------------------------
// MongoDB Repository
// ---------------------------------------------------------------------------

let mongoIndexesEnsured = false;

async function ensureMongoIndexes() {
  if (mongoIndexesEnsured) return;
  const db = await getDatabase();

  const existingCols = await db
    .listCollections({}, { nameOnly: true })
    .toArray();
  const colNames = new Set(existingCols.map((c) => c.name));

  const guestSchema = {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "guestId",
        "tokenHash",
        "accessTokenHash",
        "guestName",
        "rsvpStatus",
        "createdAt",
        "updatedAt",
      ],
      properties: {
        guestId: { bsonType: "string", pattern: "^viv101226thG[0-9]{3,}$" },
        tokenHash: { bsonType: "string", minLength: 32 },
        accessTokenHash: { bsonType: "string", minLength: 32 },
        guestName: { bsonType: "string", minLength: 1, maxLength: 80 },
        rsvpStatus: { enum: ["pending", "attending", "not_attending", "skipped"] },
        phone: { bsonType: "string" },
        side: { enum: ["bride", "groom"] },
        createdAt: { bsonType: "string" },
        updatedAt: { bsonType: "string" },
      },
    },
  };

  if (!colNames.has("guests")) {
    await db.createCollection("guests", { validator: guestSchema });
  } else {
    await db
      .command({ collMod: "guests", validator: guestSchema })
      .catch(() => {
        // Ignore if user role lacks collMod permission
      });
  }

  if (!colNames.has("client_accounts")) {
    await db.createCollection("client_accounts").catch(() => {});
  }

  const guests = db.collection("guests");
  const clientAccounts = db.collection("client_accounts");
  await Promise.all([
    guests.createIndex({ guestId: 1 }, { unique: true }),
    guests.createIndex({ tokenHash: 1 }, { unique: true }),
    guests.createIndex({ rsvpStatus: 1, updatedAt: -1 }),
    clientAccounts.createIndex({ username: 1 }, { unique: true }),
  ]);
  mongoIndexesEnsured = true;
}

async function allocateNextMongoSequence(): Promise<number> {
  const db = await getDatabase();
  const counters = db.collection<{ _id: string; seq: number }>("counters");
  const res = await counters.findOneAndUpdate(
    { _id: WEDDING_COUNTER_ID },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: "after" }
  );
  if (!res || typeof res.seq !== "number") {
    throw new Error("Failed to allocate guest sequence number.");
  }
  return res.seq;
}

async function mongoOpenOrCreateGuest(
  guestName: string,
  browserToken: string
): Promise<{ record: GuestRecord; accessToken: string }> {
  await ensureMongoIndexes();
  const db = await getDatabase();
  const guests = db.collection<GuestRecord>("guests");
  const tokenHash = hashGuestToken(browserToken);
  const nowIso = new Date().toISOString();

  const existing = await guests.findOne({ tokenHash });
  if (existing) {
    if (guestName && existing.guestName !== guestName) {
      await guests.updateOne(
        { tokenHash },
        { $set: { guestName, updatedAt: nowIso } }
      );
      existing.guestName = guestName;
      existing.updatedAt = nowIso;
    }
    return {
      record: existing,
      accessToken: createGuestAccessToken(existing.guestId, tokenHash),
    };
  }

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const seq = await allocateNextMongoSequence();
    const guestId = formatGuestId(seq);
    const accessToken = createGuestAccessToken(guestId, tokenHash);
    const doc: GuestRecord = {
      guestId,
      tokenHash,
      accessTokenHash: hashGuestToken(accessToken),
      guestName,
      rsvpStatus: "pending",
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    try {
      await guests.insertOne(doc);
      return { record: doc, accessToken };
    } catch (err: unknown) {
      const code = (err as { code?: number })?.code;
      if (code === 11000) {
        const raced = await guests.findOne({ tokenHash });
        if (raced) {
          return {
            record: raced,
            accessToken: createGuestAccessToken(raced.guestId, tokenHash),
          };
        }
        continue;
      }
      throw err;
    }
  }

  throw new Error("Unable to allocate unique Guest ID after retries.");
}

async function mongoResumeGuest(
  browserToken: string
): Promise<GuestRecord | null> {
  await ensureMongoIndexes();
  const db = await getDatabase();
  const tokenHash = hashGuestToken(browserToken);
  return db.collection<GuestRecord>("guests").findOne({ tokenHash });
}

async function mongoUpdateRsvp(params: {
  browserToken?: string;
  guestName: string;
  phone: string;
  side: "bride" | "groom";
  response: "attending" | "not_attending";
}): Promise<GuestRecord> {
  await ensureMongoIndexes();
  const db = await getDatabase();
  const guests = db.collection<GuestRecord>("guests");
  const nowIso = new Date().toISOString();

  if (params.browserToken) {
    const tokenHash = hashGuestToken(params.browserToken);
    const updated = await guests.findOneAndUpdate(
      { tokenHash },
      {
        $set: {
          guestName: params.guestName,
          phone: params.phone,
          side: params.side,
          rsvpStatus: params.response,
          updatedAt: nowIso,
        },
      },
      { returnDocument: "after" }
    );
    if (updated) return updated;
  }

  // Fallback if guest submitted RSVP without opening via welcome flow
  const fallbackToken = params.browserToken || crypto.randomUUID();
  const { record } = await mongoOpenOrCreateGuest(params.guestName, fallbackToken);
  const updated = await guests.findOneAndUpdate(
    { guestId: record.guestId },
    {
      $set: {
        guestName: params.guestName,
        phone: params.phone,
        side: params.side,
        rsvpStatus: params.response,
        updatedAt: nowIso,
      },
    },
    { returnDocument: "after" }
  );
  return updated ?? record;
}

async function mongoMarkSkipped(
  browserToken?: string
): Promise<GuestRecord | null> {
  if (!browserToken) return null;
  await ensureMongoIndexes();
  const db = await getDatabase();
  const guests = db.collection<GuestRecord>("guests");
  const tokenHash = hashGuestToken(browserToken);
  const nowIso = new Date().toISOString();

  return guests.findOneAndUpdate(
    { tokenHash },
    { $set: { rsvpStatus: "skipped", updatedAt: nowIso } },
    { returnDocument: "after" }
  );
}

async function mongoQueryDashboard(
  query: GuestDashboardQuery
): Promise<GuestDashboardResult> {
  await ensureMongoIndexes();
  const db = await getDatabase();
  const guests = db.collection<GuestRecord>("guests");

  const filter: Record<string, unknown> = {};
  if (query.status && query.status !== "all") {
    filter.rsvpStatus = query.status;
  }
  if (query.search?.trim()) {
    const escaped = query.search
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");
    filter.$or = [{ guestId: regex }, { guestName: regex }, { phone: regex }];
  }

  const skip = (query.page - 1) * query.limit;

  const [
    attendingCount,
    notAttendingCount,
    skippedCount,
    pendingCount,
    brideSideCount,
    groomSideCount,
    filteredTotal,
    rows,
  ] = await Promise.all([
    guests.countDocuments({ rsvpStatus: "attending" }),
    guests.countDocuments({ rsvpStatus: "not_attending" }),
    guests.countDocuments({ rsvpStatus: "skipped" }),
    guests.countDocuments({ rsvpStatus: "pending" }),
    guests.countDocuments({
      side: "bride",
      rsvpStatus: { $in: ["attending", "not_attending"] },
    }),
    guests.countDocuments({
      side: "groom",
      rsvpStatus: { $in: ["attending", "not_attending"] },
    }),
    guests.countDocuments(filter),
    guests
      .find(filter)
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(query.limit)
      .toArray(),
  ]);

  return {
    summary: {
      attendingCount,
      notAttendingCount,
      skippedCount,
      pendingCount,
      brideSideCount,
      groomSideCount,
      totalResponded: attendingCount + notAttendingCount,
      updatedAt: new Date().toISOString(),
    },
    pagination: {
      page: query.page,
      limit: query.limit,
      totalPages: Math.max(1, Math.ceil(filteredTotal / query.limit)),
    },
    records: rows.map((r) => ({
      id: r.guestId,
      guestId: r.guestId,
      guestName: r.guestName,
      phone: r.phone ?? null,
      side: r.side ?? null,
      rsvpStatus: r.rsvpStatus,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    })),
  };
}

async function mongoDeleteGuest(guestId: string): Promise<boolean> {
  await ensureMongoIndexes();
  const db = await getDatabase();
  const guests = db.collection<GuestRecord>("guests");
  const result = await guests.deleteOne({ guestId });
  return result.deletedCount === 1;
}

// ---------------------------------------------------------------------------
// Development-Only Persistent Local File Repository (when MONGODB_URI is unset)
// ---------------------------------------------------------------------------

interface DevStoreData {
  counter: number;
  guests: GuestRecord[];
}

const DEV_DATA_DIR = path.join(process.cwd(), "data");
const DEV_STORE_PATH = path.join(DEV_DATA_DIR, "dev-guests.json");
const DEV_LOCK_PATH = path.join(DEV_DATA_DIR, "dev-guests.lock");

let devQueue: Promise<unknown> = Promise.resolve();

async function withDevStoreLock<T>(
  fn: (store: DevStoreData) => Promise<{ store: DevStoreData; result: T; mutate: boolean }>
): Promise<T> {
  const run = async (): Promise<T> => {
    await fs.mkdir(DEV_DATA_DIR, { recursive: true });

    // Cross-process lockfile spin with backoff
    let lockHandle: fs.FileHandle | null = null;
    for (let i = 0; i < 40; i += 1) {
      try {
        lockHandle = await fs.open(DEV_LOCK_PATH, "wx");
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 25));
      }
    }

    try {
      let current: DevStoreData = { counter: 0, guests: [] };
      try {
        const raw = await fs.readFile(DEV_STORE_PATH, "utf8");
        const parsed = JSON.parse(raw) as DevStoreData;
        if (
          parsed &&
          typeof parsed.counter === "number" &&
          Array.isArray(parsed.guests)
        ) {
          current = parsed;
        }
      } catch {
        // File does not exist yet; initialize empty store
      }

      const { store, result, mutate } = await fn(current);
      if (mutate) {
        const tmpPath = `${DEV_STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
        await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), "utf8");
        await fs.rename(tmpPath, DEV_STORE_PATH);
      }
      return result;
    } finally {
      if (lockHandle) {
        await lockHandle.close().catch(() => {});
        await fs.unlink(DEV_LOCK_PATH).catch(() => {});
      }
    }
  };

  const next = devQueue.then(run, run);
  devQueue = next.catch(() => {});
  return next;
}

async function devOpenOrCreateGuest(
  guestName: string,
  browserToken: string
): Promise<{ record: GuestRecord; accessToken: string }> {
  const tokenHash = hashGuestToken(browserToken);
  const nowIso = new Date().toISOString();

  return withDevStoreLock(async (store) => {
    const existing = store.guests.find((g) => g.tokenHash === tokenHash);
    if (existing) {
      let changed = false;
      if (guestName && existing.guestName !== guestName) {
        existing.guestName = guestName;
        existing.updatedAt = nowIso;
        changed = true;
      }
      return {
        store,
        mutate: changed,
        result: {
          record: existing,
          accessToken: createGuestAccessToken(existing.guestId, tokenHash),
        },
      };
    }

    store.counter += 1;
    let guestId = formatGuestId(store.counter);
    while (store.guests.some((g) => g.guestId === guestId)) {
      store.counter += 1;
      guestId = formatGuestId(store.counter);
    }

    const accessToken = createGuestAccessToken(guestId, tokenHash);
    const record: GuestRecord = {
      guestId,
      tokenHash,
      accessTokenHash: hashGuestToken(accessToken),
      guestName,
      rsvpStatus: "pending",
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    store.guests.push(record);
    return { store, mutate: true, result: { record, accessToken } };
  });
}

async function devResumeGuest(browserToken: string): Promise<GuestRecord | null> {
  const tokenHash = hashGuestToken(browserToken);
  return withDevStoreLock(async (store) => {
    const found = store.guests.find((g) => g.tokenHash === tokenHash) ?? null;
    return { store, mutate: false, result: found };
  });
}

async function devUpdateRsvp(params: {
  browserToken?: string;
  guestName: string;
  phone: string;
  side: "bride" | "groom";
  response: "attending" | "not_attending";
}): Promise<GuestRecord> {
  const nowIso = new Date().toISOString();
  const token = params.browserToken || crypto.randomUUID();
  const tokenHash = hashGuestToken(token);

  return withDevStoreLock(async (store) => {
    let record = store.guests.find((g) => g.tokenHash === tokenHash);
    if (!record) {
      store.counter += 1;
      const guestId = formatGuestId(store.counter);
      const accessToken = createGuestAccessToken(guestId, tokenHash);
      record = {
        guestId,
        tokenHash,
        accessTokenHash: hashGuestToken(accessToken),
        guestName: params.guestName,
        rsvpStatus: params.response,
        phone: params.phone,
        side: params.side,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      store.guests.push(record);
    } else {
      record.guestName = params.guestName;
      record.phone = params.phone;
      record.side = params.side;
      record.rsvpStatus = params.response;
      record.updatedAt = nowIso;
    }

    return { store, mutate: true, result: record };
  });
}

async function devMarkSkipped(
  browserToken?: string
): Promise<GuestRecord | null> {
  if (!browserToken) return null;
  const tokenHash = hashGuestToken(browserToken);
  const nowIso = new Date().toISOString();

  return withDevStoreLock(async (store) => {
    const record = store.guests.find((g) => g.tokenHash === tokenHash);
    if (!record) {
      return { store, mutate: false, result: null };
    }
    record.rsvpStatus = "skipped";
    record.updatedAt = nowIso;
    return { store, mutate: true, result: record };
  });
}

async function devQueryDashboard(
  query: GuestDashboardQuery
): Promise<GuestDashboardResult> {
  return withDevStoreLock(async (store) => {
    const attendingCount = store.guests.filter(
      (g) => g.rsvpStatus === "attending"
    ).length;
    const notAttendingCount = store.guests.filter(
      (g) => g.rsvpStatus === "not_attending"
    ).length;
    const skippedCount = store.guests.filter(
      (g) => g.rsvpStatus === "skipped"
    ).length;
    const pendingCount = store.guests.filter(
      (g) => g.rsvpStatus === "pending"
    ).length;
    const brideSideCount = store.guests.filter(
      (g) =>
        g.side === "bride" &&
        (g.rsvpStatus === "attending" || g.rsvpStatus === "not_attending")
    ).length;
    const groomSideCount = store.guests.filter(
      (g) =>
        g.side === "groom" &&
        (g.rsvpStatus === "attending" || g.rsvpStatus === "not_attending")
    ).length;

    let filtered = [...store.guests];
    if (query.status && query.status !== "all") {
      filtered = filtered.filter((g) => g.rsvpStatus === query.status);
    }
    if (query.search?.trim()) {
      const q = query.search.trim().toLowerCase();
      filtered = filtered.filter(
        (g) =>
          g.guestId.toLowerCase().includes(q) ||
          g.guestName.toLowerCase().includes(q) ||
          (g.phone && g.phone.toLowerCase().includes(q))
      );
    }

    filtered.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const start = (query.page - 1) * query.limit;
    const pageRows = filtered.slice(start, start + query.limit);

    return {
      store,
      mutate: false,
      result: {
        summary: {
          attendingCount,
          notAttendingCount,
          skippedCount,
          pendingCount,
          brideSideCount,
          groomSideCount,
          totalResponded: attendingCount + notAttendingCount,
          updatedAt: new Date().toISOString(),
        },
        pagination: {
          page: query.page,
          limit: query.limit,
          totalPages: Math.max(1, Math.ceil(filtered.length / query.limit)),
        },
        records: pageRows.map((r) => ({
          id: r.guestId,
          guestId: r.guestId,
          guestName: r.guestName,
          phone: r.phone ?? null,
          side: r.side ?? null,
          rsvpStatus: r.rsvpStatus,
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        })),
      },
    };
  });
}

async function devDeleteGuest(guestId: string): Promise<boolean> {
  return withDevStoreLock(async (store) => {
    const idx = store.guests.findIndex((g) => g.guestId === guestId);
    if (idx === -1) {
      return { store, mutate: false, result: false };
    }
    const nextGuests = [
      ...store.guests.slice(0, idx),
      ...store.guests.slice(idx + 1),
    ];
    return {
      store: { ...store, guests: nextGuests },
      mutate: true,
      result: true,
    };
  });
}

// ---------------------------------------------------------------------------
// Public Repository Facade
// ---------------------------------------------------------------------------

function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI?.trim());
}

export const guestRepository = {
  async openOrCreateGuest(
    guestName: string,
    browserToken: string
  ): Promise<{ record: GuestRecord; accessToken: string }> {
    if (isMongoConfigured()) {
      return mongoOpenOrCreateGuest(guestName, browserToken);
    }
    if (process.env.NODE_ENV === "production") {
      console.warn(
        "MONGODB_URI is not set; using local file guest store (dev-only fallback)."
      );
    }
    return devOpenOrCreateGuest(guestName, browserToken);
  },

  async resumeGuest(browserToken: string): Promise<GuestRecord | null> {
    if (isMongoConfigured()) {
      return mongoResumeGuest(browserToken);
    }
    return devResumeGuest(browserToken);
  },

  async updateRsvp(params: {
    browserToken?: string;
    guestName: string;
    phone: string;
    side: "bride" | "groom";
    response: "attending" | "not_attending";
  }): Promise<GuestRecord> {
    if (isMongoConfigured()) {
      return mongoUpdateRsvp(params);
    }
    return devUpdateRsvp(params);
  },

  async markSkipped(browserToken?: string): Promise<GuestRecord | null> {
    if (isMongoConfigured()) {
      return mongoMarkSkipped(browserToken);
    }
    return devMarkSkipped(browserToken);
  },

  async queryDashboard(
    query: GuestDashboardQuery
  ): Promise<GuestDashboardResult> {
    if (isMongoConfigured()) {
      return mongoQueryDashboard(query);
    }
    return devQueryDashboard(query);
  },

  async exportAllGuests(): Promise<GuestDashboardResult["records"]> {
    const res = await this.queryDashboard({
      page: 1,
      limit: 5000,
      status: "all",
    });
    return res.records;
  },

  async deleteGuest(guestId: string): Promise<boolean> {
    if (isMongoConfigured()) {
      return mongoDeleteGuest(guestId);
    }
    return devDeleteGuest(guestId);
  },
};
