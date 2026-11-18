# Article Keyword Callout Style Contract

## Purpose And Boundary

This effect turns one line inside a dense document into the spatial anchor of a short shot. It is not a reusable black-card skin and it is not a default video style.

Use it only after an explicit request or an affirmative answer to the optional style question in `SKILL.md`. One approval applies to the identified shot, not automatically to the whole video or future videos.

## Visual Grammar

The viewer should experience four phases:

1. **Locate** — a dense document enters with vertical blur and resolves around one source line.
2. **Replace** — square black strips grow from the source line's left edge and cover that line in place.
3. **Read** — deterministic glyphs fall onto fixed strips; the emphasis substring is green and the supporting text is white.
4. **Commit** — the view hard-cuts to a close shot around the left-side source anchor, briefly smears vertically, and settles.

The source line, callout, and close cut must feel like the same object seen at two scales.

## Layer Contract

Use this stack inside one shared camera parent, back to front:

1. clean document;
2. duplicated document with vertical peripheral blur and an inverse soft focus mask;
3. opening blur duplicate that fades out early;
4. compound callout: main bar, secondary bar, main glyphs, secondary glyphs;
5. restrained vignette and the short impact disturbance.

All document-space layers share the same transform origin, scale, and translation. A layer may have its own mask, opacity, blur, or glyph-local transform, but not an independent camera move.

## Spatial Invariants

- The document plane retains its original aspect ratio.
- The source line is measured in document coordinates.
- The main bar directly covers the source line.
- Main-bar optical center and source-line optical center differ by at most the agreed tolerance. Canonical tolerances are 10 px horizontally and 1 px vertically at 1080x1920.
- The reveal keeps the left edge fixed. Only the right edge advances.
- The close view uses the left article rule/source-line anchor, not the canvas center.
- The first close frame is a cut, not an interpolated zoom frame.
- The close bar intentionally continues beyond the right edge of the canvas.

## Motion Invariants

- Bars do not fall, bounce, rotate, or scale independently.
- Glyph delays are deterministic so every frame is seek-safe and repeatable.
- The reveal and glyph fall are frame-driven; do not use CSS animations or transitions.
- The impact distortion starts after the close cut, is asymmetric, and settles within roughly 0.4 seconds.
- The disturbance never loops and is absent at the end.

## Typography And Color

- Bar corners are square.
- Main and secondary bars are near-black/pure black.
- Emphasis glyphs use a restrained green close to `#00B849`.
- Supporting glyphs use warm white.
- Dense body copy should create useful vertical texture without becoming decorative UI.
- Preserve the user's exact source wording. The callout may omit numbering or punctuation only when the user approves that transformation.

## Content And Rights

Use user-provided or original document content. Do not copy the teaching video's footage, logo, brand identifiers, or wording. The skill encodes the editing method and measured motion language only.

## Anti-Patterns

Reject the result if any of these are present:

- the label floats below or above the source line;
- the label is a rounded product card with padding and shadow;
- the source was pre-highlighted before the effect begins;
- the whole label drops from above instead of only the glyphs falling;
- persistent cyan/red rings or a neon halo appear;
- the close move is a gentle canvas-center zoom;
- document, blur, and label drift because they use different transforms;
- the effect is applied to ordinary subtitles, lower thirds, or every keyword in the video.

## Human Review Questions

At review, answer all of these with evidence from frames:

1. Can the source line and bar be overlaid without visible vertical drift?
2. Is the bar fixed while individual glyphs fall?
3. Does the close shot arrive in one frame around the same spatial anchor?
4. Does the right side crop naturally in the close view?
5. Is all disturbance gone by the settled close frame?
6. Is the original wording intact?
