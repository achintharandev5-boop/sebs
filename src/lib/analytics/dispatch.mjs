export const analyticsEvent = 'sebs:analytics';

/** @param {'nex_open' | 'nex_message_started' | 'contact_submission' | 'nex_lead_submission'} action */
export function emitAnalytics(action) {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(analyticsEvent, { detail: action }));
}
