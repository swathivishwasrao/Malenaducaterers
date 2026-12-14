# Translation (English → ಕನ್ನಡ) – DEFERRED

**Status: deferred, not completed.** Automatic translation is a requirement, but no free, offline-capable, commercially usable engine has been verified yet. Nothing in this app claims to translate automatically today.

## What works now
- Kannada menus are typed or pasted by hand in the Kannada editor, separately from the English menu.
- The English original is never overwritten.
- The Kannada tab is always editable, and every save creates a new menu version.

## Where the feature will plug in
- `src/services/translation/` will hold a `TranslationService` interface: `translate(menu, { from: 'en', to: 'kn' }) → Promise<Menu>`.
- The first implementation is a manual/no-op provider. Swapping in a real engine later changes only that provider; the editor and version history do not change.

## Candidates to evaluate (not yet verified)
Each candidate must be checked for: license (commercial use), model/APK size, RAM on budget Android phones, Android integration effort, and accuracy on about 100 real Karnataka catering menu lines reviewed by the owner.

| Option | Concern to verify |
|---|---|
| IndicTrans2 (en→kn) | Code license vs. model weights license; model size is large for on-device use |
| NLLB-200 (incl. distilled 600M) | Weights are CC-BY-NC, which likely excludes commercial use |
| Opus-MT / Marian en-kn models | Whether a suitable en→kn model exists and its quality for food terms |
| Quantised on-device runtime (ONNX Runtime / CTranslate2 int8) | Needs a native module; Android size and speed |
| Self-hosted server (e.g. LibreTranslate or IndicTrans2 on the owner's PC) | Free, but works only when that server is running on the same network |

No candidate is recommended until verified. Any paid or hosted API requires your explicit approval first.

## Interim assistance (only if you approve later)
A small food glossary (for example idli, dosa, payasa, chitranna) could highlight known terms as hints while you type. It would be assistive, not a translation.

## Verification
- Translation quality: not tested.
- Device memory and size: not tested.
