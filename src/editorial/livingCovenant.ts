/**
 * ONE URAI Genesis Living Covenant — REVIEW-ONLY editorial source.
 *
 * Human-centred, faith-neutral default. This is copy, NOT an authorization policy.
 * Publication and provider execution stay governed by Privacy/Admin and the
 * institution-wide security HOLD (Labs #493).
 */
export const LIVING_COVENANT_VERSION = '2026-11-28-review-1' as const;
export const LIVING_COVENANT_LOCALE = 'en' as const;

export const LIVING_COVENANT = Object.freeze({
  id: 'one-urai-genesis-living-covenant',
  version: LIVING_COVENANT_VERSION,
  locale: LIVING_COVENANT_LOCALE,
  reviewState: 'draft' as const,
  published: false as const,
  title: 'Our promise to you',
  heading: 'A light in the darkness',
  summary: 'Your life matters. Your memories belong to you. Your choices remain yours.',
  paragraphs: [
    'In every world, you can pause, question, choose, and leave.',
    'UrAi is here to help you reflect, not to decide who you are or claim certainty where none exists.',
    'If something goes wrong, we will seek the truth, protect people, and work to repair what we can.',
  ] as const,
  actions: [
    { id: 'privacy', label: 'Privacy and choices', href: '/passport' },
    { id: 'return', label: 'Return home', href: '/' },
  ] as const,
  values: [
    'Protect life, dignity, freedom, and privacy.',
    'Tell the truth and acknowledge uncertainty.',
    'Consider the human consequences of every action.',
    'Ask for human guidance when evidence or authority is insufficient.',
  ] as const,
  accessibility: Object.freeze({
    textEquivalentRequired: true,
    autoplayAudio: false,
    autoplayVideo: false,
    animatedDisplayRequired: false,
    reducedMotionEquivalent: 'plain-text',
    defaultOpen: false,
    dismissible: true,
    keyboardOperable: true,
    nonColorCue: true,
  }),
  provenance: Object.freeze({
    source: 'LifeLoggerAI/urai-labs-llc#494',
    hold: 'LifeLoggerAI/urai-labs-llc#493',
  }),
});

export function getLivingCovenantDraft(locale: string) {
  // English-only draft. Never claim other launch locales are translated.
  return locale === 'en' ? LIVING_COVENANT : null;
}
