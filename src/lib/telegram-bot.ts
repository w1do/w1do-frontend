const buildEnv = (import.meta.env ?? {}) as { PUBLIC_TELEGRAM_BOT_URL?: string };

export const TELEGRAM_BOT_URL = buildEnv.PUBLIC_TELEGRAM_BOT_URL?.trim() || "https://t.me/w1do_digital_bot";
