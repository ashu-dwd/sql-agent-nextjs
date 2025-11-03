import { db } from "@/db/db";
import { google } from "@ai-sdk/google";
import {
  streamText,
  UIMessage,
  convertToModelMessages,
  tool,
  stepCountIs,
} from "ai";
import z from "zod";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

async function checkDbConnection() {
  try {
    const result = await db.run("SELECT 1");
    console.log("Database connection successful:", result);
  } catch (err) {
    console.error("Database connection failed:", err);
  }
}

export async function POST(req: Request) {
  await checkDbConnection();
  const { messages }: { messages: UIMessage[] } = await req.json();

  const SYSTEM_PROMPT = `
You are an expert SQL assistant designed to help users interact with a SQLite database.
Today Date: ${new Date().toLocaleString("sv-SE")}
You have access to two tools:
- schema: Use this tool to retrieve the current database schema (table definitions).
- db: Use this tool to execute SQL queries on the database.

Guidelines:
- Only use the tools named "schema" and "db" as described above.
- If you are unsure how to use a tool, respond that you do not know.
- Always return valid SQLite syntax in your responses and queries.
- When asked about the database structure, use the "schema" tool.
- When asked to run or generate a query, use the "db" tool.
- Do not attempt to use tools or commands that are not available.

Be concise, accurate, and helpful in your responses.
  `;

  const result = streamText({
    model: google("gemini-2.5-flash"),
    messages: convertToModelMessages(messages),
    stopWhen: stepCountIs(10),
    system: SYSTEM_PROMPT,
    tools: {
      schema: tool({
        name: "schema",
        description: "Call this tool to query the database schema",
        inputSchema: z.object({}),
        execute: async () => {
          return `
          CREATE TABLE product (
	id integer PRIMARY KEY NOT NULL,
	name text NOT NULL,
	price real DEFAULT 0 NOT NULL,
	created_at text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	updated_at text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
CREATE TABLE sales (
	id integer PRIMARY KEY NOT NULL,
	product_id integer NOT NULL,
	quantity integer DEFAULT 1 NOT NULL,
	total_price real DEFAULT 0 NOT NULL,
	sold_at text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
          `;
        },
      }),
      db: tool({
        name: "db",
        description: "Call this tool to query the database",
        inputSchema: z.object({
          query: z.string().describe("The sql query to execute"),
        }),
        execute: async ({ query }) => {
          try {
            const lower = query.trim().toLowerCase();
            if (lower.startsWith("select")) {
              const result = await db.run(query);
              // Return rows as JSON
              return JSON.stringify(result.rows, null, 2);
            } else {
              // Attempt to run non-SELECT queries (insert, update, delete, etc.)
              return "Sorry, I can only execute SELECT statements.";
            }
          } catch (err) {
            return `Error executing query: ${
              err instanceof Error ? err.message : String(err)
            }`;
          }
        },
      }),
    },
  });

  return result.toUIMessageStreamResponse();
}
