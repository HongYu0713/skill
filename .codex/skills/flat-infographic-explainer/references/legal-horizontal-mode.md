# Legal Horizontal Mode

Use this mode for Chinese legal-education narration presented as a faceless, diagram-led 16:9 video. It is optimized for roughly 45–90 seconds but should follow the source audio rather than enforce a fixed length.

## Default delivery contract

- Canvas: 1920×1080, 16:9.
- Frame rate: 30fps unless the user specifies otherwise.
- Duration: `ceil(audioSeconds * fps)` frames; never trim the voice track to fit a round number.
- Final video: H.264, `yuv420p`, BT.709 color metadata, with AAC audio.
- Audio: narration at full intelligibility; no background music by default.
- Typography: a reliable Simplified Chinese sans-serif stack, with no remote font dependency required for rendering.

Treat these as defaults, not permission to overwrite explicit user settings. If the user requests another aspect ratio, palette, frame rate, layout, or music choice, keep the compatible parts of this visual grammar and honor the user's settings.

## Persistent stage

Keep a stable editorial environment throughout the video:

- upper context zone: series label, progress, or current legal topic;
- central semantic stage: the diagram for the current claim;
- lower caption rail: narration only, visually distinct from in-diagram labels;
- ambient layer: faint city, office, courthouse, document, or grid line art that does not compete with the claim.

Keep the persistent stage outside scene `Sequence` elements. Put only the foreground scene content inside each sequence. This prevents background flashes and makes scene changes feel like one connected explanation.

## Proven cool editorial palette

The Nov15 variant used these role-based colors:

| Role | Color | Use |
| --- | --- | --- |
| paper | `#EFF4F7` | main background |
| paperAlt | `#DDE9EE` | secondary fields |
| rail | `#E1E9EC` | caption rail |
| ink | `#17202A` | text and strong outlines |
| muted | `#60717C` | secondary text |
| structure | `#9EB1BC` | guides and inactive connections |
| primary | `#3566A8` | legal structure and main logic |
| warning | `#D95D4F` | misconception, negation, risk |
| money | `#E3A83B` | thresholds and amounts |
| success | `#2E9B7F` | mitigating factors and resolved states |
| white | `#FFFFFF` | cards and contrast surfaces |

Other palettes are welcome. Preserve the semantic roles, maintain strong text contrast, and avoid using color as the only carrier of meaning.

## Narrative architecture

Select only the beats supported by the narration. Do not force all nine beats into every video.

1. **Hook or question** — make the viewer predict an answer.
2. **Common misconception** — visualize the mistaken shortcut.
3. **Rule or threshold** — reveal the authoritative legal standard.
4. **Break the false equivalence** — use a crossed equation, severed arrow, or blocked shortcut.
5. **Evidence or case comparison** — introduce cases in spoken order with source-aware labels.
6. **Same category, different outcome** — merge into one legal category and then branch to different outcomes.
7. **Decision factors** — accumulate factors into a scale, matrix, or decision path.
8. **Takeaway** — restate the legal distinction in one visual sentence.
9. **Close or CTA** — resolve the composition instead of adding a new claim.

For other legal topics, substitute appropriate models: elements-of-offense checklist, procedure timeline, rights-and-duties split, evidence chain, liability allocation, or before/after rule change.

## Motion grammar

- Scene shell: about 12 frames in and 10 frames out with a restrained ease.
- Object reveal: 10–18 frames; use position plus opacity or scale, never opacity alone for every object.
- Line or relationship draw: 18–45 frames using deterministic SVG stroke progress.
- Emphasis: one short pulse, stamp, underline, balance shift, or blocked-path action tied to a spoken term.
- Stagger: 3–8 frames between peer items; preserve the narration order.
- Camera: usually fixed. Create energy through object choreography and changing relationships rather than arbitrary zooms.
- Scene duration: compute `endFrame - startFrame`. Adjacent internal scenes must share the same `Math.round(seconds * fps)` boundary to avoid one-frame gaps or overlaps. The final scene must end at the composition's `ceil(audioSeconds * fps)` total frame count, even when rounding the final timestamp would produce one fewer frame.

Every scene needs an entrance, at least one semantic change, and an exit or visual handoff. A permanently static composition fails this mode even if its captions change.

## Caption contract

- Review captions against the actual audio, not ASR alone.
- If the user supplies a script, treat it as the intended wording and align it to the audio. Put every script/audio discrepancy into the review-issues list instead of silently choosing one side. With audio only, create a timed transcript, a review-issues list, and reviewed captions.
- Keep one semantic line, usually 10–20 Chinese characters and preferably no more than 24 visible characters. Use measured width and still inspection rather than a character count alone.
- Correct legal homophones only with confidence from audio and context, for example `受惠→受贿`, `情结→情节`, `简为→减为`, and `这一党→这一档`.
- Arabic digits are acceptable when they preserve the spoken meaning and improve scanability.
- Start near the spoken phrase, keep the caption through its spoken end, and avoid captions shorter than about 0.65 seconds unless the delivery requires it.
- Highlight the longest meaningful phrase first so a shorter substring does not steal the emphasis.
- Never place source notes or diagram labels in the narration caption rail.

## Legal and evidence discipline

- Prefer current primary sources: legislation and judicial interpretations from official government or court sites, followed by official case releases.
- Record the applicable version or publication date when the rule may have changed.
- Give each material legal fact, number, and case card an explicit `sourceId` or evidence note. A source for a legal threshold does not automatically support a case outcome or a general sentencing formula.
- Treat published cases as examples, not deterministic rules. Show other facts or mitigating/aggravating factors when the narration relies on them.
- If the supplied narration conflicts with a primary source, do not silently repair the narration. Flag the exact sentence and source conflict before publication.
- Include a concise on-screen source label only when it remains legible; keep full URLs and review notes in the project evidence file.

## Production QA

1. From the repository root, validate continuous scene coverage and caption ranges with `.codex/skills/flat-infographic-explainer/scripts/validate_timeline.py`.
2. Run the repository's lint and type checks for the touched files.
3. Inspect a still from the beginning, middle, and settled state of every dense scene.
4. Inspect the frame immediately before and after each scene boundary for flashes or dead frames.
5. Check the opening, every numeric assertion, the densest caption, and the final frame explicitly.
6. Watch the preview at normal speed with sound, then scan it silently for visual pacing.
7. Confirm all numbers, legal terms, names, and case outcomes against the reviewed transcript and evidence notes.
8. Probe the final file for dimensions, fps, duration, codecs, audio track, pixel format, and color metadata.

## Reuse policy

Reuse stage, typography, motion helpers, cards, flows, figures, comparison panels, scales, checklists, and stamps. Create new semantic diagrams when the narration demands them. Do not solve every subject with the same three cards or the same scale merely because those components already exist.
