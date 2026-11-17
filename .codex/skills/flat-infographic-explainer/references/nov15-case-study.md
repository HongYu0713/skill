# Nov15 Legal Explainer Case Study

This is the verified reference implementation for the user's preferred horizontal legal-video mode. Use it as a production baseline, not as a mandatory scene template.

## Output and visual direction

- Narration length: 63.53 seconds.
- Composition: 1920×1080, 30fps, 1906 frames.
- Visual direction: cool editorial flat infographic on a mist-blue paper field.
- Persistent elements: ambient city line art, top topic/progress bar, central diagram stage, and lower one-line caption rail.
- Accent roles: indigo for legal structure, amber for money and thresholds, coral for false assumptions and risk, teal for mitigating factors and resolved states.

## Nine-scene implementation

| Time | Function | Visual model | Semantic motion |
| --- | --- | --- | --- |
| 0.00–4.88 | question | amount scale and question mark | scale draws, question enters, key phrase reveals |
| 4.88–12.18 | misconception correction | large-number labels versus `300万` | assumed amounts leave; threshold rises and locks |
| 12.18–17.08 | legal threshold | judicial document and threshold line | document opens, clause underlines, stamp lands |
| 17.08–19.94 | false equivalence | `300万 = 死刑?` | equation assembles and is crossed out |
| 19.94–33.14 | published cases | three evidence cards | cards enter in narration order; amount and sentence highlight |
| 33.14–39.14 | same category, different outcomes | shared category with branching results | cases converge, result paths branch |
| 39.14–49.04 | sentencing explanation | balance and six factors | factors enter; balance responds |
| 49.04–58.82 | takeaway | threshold versus automatic conclusion | threshold locks; invalid inference disconnects |
| 58.82–63.53 | close | shield and CTA | shield draws, line lifts, composition settles |

The portable lesson is the sequence of reasoning: visible question, visible legal rule, visible rejection of a shortcut, evidence, causal factors, and a concise conclusion. Future scripts may omit or replace any beat.

## Repository implementation map

When these files are present, inspect and reuse them rather than rebuilding equivalent primitives:

- `src/nov15/Nov15LegalExplainer.tsx` — composition, palette override, scene shell, scene-specific diagrams, and persistent caption lookup.
- `src/nov15/data.ts` — fps, duration, scene boundaries, reviewed captions, cases, factors, and evidence metadata.
- `src/nov15/components/FlatStage.tsx` — persistent stage and safe layout zones.
- `src/nov15/components/Typography.tsx` — topic labels and animated one-line narration captions.
- `src/nov15/components/motion.tsx` — deterministic reveal and SVG path-draw primitives.
- `src/nov15/components/Figures.tsx` — figures and document cards.
- `src/nov15/components/Flows.tsx` — money and node-chain relationship diagrams.
- `src/nov15/components/Panels.tsx` — comparisons, scale, checklist, and stamp primitives.
- `src/nov15/components/theme.ts` — role-based palette and typography tokens.
- `scripts/validate-nov15.ts` — project-specific data validation.
- `analysis/nov15/scene-plan.md` — reviewed scene and motion plan.
- `analysis/nov15/legal-source-review.md` — primary-source support and case-specific caveats.
- `analysis/nov15/qa-report.md` — final technical and visual QA record.

## Verified quality bar

The reference render passed these checks:

- all nine scenes continuously covered the audio timeline;
- all 29 captions were non-empty, single-line, non-overlapping, and within duration;
- legal threshold and three case examples were checked against official court or procuratorate sources;
- representative stills had no text overflow, unsafe captions, blank scenes, or frame-edge clipping;
- final output contained H.264 `yuv420p` BT.709 video and AAC 48kHz stereo audio.

## Lessons to carry forward

- Use a cool palette only as a preset; the structural grammar survives palette changes.
- Keep the stage persistent and change the foreground logic. This makes the video feel animated even with a fixed camera.
- Round shared internal scene boundaries once and derive duration by subtraction. End the final scene at the composition's `ceil(audioSeconds * fps)` total frame count. Independent rounding of starts, durations, or the final audio boundary can create one-frame holes or clip the tail.
- Keep captions global rather than nested inside scene transitions so they do not inherit scene opacity.
- Evidence cards need enough settled time to read; fast entrances cannot compensate for dense legal text.
- Amount is one input, not a sentencing formula. Use diagrams to show the remaining factors when explaining different outcomes.
- End with a resolved state. Do not introduce a new legal proposition during the CTA.
