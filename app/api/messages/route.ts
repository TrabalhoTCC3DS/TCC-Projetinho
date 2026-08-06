import { asc, eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { messages } from "../../../db/schema";

export async function GET(request: Request) {
  try {
    const thread = new URL(request.url).searchParams.get("thread") ?? "Sabor & Cia.";
    const db = await getDb();
    const rows = await db.select().from(messages).where(eq(messages.thread, thread)).orderBy(asc(messages.createdAt));
    return Response.json({ messages: rows });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível carregar as mensagens." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json() as { thread?: string; sender?: string; body?: string };
    if (!payload.thread || !payload.body?.trim()) return Response.json({ error: "Mensagem inválida." }, { status: 400 });
    const db = await getDb();
    const [created] = await db.insert(messages).values({
      thread: payload.thread,
      sender: payload.sender === "them" ? "them" : "me",
      body: payload.body.trim(),
      createdAt: new Date().toISOString(),
    }).returning();
    return Response.json({ message: created }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível enviar a mensagem." }, { status: 500 });
  }
}
