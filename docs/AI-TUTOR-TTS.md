# ZukkoLab AI Ustoz — ovoz sozlamalari

AI Ustoz ikki xil ovozli ishlashni qo‘llab-quvvatlaydi:

1. Matnni ovozga aylantirish (TTS): Microsoft Edge TTS.
2. Mikrofon nutqini matnga aylantirish (STT): Groq Whisper.

## Asosiy TTS provayderi

Railway API service environment variables:

- `TTS_PROVIDER=edge` — asosiy va tavsiya etilgan sozlama.
- Edge TTS o‘zbekcha ovoz: `uz-UZ-MadinaNeural`.
- Ruscha ovoz: `ru-RU-SvetlanaNeural`.
- Inglizcha ovoz: `en-US-AriaNeural`.

Edge TTS ushbu loyihada Microsoft Edge speech WebSocket xizmatiga ulanadi. Alohida API kaliti talab qilinmaydi. Xizmat Microsoft tomonidan o‘zgartirilishi yoki vaqtincha cheklanishi mumkin; bunday holatda server loglarini tekshirish kerak.

## Zaxira TTS

Agar Edge ishlamasa, servis sozlangan bo‘lsa Gemini yoki Grok orqali zaxira sintezni sinab ko‘radi.

Gemini uchun:
- `GOOGLE_CLOUD_PROJECT`
- `GOOGLE_SERVICE_ACCOUNT_JSON`
- `GEMINI_TTS_MODEL` (ixtiyoriy)
- `GEMINI_TTS_LOCATION` (ixtiyoriy: global, us yoki eu)

Grok uchun:
- `XAI_API_KEY`
- `XAI_TTS_VOICE` (ixtiyoriy)

Kalitlarni mobil ilovaga yoki GitHub kodiga joylamang. Faqat Railway Variables orqali saqlang.

## Ovozli suhbat

AI Ustoz menyusida “Ovozli suhbat” yoqilsa:
- mikrofon yozuvi Groq Whisper orqali matnga aylantiriladi;
- aniqlangan matn avtomatik ravishda AI Ustozga yuboriladi;
- AI javobi Edge TTS orqali ovoz chiqarib o‘qiladi.

Ovozli suhbat o‘chirilgan bo‘lsa, mikrofon matnni kiritish maydoniga joylaydi va foydalanuvchi uni yuborishdan oldin tahrirlashi mumkin. Ovoz sozlamasi telefonda saqlanadi.

## API

- `POST /api/ai/tts` — audio/mpeg yoki provayder qaytargan audio formatini qaytaradi.
- `POST /api/ai/tutor/transcribe` — yuklangan audio yozuvni matnga aylantiradi.

Har ikki endpoint autentifikatsiyani talab qiladi.
