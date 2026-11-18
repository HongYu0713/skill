import { Composition } from "remotion";
import {
  TechniqueDemo,
  TECHNIQUE_DEMO_DURATION_IN_FRAMES,
  TECHNIQUE_DEMO_FPS,
  TECHNIQUE_DEMO_HEIGHT,
  TECHNIQUE_DEMO_WIDTH,
} from "./article-keyword-callout";

/** Merge this Composition into the target project's real Remotion root. */
export const ArticleKeywordCalloutRegistration = () => (
  <Composition
    id="ArticleKeywordCallout"
    component={TechniqueDemo}
    durationInFrames={TECHNIQUE_DEMO_DURATION_IN_FRAMES}
    fps={TECHNIQUE_DEMO_FPS}
    width={TECHNIQUE_DEMO_WIDTH}
    height={TECHNIQUE_DEMO_HEIGHT}
  />
);
