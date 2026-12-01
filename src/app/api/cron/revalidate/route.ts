/**
 * Сброс кэша витрины после синхронизации каталога.
 *
 * Вызывается sync-скриптом (scripts/sync-api.ts) на VPS после обновления БД:
 *   POST /api/cron/revalidate, Authorization: Bearer <REVALIDATE_TOKEN>
 *
 * revalidatePath("/", "layout") сбрасывает кэш всех страниц — вся витрина
 * читает каталог из БД (главная, карточки, серии, решения).
 */
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const token = process.env.REVALIDATE_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "REVALIDATE_TOKEN не настроен" },
      { status: 503 }
    );
  }

  const auth = req.headers.get("authorization") ?? "";
  if (auth !== `Bearer ${token}`) {
    return NextResponse.json({ error: "Неверный токен" }, { status: 401 });
  }

  revalidatePath("/", "layout");
  return NextResponse.json({ revalidated: true, at: new Date().toISOString() });
}
