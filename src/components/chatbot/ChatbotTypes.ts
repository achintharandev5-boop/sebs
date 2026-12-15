export type ChatMessage = { id: string; role: 'user' | 'assistant'; content: string; incomplete?: boolean };
export type ChatHandoff = { contact: string; consultation: string; whatsapp: string };
export type ChatEvent = { type: 'delta' | 'error'; text: string } | { type: 'done' };
