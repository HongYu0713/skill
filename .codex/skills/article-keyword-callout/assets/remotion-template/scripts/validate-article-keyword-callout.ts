import {
  measuredShakeY,
  measuredWipeProgress,
} from "../src/article-keyword-callout/motion";
import {
  TECHNIQUE_DEMO_LAYOUT as layout,
  TECHNIQUE_DEMO_SPEC as spec,
} from "../src/article-keyword-callout/tokens";

const assert = (condition: boolean, message: string) => {
  if (!condition) {
    throw new Error(message);
  }
};

const near = (actual: number, expected: number, tolerance: number) =>
  Math.abs(actual - expected) <= tolerance;

assert(spec.width === 1080, "Demo width must remain 1080px");
assert(spec.height === 1920, "Demo height must remain 1920px");
assert(spec.fps === 30, "Measured timing assumes 30fps");
assert(spec.durationInFrames === 180, "Demo must remain 180 frames");

const mainCenterX = layout.mainBar.x + layout.mainBar.width / 2;
const mainCenterY = layout.mainBar.y + layout.mainBar.height / 2;

assert(
  near(mainCenterX, layout.sourceLine.opticalCenterX, 10),
  "Main bar must preserve the source line's horizontal optical center",
);
assert(
  near(mainCenterY, layout.sourceLine.opticalCenterY, 1),
  "Main bar must preserve the source line's vertical optical center",
);
assert(measuredWipeProgress(37) === 0, "Wipe must be hidden before frame 38");
assert(
  near(measuredWipeProgress(38), (71 - 38) / (891 - 38), 0.0001),
  "Frame 38 must use the first measured reveal edge",
);
assert(measuredWipeProgress(75) === 1, "Wipe must finish on frame 75");

const punchScale = 1.97;
const closeLeft =
  layout.cameraAnchor.x +
  (layout.mainBar.x - layout.cameraAnchor.x) * punchScale;
const closeTop =
  layout.cameraAnchor.y +
  (layout.mainBar.y - layout.cameraAnchor.y) * punchScale;
const closeRight = closeLeft + layout.mainBar.width * punchScale;

assert(near(closeLeft, 58, 2), "Close-shot bar left edge drifted");
assert(near(closeTop, 804, 2), "Close-shot bar top edge drifted");
assert(
  closeRight > spec.width + 600,
  "Close shot must crop the bar on the right",
);

assert(measuredShakeY(113) === 0, "Shake must not start before frame 114");
assert(measuredShakeY(115) === 6.5, "First measured vertical reversal drifted");
assert(measuredShakeY(118) === -7, "Negative shake peak drifted");
assert(measuredShakeY(126) === 0, "Shake must settle by frame 126");

console.log(
  `Technique demo alignment OK: medium center=(${mainCenterX},${mainCenterY}), close left/top=(${closeLeft.toFixed(1)},${closeTop.toFixed(1)})`,
);
