# ONE URAI Genesis Living Covenant — editorial review package

**Status:** DRAFT / NOT PUBLISHED / HOLD.  
**Source:** `src/editorial/livingCovenant.ts`  
**Owner:** URAI Content editorial steward; human review required before promotion.  
**References:** [Living Covenant planning](https://github.com/LifeLoggerAI/urai-labs-llc/issues/494) · [Institution-wide hold](https://github.com/LifeLoggerAI/urai-labs-llc/issues/493)

This is **human-facing, optional narrative copy**, not a moral authority granted to an AI, a religion, a model-training dataset, or a source of permissions. It supplements (never supersedes) the canonical Admin authorization, Privacy consent, and existing release policies. It must not be sent to autonomous workers or used to lift the pause.

## Editorial and accessibility contract

- Friendly, nonreligious default with no spiritual obligation; faith/philosophy examples, if added later, are explicitly user-chosen.
- Every life matters; people keep control. No suggestion that AI has souls, subjective suffering, or requires rescue.
- No claims of diagnosis, healing, therapeutic efficacy, safety certification, full translation, or currently deployed behavior.
- Readable text equivalent always available; no audio/video autoplay, flashing, forced immersion, or mandatory reflection.
- Keyboard-operable, clear heading and labels, visible focus, sensible mobile tap targets, no color-only cues, and optional dismissal.
- 20-locale registry is a **program**, not evidence of translations. Only English has this draft; all other locales fail closed until native review.
- No private memories, user-derived data, network calls, new grants, or private-memory writes required.

## Realm mappings for consumer review

| Realm | Copy intent | Required user protection |
|---|---|---|
| Home / Ascent | Welcome and optional shared promise | No forced onboarding or persistent overlay |
| Life Map | Memories deserve context | Private by default; owner controls resurfacing |
| Focus / Escape | You can pause and return | Visible exit; reduced-motion controls |
| Replay | Memories belong to users | Owner checks, generated-vs-real labels |
| Shadow / Mirror | Difficult reflections without judgment | Hide, soften, leave; never diagnose |
| Emotional Weather / Possible Futures | Feelings and futures are not fixed | Uncertainty labels and nonfatalistic language |
| Council | Care with honest limits | No model self-authorization; read-only defaults |
| Passport | Consent and ownership | Existing granular revoke/export/delete controls |
| Storytime / community | Stories support understanding | Licensed/synthetic, moderated and age-appropriate |

## Downstream review handoff

Current consumer implementation authority is `LifeLoggerAI/urai-spatial`, not legacy `LifeLoggerAI/UrAi`.
Spatial review branches may use an English **copy mirror** only until a separately reviewed, versioned Content adapter is accepted. Do not add an unaudited network dependency or conflate source mirror with canonical publication.

Any future audio/video variants require the existing `AccessibilityManifest` checks: video captions + transcript; audio transcript; spatial/reduced-motion equivalent; provenance, rights, separate review. `evaluatePublication` must remain false until all required approvals are valid.

## Acceptance

- [ ] Independent editorial review and copy/fact check.
- [ ] Human accessibility and trauma-informed review across mobile, keyboard, screen-reader and reduced sensory modes.
- [ ] Exact-SHA Content unit/type/build checks plus reviewer signature.
- [ ] Consumer branch exact-SHA integration tests and independent approval.
- [ ] Separate explicit publication/deployment approvals **after #493 HOLD is resolved**.
