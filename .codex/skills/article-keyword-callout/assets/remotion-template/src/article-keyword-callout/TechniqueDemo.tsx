import type { CSSProperties } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  CALLOUT_CHARACTERS,
  DOCUMENT_KICKER,
  DOCUMENT_LINES,
  SECONDARY_CHARACTERS,
  SOURCE_TITLE,
} from "./data";
import {
  CLAMP,
  EDITORIAL_EASE,
  FALL_EASE,
  measuredShakeX,
  measuredShakeY,
  measuredWipeProgress,
  progress,
} from "./motion";
import {
  TECHNIQUE_DEMO_LAYOUT as LAYOUT,
  TECHNIQUE_DEMO_SPEC,
  TECHNIQUE_DEMO_TOKENS as TOKENS,
} from "./tokens";

const documentStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  background: TOKENS.colors.paper,
  color: TOKENS.colors.ink,
  fontFamily: TOKENS.fontFamily,
};

const DocumentPage = () => (
  <div style={documentStyle}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.12,
        backgroundImage:
          "linear-gradient(90deg, rgba(24,28,25,0.05) 1px, transparent 1px), linear-gradient(rgba(24,28,25,0.025) 1px, transparent 1px)",
        backgroundSize: "54px 100%, 100% 8px",
      }}
    />

    <div
      style={{
        position: "absolute",
        left: 16,
        top: 300,
        width: 7,
        height: 1290,
        background: TOKENS.colors.guide,
        opacity: 0.22,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 16,
        top: LAYOUT.mainBar.y - 22,
        width: 10,
        height: 128,
        background: TOKENS.colors.red,
        opacity: 0.88,
      }}
    />

    <div
      style={{
        position: "absolute",
        left: 72,
        top: 272,
        color: TOKENS.colors.faintInk,
        fontSize: 19,
        fontWeight: 700,
        letterSpacing: 4,
      }}
    >
      {DOCUMENT_KICKER}
    </div>

    {DOCUMENT_LINES.map((line) => (
      <div
        key={`${line.top}-${line.copy}`}
        style={{
          position: "absolute",
          left: line.left ?? 82,
          top: line.top,
          width: 1120,
          whiteSpace: "nowrap",
          color: TOKENS.colors.bodyInk,
          opacity: line.opacity ?? 0.76,
          fontSize: line.size ?? 45,
          fontWeight: line.weight ?? 650,
          lineHeight: 1.25,
          letterSpacing: 0.6,
        }}
      >
        {line.copy}
      </div>
    ))}

    <div
      style={{
        position: "absolute",
        left: LAYOUT.sourceLine.x,
        top: LAYOUT.sourceLine.y - 7,
        width: LAYOUT.sourceLine.width,
        height: 68,
        whiteSpace: "nowrap",
        color: TOKENS.colors.ink,
        fontSize: 49,
        fontWeight: 900,
        lineHeight: "68px",
        letterSpacing: -0.5,
      }}
    >
      {SOURCE_TITLE}
    </div>
  </div>
);

const BlurDefinitions = ({ impactBlur }: { impactBlur: number }) => (
  <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
    <filter
      id="technique-peripheral-blur"
      x="-20%"
      y="-40%"
      width="140%"
      height="180%"
      colorInterpolationFilters="sRGB"
    >
      <feGaussianBlur stdDeviation="1.2 15" edgeMode="duplicate" />
    </filter>
    <filter
      id="technique-opening-blur"
      x="-25%"
      y="-50%"
      width="150%"
      height="200%"
      colorInterpolationFilters="sRGB"
    >
      <feGaussianBlur stdDeviation="2.2 28" edgeMode="duplicate" />
    </filter>
    <filter
      id="technique-impact-blur"
      x="-20%"
      y="-40%"
      width="140%"
      height="180%"
      colorInterpolationFilters="sRGB"
    >
      <feGaussianBlur stdDeviation={`0 ${impactBlur}`} edgeMode="duplicate" />
    </filter>
  </svg>
);

const PeripheralBlurLayer = () => {
  const { x, y } = LAYOUT.focusCenter;
  const mask = `radial-gradient(ellipse 470px 255px at ${x}px ${y}px, transparent 0%, transparent 40%, rgba(0,0,0,0.10) 57%, rgba(0,0,0,0.76) 78%, #000 100%)`;

  return (
    <AbsoluteFill
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        filter: "url(#technique-peripheral-blur) brightness(0.98)",
      }}
    >
      <DocumentPage />
    </AbsoluteFill>
  );
};

const OpeningBlurLayer = ({ frame }: { frame: number }) => {
  const opacity = interpolate(frame, [0, 18, 31], [1, 0.92, 0], CLAMP);

  return (
    <AbsoluteFill
      style={{
        opacity,
        filter: "url(#technique-opening-blur) brightness(1.01)",
      }}
    >
      <DocumentPage />
    </AbsoluteFill>
  );
};

