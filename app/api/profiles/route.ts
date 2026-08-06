import { getDb } from "../../../db";
import { profiles } from "../../../db/schema";

export async function POST(request: Request) {
  try {
    const payload = await request.json() as { email?: string; name?: string; role?: string; phone?: string; document?: string };
    if (!payload.email || !payload.name || !["ong", "doador"].includes(payload.role ?? "")) {
      return Response.json({ error: "Perfil inválido." }, { status: 400 });
    }
    const db = await getDb();
    const [profile] = await db.insert(profiles).values({
      email: payload.email.trim().toLowerCase(),
      name: payload.name.trim(),
      role: payload.role!,
      phone: payload.phone?.trim() ?? "",
      document: payload.document?.trim() ?? "",
      createdAt: new Date().toISOString(),
    }).onConflictDoUpdate({
      target: profiles.email,
      set: { name: payload.name.trim(), role: payload.role!, phone: payload.phone?.trim() ?? "", document: payload.document?.trim() ?? "" },
    }).returning();
    return Response.json({ profile }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível salvar o perfil." }, { status: 500 });
  }
}
