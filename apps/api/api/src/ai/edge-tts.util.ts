import { createHash, randomBytes } from 'node:crypto';
import WebSocket from 'ws';

const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const CHROMIUM_FULL_VERSION = '143.0.3650.75';
const WINDOWS_FILE_TIME_EPOCH = 11644473600n;
const PREFIX = Buffer.from(
  'Q29weXJpZ2h0IChDKSBNaWNyb3NvZnQgQ29ycG9yYXRpb24uIEFsbCByaWdodHMgcmVzZXJ2ZWQu',
  'base64',
);
const COEFFICIENTS: ReadonlyArray<readonly [number, number]> = [
  [0xE82E91B1, 0xB32700D0], [0x44DE24C6, 0x88DFF51D],
  [0x3BEB65BC, 0x29514038], [0xC89C5933, 0xB328CBDF],
  [0x8D1EC211, 0xD405B4D5], [0x314EF5D5, 0x26E55F3C],
  [0xE92491B1, 0x607801C6], [0xF0A5B9D5, 0x82B2C1FB],
  [0x06064CF3, 0xFA51A3DA], [0xDA79FA60, 0x207CC464],
  [0xBED20560, 0x3C3C74F3], [0x89F9C9F8, 0xD2D14B61],
  [0x35FA38C6, 0xBB04A2C1], [0xCB49E3C6, 0xC5626167],
];

const mul = Math.imul;
const rol16 = (value: number) => ((value << 16) | (value >>> 16)) >>> 0;

function cs64Digest(data: Buffer, shaDigest: Buffer): Buffer {
  const keyA = (shaDigest.readUInt32LE(0) | 1) >>> 0;
  const keyB = (shaDigest.readUInt32LE(4) | 1) >>> 0;
  const factors: [number, number] = [
    mul(keyA, 0x82893933) >>> 0,
    mul(keyB, 0x82893933) >>> 0,
  ];
  const terms = COEFFICIENTS.map(([coefficient], index) =>
    mul(coefficient, factors[index % 2]) >>> 0,
  );
  const offsets = COEFFICIENTS.map(([, offset]) => offset);
  const padded = Buffer.alloc(Math.ceil((data.length + 1) / 8) * 8);
  padded.set(data, 1);

  for (let index = 0; index < padded.length / 4; index += 1) {
    const word = padded.readUInt32LE(index * 4);
    let term = mul(word, index % 2 === 0 ? keyA : keyB);
    let offset = mul(rol16(word), index % 2 === 0 ? 0xEF0569FB : 0xC31713DB);
    if (index === 0) {
      term = (term + mul(0xF2F90B1A, factors[0])) >>> 0;
      offset = (offset + 0x0B1A0000) >>> 0;
    }
    terms.push(term >>> 0);
    offsets.push(offset >>> 0);
  }

  let swapAcc = 0;
  let swapLast = 0;
  let state = 0;
  let acc = 0;
  for (let index = 0; index < terms.length; index += 2) {
    const x = terms[index];
    const y = terms[index + 1];
    let value = rol16((offsets[index] + x) >>> 0);
    let product = mul(value, 0x76F50F34);
    swapAcc += (mul(rol16(product), 0xC3EFEA97) + product) >>> 0;
    value = rol16((offsets[index + 1] + y) >>> 0);
    product = mul(value, 0x1881CE3C);
    swapLast = (mul(rol16(product), 0x35BD1EC9) + product) >>> 0;
    swapAcc = (swapAcc + swapLast) >>> 0;
    state = (mul(state, keyA) + x) >>> 0;
    for (const constant of [0xCF98B111, 0x87085B9F, 0x12CEB96D, 0x257E1D83]) {
      state = mul(rol16(state), constant) >>> 0;
    }
    acc = (acc + state) >>> 0;
    value = (mul(state, keyB) + y) >>> 0;
    value = mul(rol16(value), 0xA27416F5) >>> 0;
    value = mul(rol16(value), 0xD38396FF) >>> 0;
    state = mul(rol16(mul(rol16(value), 0x7C932B89)), 0xBFA49F69) >>> 0;
    acc = (acc + state) >>> 0;
  }
  const result = Buffer.allocUnsafe(8);
  result.writeUInt32LE((swapLast ^ state) >>> 0, 0);
  result.writeUInt32LE((swapAcc ^ acc) >>> 0, 4);
  return result;
}

