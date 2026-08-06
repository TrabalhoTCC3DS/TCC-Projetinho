import { desc, eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { donations } from "../../../db/schema";

const seed = [
  { id: "DOA-2026-00142", emoji: "🍱", title: "Marmitas completas", category: "Marmitas", donor: "Sabor & Cia.", distance: 1.2, quantity: "24 unidades", expires: "Hoje, 20h", pickup: "17h30 – 19h", conservation: "Refrigerado", verified: true, urgency: "Alta", status: "Disponível", createdAt: "2026-07-30T14:00:00-03:00" },
  { id: "DOA-2026-00138", emoji: "🍚", title: "Panelão de arroz", category: "Refeições prontas", donor: "Cantina da Praça", distance: 2.6, quantity: "8 kg", expires: "Hoje, 22h", pickup: "18h – 20h", conservation: "Quente / retirada imediata", verified: true, urgency: "Alta", status: "Disponível", createdAt: "2026-07-30T13:20:00-03:00" },
  { id: "DOA-2026-00135", emoji: "🥦", title: "Hortifruti selecionado", category: "Hortifruti", donor: "Mercado Boa Colheita", distance: 3.4, quantity: "5 caixas", expires: "Amanhã, 12h", pickup: "Hoje até 21h", conservation: "Local fresco", verified: true, urgency: "Média", status: "Disponível", createdAt: "2026-07-30T11:10:00-03:00" },
];

async function ensureSeed() {
  const db = await getDb();
  const existing = await db.select({ id: donations.id }).from(donations).limit(1);
  if (!existing.length) await db.insert(donations).values(seed).onConflictDoNothing();
}

export async function GET() {
  try {
    await ensureSeed();
    const db = await getDb();
    const rows = await db.select().from(donations).where(eq(donations.status, "Disponível")).orderBy(desc(donations.createdAt));
    return Response.json({ donations: rows });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível carregar as doações." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json() as Partial<typeof donations.$inferInsert>;
    if (!payload.title || !payload.quantity || !payload.category || !payload.donor) {
      return Response.json({ error: "Alimento, quantidade, categoria e doador são obrigatórios." }, { status: 400 });
    }
    const row: typeof donations.$inferInsert = {
      id: payload.id ?? `DOA-${Date.now().toString().slice(-10)}`,
      emoji: payload.emoji ?? "🍲",
      title: payload.title.trim(),
      category: payload.category,
      donor: payload.donor,
      distance: payload.distance ?? 0.4,
      quantity: payload.quantity,
      expires: payload.expires ?? "Hoje",
      pickup: payload.pickup ?? "A combinar",
      conservation: payload.conservation ?? "Refrigerado",
      verified: Boolean(payload.verified),
      urgency: payload.urgency ?? "Alta",
      status: "Disponível",
      createdAt: new Date().toISOString(),
    };
    const db = await getDb();
    const [created] = await db.insert(donations).values(row).returning();
    return Response.json({ donation: created }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível publicar a doação." }, { status: 500 });
  }
}
