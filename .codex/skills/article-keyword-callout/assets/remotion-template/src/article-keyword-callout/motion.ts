import { Easing, interpolate } from "remotion";

export const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const EDITORIAL_EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const FALL_EASE = Easing.bezier(0.18, 0.9, 0.28, 1.08);

export const progress = (
  frame: number,
  from: number,
  duration: number,
  easing = EDITORIAL_EASE,
) =>
  interpolate(frame, [from, from + duration], [0, 1], {
    ...CLAMP,
    easing,
  });

// Directly measured from the 30 native reveal frames in the reference.
const WIPE_FRAMES = [
  38, 39, 40, 41, 43, 44, 45, 47, 48, 49, 51, 52, 53, 54, 56, 57, 58, 60, 61,
  62, 63, 65, 66, 67, 69, 70, 71, 73, 74, 75,
];

const WIPE_RIGHT_EDGES = [
  71, 86, 104, 125, 149, 177, 206, 238, 272, 312, 349, 387, 428, 471, 518, 552,
  593, 632, 668, 712, 735, 767, 791, 815, 836, 854, 869, 881, 890, 891,
];

export const measuredWipeProgress = (frame: number) => {
  if (frame < WIPE_FRAMES[0]) {
    return 0;
  }

  return interpolate(
    frame,
    WIPE_FRAMES,
    WIPE_RIGHT_EDGES.map((edge) => (edge - 38) / (891 - 38)),
    CLAMP,
  );
};

export const measuredShakeY = (frame: number) =>
  interpolate(
    frame,
    [0, 113, 114, 115, 117, 118, 119, 120, 122, 123, 124, 126, 179],
    [0, 0, 0, 6.5, 4, -7, 3, 0, -1.5, 3, 1, 0, 0],
    CLAMP,
  );

export const measuredShakeX = (frame: number) =>
  interpolate(frame, [0, 113, 114, 126, 179], [0, 0, 2, 2, 2], CLAMP);
