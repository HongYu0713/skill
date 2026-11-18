---
name: article-keyword-callout
description: "Build the approved document/article keyword-callout shot: a square black label is optically aligned over one source-text line, revealed left to right with deterministic falling glyphs, then hard-cuts to an anchor-preserving close-up. Use when the user explicitly requests this style, or ask once when a text-heavy article, judgment, evidence, or report shot has one clear line to emphasize. Do not apply it by default to general videos, subtitles, lower thirds, or card overlays."
---

# Article Keyword Callout

Create this as a spatially anchored editing move, not as a generic black title card.

## Decide Whether To Use It

1. Use the effect immediately when the user explicitly requests this skill, refers to the previously approved effect, or describes `原文同位黑条 -> 字符落下 -> 锚点特写`.
2. Otherwise, consider it only for a text-heavy article, judgment, evidence, contract, or report shot with one clearly identified source line.
3. In that relevant case, ask once: `这个镜头有一行核心文字需要从原文中突出。要不要使用“文章关键词视觉对齐”动效（原文同位黑条 → 字符落下 → 锚点特写）？`
4. Do not ask or use it for ordinary talking heads, subtitles, lower thirds, product shots, montages, or scenes without a specific source line.
5. If the user asks for autonomous completion and cannot answer, default to not using this optional effect.
6. Never turn one approved use into a whole-video default. Apply it only to the specific shot or shots that benefit from it.

## Lock The Inputs

Before implementation, identify:

- the exact source frame or recreated document plane;
- the exact source line and its measured rectangle;
- the exact emphasis substring and supporting copy;
- whether the narrow secondary strip is required;
- canvas size, fps, shot duration, and delivery codec.

Keep the user's source text verbatim. Do not silently shorten, paraphrase, split, reorder, or add words to make it fit. If the line cannot fit at a readable size, ask the user which wording or layout may change.

## Read The Contract

Read [references/style-contract.md](references/style-contract.md) on every use. Read [references/remotion-implementation.md](references/remotion-implementation.md) when implementing or adapting the Remotion preset.

Use [references/approved-keyframes.md](references/approved-keyframes.md) only as a visual target for the approved phases. Its images come from the original, user-approved demo—not from the teaching video.

## Build The Shot

1. Put the clean document, its vertical-blur duplicate, and the callout in one camera parent. Never animate those layers with separate camera transforms.
2. Measure the source line in document coordinates. Place the main bar so its optical center matches the source line's optical center.
3. Make the main and secondary bars square, pure black rectangles. They replace the source line in place; they are not floating cards.
4. Reveal the compound bars from left to right while keeping their left edge fixed.
5. Keep the bars stationary. Animate only glyphs with deterministic, seek-safe delays.
6. Hold the medium view long enough to read, then hard-cut in one frame to the close view around the source-line/left-rule anchor. Do not ease from the canvas center.
7. Apply the measured asymmetric vertical smear and shake only after the close cut, then settle it completely. Do not loop it.
8. Preserve surrounding context through a clear center band, vertical peripheral blur, and restrained vignette.

For a Remotion project, copy the relevant files from `assets/remotion-template/` and replace only the documented content and measured geometry. Prefer adapting the proven preset over retyping the animation.

## Adapt Geometry, Not The Visual Grammar

The bundled preset is canonical for 1080x1920 at 30 fps and 180 frames. For another document or resolution:

- derive bar geometry from the actual source-line rectangle;
- scale coordinates uniformly with the document plane;
- preserve the optical-center constraint;
- preserve the fixed-left reveal and one-frame anchor-preserving close cut;
- preserve relative timing in seconds when fps changes;
- keep the document plane's aspect ratio instead of stretching it.

Do not assume the canvas center is the source-line center.

## Validate

1. Create or update an alignment manifest based on `assets/remotion-template/alignment-manifest.json`.
2. Run `python <skill-dir>/scripts/validate_alignment.py <manifest-path>`.
3. Run the project's targeted lint/typecheck and the bundled TypeScript motion validator.
4. Inspect equivalent frames for: before reveal, reveal start, partial reveal, reveal complete, last medium frame, first close frame, disturbance peak, settled close, and final frame.
5. Render the final shot, probe its dimensions/fps/frame count/pixel format, and decode the full file.

For the canonical preset, inspect frames 37, 38, 55, 75, 104, 105, 116, 126, and 179.

## Reject These Near-Misses

- a rounded card below the source line;
- shadows, glass styling, persistent glow, or neon rings;
- a whole-card drop, bounce, or rotation;
- a smooth 1.1x canvas-center zoom;
- separately transformed blur, document, and callout layers;
- a bar whose optical center drifts from the source line;
- an effect repeated for every emphasized word or throughout the whole video;
- copied footage, branding, or wording from the teaching reference.

The shot is done only when the spatial alignment, cut timing, layer coupling, text integrity, visual inspection, and final media checks all pass.