function createSecMsGecToken(): string {
  const epochSeconds = BigInt(Math.floor(Date.now() / 1000)) + WINDOWS_FILE_TIME_EPOCH;
  const roundedSeconds = epochSeconds - (epochSeconds % 300n);
  const ticks = roundedSeconds * 10000000n;
  const data = Buffer.from(`${ticks}${TRUSTED_CLIENT_TOKEN}`, 'ascii');
  const sha = createHash('sha256')
    .update(PREFIX)
    .update(data)
    .digest();
  const digest = cs64Digest(data, sha);
  return `${digest.toString('hex').toUpperCase()}-${sha.toString('hex').toUpperCase()}`;
}

function escapeXml(value: string): string {
  return value.replace(/[<>&"']/g, (character) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
  })[character] || character);
}

const VOICES: Record<'uz' | 'ru' | 'en', { voice: string; lang: string }> = {
  uz: { voice: 'uz-UZ-MadinaNeural', lang: 'uz-UZ' },
  ru: { voice: 'ru-RU-SvetlanaNeural', lang: 'ru-RU' },
  en: { voice: 'en-US-AriaNeural', lang: 'en-US' },
};

export async function synthesizeWithEdgeTts(
  text: string,
  language: 'uz' | 'ru' | 'en',
): Promise<Buffer> {
  const { voice, lang } = VOICES[language];
  const connectionId = randomBytes(16).toString('hex');
  const requestId = randomBytes(16).toString('hex');
  const url =
    'wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1' +
    `?Ocp-Apim-Subscription-Key=${TRUSTED_CLIENT_TOKEN}` +
    `&Sec-MS-GEC=${createSecMsGecToken()}` +
    `&Sec-MS-GEC-Version=2-${CHROMIUM_FULL_VERSION}`;

  return new Promise<Buffer>((resolve, reject) => {
    const socket = new WebSocket(url, {
      host: 'speech.platform.bing.com',
      origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
      headers: {
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        'User-Agent': `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0`,
        'Accept-Encoding': 'gzip, deflate, br',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    const chunks: Buffer[] = [];
    let settled = false;
    const timeout = setTimeout(() => finish(new Error('Edge TTS javobi 60 soniyada kelmadi.')), 60_000);

    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      if (error) {
        socket.terminate();
        reject(error);
      } else {
        socket.close();
        const audio = Buffer.concat(chunks);
        if (!audio.length) reject(new Error('Edge TTS bo‘sh audio qaytardi.'));
        else resolve(audio);
      }
    };

    socket.on('open', () => {
      socket.send(
        'Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n' +
        JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' },
                outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
              },
            },
          },
        }),
      );
      socket.send(
        `X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n` +
        `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}"><voice name="${voice}"><prosody rate="0%" pitch="0%">${escapeXml(text)}</prosody></voice></speak>`,
      );
    });

    socket.on('message', (data, isBinary) => {
      if (isBinary) {
        const frame = Buffer.isBuffer(data) ? data : Buffer.from(data as ArrayBuffer);
        if (frame.length < 2) return finish(new Error('Edge TTS audio frame noto‘g‘ri.'));
        const payloadOffset = frame.readUInt16BE(0) + 2;
        if (payloadOffset > frame.length) return finish(new Error('Edge TTS audio frame sarlavhasi noto‘g‘ri.'));
        const audio = frame.subarray(payloadOffset);
        if (audio.length) chunks.push(audio);
      } else if (data.toString().includes('Path:turn.end')) {
        finish();
      } else if (data.toString().includes('Path:turn.error')) {
        finish(new Error('Microsoft Edge TTS audio yaratishda xatolik qaytardi.'));
      }
    });
    socket.on('error', (error) => finish(error));
    socket.on('close', () => {
      if (!settled) finish(new Error('Edge TTS ulanishi audio tugashidan oldin yopildi.'));
    });
  });
}
