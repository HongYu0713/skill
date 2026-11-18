# Remotion Implementation Guide

## Canonical Approved Preset

The bundled preset reproduces the approved demo at 1080x1920, 30 fps, 180 frames. Its internal document stage is 1080x1440, centered without scaling inside the 9:16 canvas with 240 px paper sleeves above and below.

| Element | Canonical geometry |
| --- | --- |
| Source-line optical center | `(456, 981)` |
| Main bar | `x=38, y=934, w=854, h=94` |
| Secondary bar | `x=38, y=1042, w=757, h=41` |
| Shared camera anchor | `(17, 1069)` |
| Close scale | `1.97` |
| Close main-bar left/top | approximately `(58.4, 803.0)` |

The main bar's geometric center is `(465, 981)`. The 9 px horizontal difference from the source line's measured optical center is intentional and inside the approved 10 px tolerance. Vertical centers match exactly.

## Canonical Timeline

| Frames | Event |
| --- | --- |
| `0-31` | Opening resolves from vertical blur into the focused document region. |
| `37` | No callout is visible. |
| `38-75` | Compound bars reveal left-to-right; glyphs fall with fixed per-character delays. |
| `76-104` | Stable medium-view reading hold. |
| `104 -> 105` | One-frame hard cut from medium view to `1.97x` close view. |
| `114-126` | Short measured vertical smear, chromatic fringe, and asymmetric shake. |
| `127-179` | Completely settled close view. |

The measured wipe progress and shake samples live in `src/article-keyword-callout/motion.ts`. Preserve the curve unless the fps changes. When fps changes, resample by time without converting the hard cut into a tween.

## Template Layout

Copy from `assets/remotion-template/` into the target Remotion project:

```text
src/article-keyword-callout/
  TechniqueDemo.tsx
  data.ts
  index.ts
  motion.ts
  tokens.ts
scripts/
  validate-article-keyword-callout.ts
```

`src/CompositionRegistration.tsx` is a registration example. Merge its `Composition` into the project's actual Remotion root rather than creating two roots.

## Safe Customization Order

1. Replace all demo copy in `data.ts`, including `DOCUMENT_KICKER`, with the user's exact source and callout wording.
2. Recreate or ingest the user's document plane. Do not copy material from the teaching reference.
3. Measure `sourceLine`, `mainBar`, `secondaryBar`, and `cameraAnchor` in the same coordinate system.
4. Update `tokens.ts` and the alignment manifest together.
5. Confirm the main text fits without changing the user's wording.
6. Only then tune font size, inter-word gap, and the optional secondary strip.

If exact source wording cannot fit on one main bar, stop and ask which of these may change: canvas size, bar width, font size, line count, or wording. Do not choose silently.

## Camera Math

For a transform origin/anchor `A=(ax, ay)`, point `P=(px, py)`, and close scale `s`, the close point is:

```text
Pclose = A + (P - A) * s
```

For the canonical main bar:

```text
left = 17 + (38 - 17) * 1.97 = 58.37
top  = 1069 + (934 - 1069) * 1.97 = 803.05
```

This is why the left/top remain visually anchored while the long bar crops on the right. Do not replace this with a canvas-center scale.

## Porting To Another Resolution

Let `kx = outputWidth / 1080` and `ky = outputHeight / 1920`.

- If the entire composition is uniformly scaled, require `kx == ky` and multiply all canonical coordinates by that factor.
- If the source document has a different aspect ratio, remeasure the source line and anchor on the actual fitted document plane instead of independently scaling x and y.
- Preserve the document aspect ratio with letterboxing or paper sleeves.
- Scale the alignment tolerances with output width.
- Convert timeline frame numbers through seconds when fps changes.

## Validation Commands

From the target project, use the available package runner, for example:

```powershell
npx tsx scripts/validate-article-keyword-callout.ts
npx eslint src/article-keyword-callout scripts/validate-article-keyword-callout.ts
```

Validate the geometry manifest with:

```powershell
python <skill-dir>/scripts/validate_alignment.py <project>/alignment-manifest.json
```

Render review frames equivalent to 37, 38, 55, 75, 104, 105, 116, 126, and 179 before the final encode. Then probe and fully decode the final file.
