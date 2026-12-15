import { handleChat } from '@/lib/chatbot/handler.mjs';
import { knowledgeRepository } from '@/lib/chatbot/knowledge';
import { openRouterProvider } from '@/lib/chatbot/provider.mjs';
import { usageMonitor } from '@/lib/chatbot/usage.mjs';

export function POST(request: Request) {
  return handleChat(request, {
    origin: process.env.NEXT_PUBLIC_SITE_URL,
    provider: openRouterProvider(),
    usage: usageMonitor(),
    knowledge: query => knowledgeRepository.retrieve(query),
  });
}
