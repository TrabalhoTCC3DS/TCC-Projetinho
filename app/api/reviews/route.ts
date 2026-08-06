import { desc } from "drizzle-orm";
import { getDb } from "../../../db";
import { reviews } from "../../../db/schema";

export async function GET() {
  try {
    const db = await getDb();
    return Response.json({ reviews: await db.select().from(reviews).orderBy(desc(reviews.createdAt)).limit(30) });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível carregar as avaliações." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json() as { donationId?: string; partner?: string; rating?: number; comment?: string };
    if (!payload.donationId || !payload.partner || !payload.rating || payload.rating < 1 || payload.rating > 5) {
      return Response.json({ error: "Avaliação inválida." }, { status: 400 });
    }
    const db = await getDb();
    const [created] = await db.insert(reviews).values({
      donationId: payload.donationId,
      partner: payload.partner,
      rating: payload.rating,
      comment: payload.comment?.trim() ?? "",
      createdAt: new Date().toISOString(),
    }).returning();
    return Response.json({ review: created }, { status: 201 });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível enviar a avaliação." }, { status: 500 });
  }
}
