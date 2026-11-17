# Flat infographic style system

This reference records the reusable grammar learned from `13439182284031779.mp4`. Values are measured or visually inferred from the supplied file and are starting points, not requirements that override the user's output settings.

## Reference facts

- Format: 1920 x 1080, 30 fps, 198.856 seconds, H.264 video with AAC stereo audio.
- Structure: continuous narrated explainer; no talking head; mostly original-looking 2D line art and diagrams.
- Camera: effectively locked. Perceived movement comes from object reveals, path drawing, state changes, and diagram reconfiguration.
- Background: a persistent warm paper field, faint city skyline, shared ground line, and a slightly darker subtitle rail.
- Visual density: large negative space, usually one dominant diagram and roughly 4-8 meaningful foreground objects.

## Layout contract

Treat the frame as four horizontal zones:

1. `0-15%`: small context labels, era markers, section title, or intentionally empty breathing room.
2. `15-76%`: primary semantic diagram. Keep important labels away from the extreme edges.
3. `76-82%`: shared horizon or ground line; objects can stand on or connect through it.
4. `82-100%`: subtitle rail. It may share the background hue but needs a visible value shift.

For other aspect ratios, preserve the roles rather than scaling every coordinate. A vertical version should stack diagrams and reserve a platform-safe caption zone.

## Color roles

The source is dominated by low-chroma warm neutrals, near-black outlines, blue flow paths, burnt red emphasis, muted gold, and occasional green. Approximate source-derived anchors:

- paper: `#E8E8D8` / `#E8D8C8`
- ink: `#282828`
- muted structure: `#B8B8A8`
- flow blue: `#5888C8`
- warning red: `#D84828`
- money gold: `#D89828`
- success green: `#188878`

Do not bind structure to these colors. A new episode can use, for example:

- cool editorial: mist `#EEF3F6`, ink `#24313A`, cyan `#2B8FA3`, coral `#E0634B`
- vivid learning: cream `#FFF6E5`, indigo `#3949AB`, orange `#F57C00`, mint `#25A18E`
- dark technical: navy `#101828`, slate `#344054`, electric blue `#53B1FD`, amber `#FDB022`

Assign stable roles: background, ink, structure, primary flow, warning/contrast, value/money, success. Do not choose a new random accent per scene.

## Typography

- Narration caption: one centered line, bold Chinese serif or highly readable editorial face, dark ink; highlight only 1-2 semantic keywords with an accent.
- Diagram label: compact sans or sturdy serif inside a small outlined tag.
- Section heading/statistic: larger scale but restrained; underline or rule is preferable to glow-heavy title effects.
- Caption and diagram labels are different systems. Diagram labels persist with objects; captions follow speech and replace one another.

Package a deterministic Chinese font before final delivery. Measure text and reduce copy or font size only under an explicit overflow rule; never silently drop words.

## Scene models

Choose the smallest model that expresses the clause:

- `flow`: value or information travels through a path, pipe, arrow, or row of nodes.
- `hierarchy`: a pyramid, ladder, funnel, or stacked containers shows level and distribution.
- `network`: people, industries, or concepts connect around a hub.
- `before-after`: shared stage with a labeled state change; preserve object identity across the change.
- `comparison`: two circles, doors, scales, columns, or panels expose incompatibility or tradeoffs.
- `closed-loop`: a pipe or boundary visibly recirculates value inside one system.
- `checklist`: requirements arrive sequentially and remain readable.
- `stat`: one number, a small source label, and one supporting visual; avoid fake chart complexity.
- `choice`: doors, branching paths, or gates turn an abstract conclusion into an actionable route.
- `conclusion`: recombine earlier motifs rather than introducing a completely new metaphor.

## Motion vocabulary

- `reveal`: 10-18 frames, opacity plus 8-24 px translation; use for labels and secondary objects.
- `pop`: 12-22 frames with a low-overshoot spring; use for icons, coins, checks, and key nouns.
- `draw`: animate SVG path length over 18-45 frames; use for flow, connection, boundary, or underline.
- `fill/drain`: change the contents of a persistent container to show allocation or loss.
- `route`: move a token along a drawn path only after the path's meaning is clear.
- `state swap`: keep the same object position while changing fill, label, quantity, or attached nodes.
- `spotlight`: a soft, brief cone or halo for attention; do not leave it pulsing indefinitely.
- `inspect`: move a magnifier or cursor across existing objects to support retrospective narration.
- `hard semantic cut`: use when the mental model changes. Preserve background/horizon/caption rail so the cut still feels part of one world.

Primary motion should usually settle before the next clause. Avoid concurrent unrelated loops. Subtle ambient motion is optional and should not compete with narration.

## Narration-to-motion mapping

- Noun spoken: reveal the corresponding object or label within roughly -3 to +6 frames of the word boundary.
- Verb spoken: start the causal motion at or just after the verb.
- List spoken: add one item per phrase, retaining earlier items unless the list is intentionally replacing states.
- Contrast marker such as “以前/现在” or “不是/而是”: preserve a common baseline and visibly swap or compare states.
- Numerical claim: hold the number long enough to read and include a source note in project data even when it is not on screen.
- Conclusion: slow the reveal rate, reuse earlier symbols, and hold the final state for at least 20-30 frames.

## Reference pacing

The sample uses about eight macro arguments and many smaller diagram states. Strong visual resets cluster around approximately 11.3, 20.6, 28.8, 48.5, 60.8, 83.8, 100.8, 105.6, 115.8, 123.5, 129.4, 159.5, 166.8, 171.8, and 174.9 seconds. These are observations, not a timing template.

Use phrase timing from the new voice track. Typical useful ranges:

- micro reveal: 0.3-0.8 seconds
- object state: 1-3 seconds
- diagram scene: 5-12 seconds
- complex model that accumulates: 12-22 seconds

## Originality and asset policy

- Rebuild the grammar with new SVG primitives and new scene composition.
- Reuse generic concepts such as arrows, doors, ladders, servers, people, labels, and pipelines only in newly authored forms.
- Record source/license/provenance for fonts, icons, Lottie files, music, and generated images.
- Prefer deterministic vector primitives for this style. Lottie is optional; AI-generated raster art should not become the default because it weakens cross-scene consistency.

## QA gates

- The main diagram can be understood with captions hidden.
- Captions remain readable with diagrams visible and never overlap diagram labels.
- Every highlighted word is present in the supplied narration.
- Object entries align with the words they represent.
- Flow direction, hierarchy, and before/after states are unambiguous on first viewing.
- No final-frame element is half-transitioned.
- Render and inspect the opening, every major scene reset, all numeric claims, the densest list, and the final conclusion.