const Callout = ({ fringe }: { fringe: number }) => {
  const frame = useCurrentFrame();
  const wipe = measuredWipeProgress(frame);
  const edgeStart = Math.max(0, wipe * 100 - (10 / LAYOUT.mainBar.width) * 100);
  const groupTop = LAYOUT.mainBar.y - 160;
  const mainTop = LAYOUT.mainBar.y - groupTop;
  const secondaryTop = LAYOUT.secondaryBar.y - groupTop;
  const emphasisLength = CALLOUT_CHARACTERS.filter(
    (character) => character.emphasis,
  ).length;
  const textShadow =
    fringe > 0
      ? `${-5 * fringe}px 0 rgba(0,205,190,${0.34 * fringe}), ${
          5 * fringe
        }px 0 rgba(230,28,76,${0.25 * fringe})`
      : "none";

  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.mainBar.x,
        top: groupTop,
        width: LAYOUT.mainBar.width,
        height: LAYOUT.secondaryBar.y + LAYOUT.secondaryBar.height - groupTop,
        opacity: wipe <= 0 ? 0 : 1,
        WebkitMaskImage: `linear-gradient(90deg, #000 0%, #000 ${edgeStart}%, transparent ${
          wipe * 100
        }%, transparent 100%)`,
        maskImage: `linear-gradient(90deg, #000 0%, #000 ${edgeStart}%, transparent ${
          wipe * 100
        }%, transparent 100%)`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: mainTop,
          width: LAYOUT.mainBar.width,
          height: LAYOUT.mainBar.height,
          background: TOKENS.colors.black,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: secondaryTop,
          width: LAYOUT.secondaryBar.width,
          height: LAYOUT.secondaryBar.height,
          background: TOKENS.colors.black,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 25,
          top: mainTop,
          height: LAYOUT.mainBar.height,
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
          fontFamily: TOKENS.fontFamilySerif,
          fontSize: 54,
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: -1.1,
          textShadow,
        }}
      >
        {CALLOUT_CHARACTERS.map((item, index) => {
          const charIn = progress(frame, 38 + item.delay, 20, FALL_EASE);
          const translateY = interpolate(
            charIn,
            [0, 0.82, 1],
            [-112, 7, 0],
            CLAMP,
          );

          return (
            <span
              key={`${item.character}-${index}`}
              style={{
                display: "inline-block",
                marginLeft: index === emphasisLength ? 34 : 0,
                color: item.emphasis
                  ? TOKENS.colors.green
                  : TOKENS.colors.white,
                fontSize: item.emphasis ? 56 : 54,
                opacity: charIn,
                transform: `translateY(${translateY}px)`,
              }}
            >
              {item.character}
            </span>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 46,
          top: secondaryTop,
          height: LAYOUT.secondaryBar.height,
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
          color: TOKENS.colors.white,
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 0.1,
          textShadow,
        }}
      >
        {SECONDARY_CHARACTERS.map((item, index) => {
          const charIn = progress(frame, 40 + item.delay, 18, FALL_EASE);

          return (
            <span
              key={`${item.character}-${index}`}
              style={{
                display: "inline-block",
                minWidth: item.character === " " ? 5 : undefined,
                opacity: charIn,
                transform: `translateY(${interpolate(
                  charIn,
                  [0, 0.84, 1],
                  [-34, 3, 0],
                  CLAMP,
                )}px)`,
              }}
            >
              {item.character}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const SceneContent = ({ frame, fringe }: { frame: number; fringe: number }) => (
  <AbsoluteFill>
    <DocumentPage />
    <PeripheralBlurLayer />
    <OpeningBlurLayer frame={frame} />
    <Callout fringe={fringe} />
  </AbsoluteFill>
);

const OpticalFinish = ({ disturbance }: { disturbance: number }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 640px 790px at 47% 51%, transparent 0%, transparent 38%, rgba(20,24,21,0.13) 72%, rgba(8,11,9,0.42) 100%)",
      }}
    />
    <AbsoluteFill
      style={{
        opacity: disturbance * 0.12,
        mixBlendMode: "multiply",
        background:
          "repeating-linear-gradient(90deg, transparent 0 10px, rgba(0,170,150,0.25) 11px 12px, transparent 13px 25px, rgba(190,20,62,0.18) 26px 27px)",
      }}
    />
  </AbsoluteFill>
);

export const TechniqueDemo = () => {
  const frame = useCurrentFrame();
  const opening = progress(frame, 0, 31, EDITORIAL_EASE);
  const openingScale = interpolate(opening, [0, 1], [0.9, 1], CLAMP);
  const openingY = interpolate(opening, [0, 1], [64, 0], CLAMP);
  const cameraScale = frame <= 104 ? openingScale : 1.97;
  const shakeX = measuredShakeX(frame);
  const shakeY = measuredShakeY(frame);
  const impactBlur = interpolate(
    frame,
    [0, 113, 114, 116, 118, 120, 126, 179],
    [0, 0, 4, 13, 9, 5, 0, 0],
    CLAMP,
  );
  const disturbance = interpolate(
    frame,
    [0, 113, 116, 120, 126, 179],
    [0, 0, 1, 0.62, 0, 0],
    CLAMP,
  );

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: TOKENS.colors.canvas,
      }}
    >
      <BlurDefinitions impactBlur={impactBlur} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: `${LAYOUT.cameraAnchor.x}px ${LAYOUT.cameraAnchor.y}px`,
          transform: `translate3d(${shakeX}px, ${openingY + shakeY}px, 0) scale(${cameraScale})`,
          filter: impactBlur > 0.01 ? "url(#technique-impact-blur)" : undefined,
          willChange: "transform, filter",
        }}
      >
        <SceneContent frame={frame} fringe={disturbance} />
      </div>

      <OpticalFinish disturbance={disturbance} />
    </AbsoluteFill>
  );
};

export const TECHNIQUE_DEMO_DURATION_IN_FRAMES =
  TECHNIQUE_DEMO_SPEC.durationInFrames;
export const TECHNIQUE_DEMO_FPS = TECHNIQUE_DEMO_SPEC.fps;
export const TECHNIQUE_DEMO_WIDTH = TECHNIQUE_DEMO_SPEC.width;
export const TECHNIQUE_DEMO_HEIGHT = TECHNIQUE_DEMO_SPEC.height;
