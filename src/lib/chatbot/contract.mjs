import { z } from 'zod';

export const maxMessage = 1800;
export const maxMessages = 12;
export const maxContext = 10000;
export const maxAnswer = 6000;
export const languages = ['en', 'si', 'ta'];

export const chatSchema = z.object({
  language: z.enum(languages).default('en'),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().trim().min(1).max(maxAnswer),
  }).strict()).min(1).max(maxMessages),
}).strict().superRefine(({ messages }, context) => {
  if (messages[0]?.role !== 'user' || messages.at(-1)?.role !== 'user' ||
      messages.some((message, index) => message.role !== (index % 2 ? 'assistant' : 'user') ||
        (message.role === 'user' && message.content.length > maxMessage)) ||
      messages.reduce((size, message) => size + message.content.length, 0) > maxContext) {
    context.addIssue({ code: 'custom', message: 'Invalid conversation.' });
  }
});

export const notices = {
  en: {
    unavailable: 'SEBS AI is unavailable right now. You can still reach our team through the Contact page.',
    limit: 'Chat has reached its usage limit. Please try again later or contact our team.',
    invalid: 'Please shorten your message and try again.',
    stopped: 'Response stopped.',
  },
  si: {
    unavailable: 'SEBS AI දැනට ලබා ගත නොහැක. අපගේ කණ්ඩායම සම්බන්ධ කර ගැනීමට Contact පිටුවට යන්න.',
    limit: 'කතාබස් භාවිත සීමාවට ළඟා වී ඇත. පසුව නැවත උත්සාහ කරන්න හෝ අප අමතන්න.',
    invalid: 'කරුණාකර ඔබේ පණිවිඩය කෙටි කර නැවත උත්සාහ කරන්න.',
    stopped: 'පිළිතුර නතර කරන ලදී.',
  },
  ta: {
    unavailable: 'SEBS AI தற்போது கிடைக்கவில்லை. எங்கள் குழுவைத் தொடர்புகொள்ள Contact பக்கத்திற்குச் செல்லுங்கள்.',
    limit: 'அரட்டையின் பயன்பாட்டு வரம்பை அடைந்துவிட்டீர்கள். பின்னர் முயலுங்கள் அல்லது எங்கள் குழுவைத் தொடர்புகொள்ளுங்கள்.',
    invalid: 'உங்கள் செய்தியைச் சுருக்கி மீண்டும் முயலுங்கள்.',
    stopped: 'பதில் நிறுத்தப்பட்டது.',
  },
};

/** @param {string} message @param {string} preference */
export function languageOf(message, preference = 'en') {
  if (/\p{Script=Sinhala}/u.test(message)) return 'si';
  if (/\p{Script=Tamil}/u.test(message)) return 'ta';
  return preference === 'si' || preference === 'ta' ? preference : 'en';
}

/** @param {{role: 'user'|'assistant', content:string}[]} history */
export function requestContext(history) {
  const messages = [];
  let size = 0;
  for (let index = history.length - 1; index >= 0 && messages.length < maxMessages; index--) {
    const message = history[index];
    if (!message.content.trim() || size + message.content.length > maxContext) break;
    messages.unshift({ role: message.role, content: message.content });
    size += message.content.length;
  }
  if (messages[0]?.role === 'assistant') messages.shift();
  return messages;
}
