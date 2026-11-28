import { describe, expect, it } from 'vitest';
import { getLivingCovenantDraft, LIVING_COVENANT } from '../src/editorial/livingCovenant.js';
import { isProductionLocaleAdmitted } from '../src/localization/uraiLocales.js';

describe('Living Covenant editorial draft', () => {
  it('remains review-only, English-only, and non-publishing', () => {
    expect(LIVING_COVENANT.reviewState).toBe('draft');
    expect(LIVING_COVENANT.published).toBe(false);
    expect(getLivingCovenantDraft('en')).toBe(LIVING_COVENANT);
    expect(getLivingCovenantDraft('es')).toBeNull();
    expect(getLivingCovenantDraft('ar')).toBeNull();
    expect(isProductionLocaleAdmitted('en')).toBe(true);
    expect(isProductionLocaleAdmitted('es')).toBe(false);
  });
  it('preserves reader agency and accessible non-autoplay equivalents', () => {
    expect(LIVING_COVENANT.summary).toMatch(/Your choices remain yours/);
    expect(LIVING_COVENANT.accessibility).toMatchObject({
      textEquivalentRequired: true,
      autoplayAudio: false,
      autoplayVideo: false,
      animatedDisplayRequired: false,
      defaultOpen: false,
      dismissible: true,
      keyboardOperable: true,
    });
    expect(LIVING_COVENANT.actions.map(x => x.id)).toContain('privacy');
  });
});
