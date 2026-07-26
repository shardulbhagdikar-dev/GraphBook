import {
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  vector,
} from "drizzle-orm/pg-core";

export const sourceType = pgEnum("source_type", [
  "pdf",
  "text",
  "website",
  "youtube",
  "vtt",
]);

export const sourceStatus = pgEnum("source_status", [
  "uploading",
  "extracting",
  "indexing",
  "ready",
  "failed",
]);

export const notebooks = pgTable("notebooks", {
  id: uuid("id").defaultRandom().primaryKey(),
  clerkUserId: text("clerk_user_id").notNull(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const sources = pgTable(
  "sources",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    notebookId: uuid("notebook_id").notNull().references(() => notebooks.id, { onDelete: "cascade" }),
    type: sourceType("type").notNull(),
    status: sourceStatus("status").default("uploading").notNull(),
    title: text("title").notNull(),
    originalUrl: text("original_url"),
    storageKey: text("storage_key"),
    errorMessage: text("error_message"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    indexedAt: timestamp("indexed_at", { withTimezone: true }),
  },
  (table) => [index("sources_notebook_id_idx").on(table.notebookId)],
);

export const chunks = pgTable(
  "chunks",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    notebookId: uuid("notebook_id").notNull().references(() => notebooks.id, { onDelete: "cascade" }),
    sourceId: uuid("source_id").notNull().references(() => sources.id, { onDelete: "cascade" }),
    content: text("content").notNull(),
    chunkIndex: integer("chunk_index").notNull(),
    pageNumber: integer("page_number"),
    startSeconds: integer("start_seconds"),
    endSeconds: integer("end_seconds"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>(),
    embedding: vector("embedding", { dimensions: 1536 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("chunks_notebook_id_idx").on(table.notebookId),
    index("chunks_source_id_idx").on(table.sourceId),
  ],
);