"""
Telegram-бот отправляет сообщение с кнопкой-ссылкой на веб-страницу.
Токен хранится в переменной окружения BOT_TOKEN, а не в коде.
"""

import os
import logging
from dotenv import load_dotenv
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update
from telegram.ext import Application, CommandHandler, ContextTypes

load_dotenv()

logging.basicConfig(
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    level=logging.INFO,
)
logger = logging.getLogger(__name__)

BOT_TOKEN = os.getenv("BOT_TOKEN", "").strip()
WEB_PAGE_URL = os.getenv("WEB_PAGE_URL", "").strip()

MESSAGE = (
    "кое-что важное 🤍\n\n"
    "Для тебя приготовлено особенное послание."
)


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not WEB_PAGE_URL.startswith(("https://", "http://")):
        await update.message.reply_text(
            "Ссылка на страницу пока не настроена. "
            "Владелец бота должен указать WEB_PAGE_URL."
        )
        return

    keyboard = [[InlineKeyboardButton("открыть", url=WEB_PAGE_URL)]]
    reply_markup = InlineKeyboardMarkup(keyboard)

    await update.message.reply_text(MESSAGE, reply_markup=reply_markup)


def main() -> None:
    if not BOT_TOKEN:
        raise RuntimeError(
            "Не задан BOT_TOKEN. Создай файл .env по образцу .env.example."
        )
    if not WEB_PAGE_URL:
        raise RuntimeError(
            "Не задан WEB_PAGE_URL. Сначала опубликуй сайт и добавь его HTTPS-ссылку."
        )

    application = Application.builder().token(BOT_TOKEN).build()
    application.add_handler(CommandHandler("start", start))

    logger.info("Бот запущен.")
    application.run_polling()


if __name__ == "__main__":
    main()