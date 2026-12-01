/**
 * Отправка уведомлений в Telegram (cron-задачи: отчёт синка, алерты).
 *
 * Env:
 *  TELEGRAM_BOT_TOKEN — токен бота (создать у @BotFather)
 *  TELEGRAM_CHAT_ID   — id чата/канала получателя
 *
 * Переменные не заданы → уведомления выключены (no-op): скрипты работают
 * с выводом только в лог.
 */

const TELEGRAM_API = "https://api.telegram.org";
/** Лимит Telegram — 4096 символов, с запасом */
const MAX_MESSAGE_LENGTH = 4000;

export function telegramConfigured(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

/** Возвращает true, если сообщение доставлено. Не бросает исключений. */
export async function sendTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;

  const body =
    text.length > MAX_MESSAGE_LENGTH
      ? `${text.slice(0, MAX_MESSAGE_LENGTH)}\n…(обрезано)`
      : text;

  try {
    const res = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: body,
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(30_000),
    });
    if (!res.ok) {
      console.warn(
        `! Telegram ${res.status}: ${(await res.text()).slice(0, 200)}`
      );
      return false;
    }
    return true;
  } catch (e) {
    console.warn(`! Telegram недоступен: ${String(e)}`);
    return false;
  }
}
