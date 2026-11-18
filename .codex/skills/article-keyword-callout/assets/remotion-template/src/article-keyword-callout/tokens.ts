export const TECHNIQUE_DEMO_SPEC = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 6 * 30,
} as const;

/**
 * The reference is 1080x1440. Preserve that coordinate language inside the
 * 1080x1920 composition by centering the 3:4 stage with 240px paper sleeves.
 * All measured y values therefore equal reference-y + STAGE_Y.
 */
export const TECHNIQUE_DEMO_LAYOUT = {
  stageY: 240,
  sourceLine: {
    x: 55,
    y: 957,
    width: 770,
    height: 49,
    opticalCenterX: 456,
    opticalCenterY: 981,
  },
  mainBar: {
    x: 38,
    y: 934,
    width: 854,
    height: 94,
  },
  secondaryBar: {
    x: 38,
    y: 1042,
    width: 757,
    height: 41,
  },
  cameraAnchor: {
    x: 17,
    y: 1069,
  },
  focusCenter: {
    x: 465,
    y: 981,
  },
} as const;

export const TECHNIQUE_DEMO_TOKENS = {
  colors: {
    canvas: "#ECEDE9",
    paper: "#F5F5F2",
    ink: "#202321",
    bodyInk: "#3E4240",
    faintInk: "#777B78",
    guide: "#737874",
    red: "#B83B3B",
    black: "#111211",
    green: "#00B849",
    white: "#FFFDF8",
  },
  fontFamily:
    '"Noto Sans SC","Source Han Sans SC","Microsoft YaHei","PingFang SC",sans-serif',
  fontFamilySerif:
    '"Noto Serif SC","Source Han Serif SC","STSong","SimSun",serif',
} as const;
