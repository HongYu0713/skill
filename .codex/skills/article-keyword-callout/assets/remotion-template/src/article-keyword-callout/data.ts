export type DocumentLine = {
  copy: string;
  top: number;
  left?: number;
  size?: number;
  weight?: number;
  opacity?: number;
};

export const DOCUMENT_KICKER = "事实材料与视觉层级 · ANALYSIS NOTES";

// Original demo copy. The density and line lengths deliberately behave like a
// text-heavy article so the duplicated vertical-blur layer has real structure.
export const DOCUMENT_LINES: DocumentLine[] = [
  {
    top: 356,
    copy: "在信息密集的画面里，观众不会平均阅读每一个部分。",
  },
  {
    top: 431,
    copy: "判断必须建立在可验证的材料上，而不是先有结论再找依据。",
  },
  {
    top: 506,
    copy: "事实、来源与推理之间需要清楚的边界，镜头同样如此。",
  },
  {
    top: 581,
    copy: "先决定这一刻要被看见的内容，再安排画面的观看顺序。",
  },
  {
    top: 656,
    copy: "位置、大小与清晰度共同构成一条稳定的视觉路径。",
  },
  {
    top: 1090,
    copy: "每一项判断都应回到材料本身：它来自哪里，又说明什么。",
  },
  {
    top: 1166,
    copy: "文字负责陈述，画面负责组织；重点越明确，理解越迅速。",
  },
  {
    top: 1242,
    copy: "当上下文仍被保留，局部的强调才不会脱离原来的语义。",
  },
  {
    top: 1366,
    copy: "画面中的层级，不是装饰，而是帮助观众完成一次判断。",
  },
  {
    top: 1442,
    copy: "清晰区域承载结论，模糊区域继续提供必要的背景关系。",
  },
  {
    top: 1518,
    copy: "镜头落定之后，给阅读留下短暂停顿，再进入下一层信息。",
  },
];

export const SOURCE_TITLE = "一、证据逻辑：事实判断的基础";
export const EMPHASIS_COPY = "“证据逻辑”";
export const SUPPORT_COPY = "是事实判断的基础";
export const SECONDARY_COPY =
  "Evidence logic forms the basis of factual analysis.";

export type CalloutCharacter = {
  character: string;
  delay: number;
  emphasis: boolean;
};

// Fixed delays reproduce the preset's random-looking fall while remaining
// deterministic and seek-safe in Remotion.
const PRIMARY_DELAYS = [4, 0, 7, 2, 12, 5, 9, 1, 14, 6, 11, 3, 15, 8];

export const CALLOUT_CHARACTERS: CalloutCharacter[] = Array.from(
  `${EMPHASIS_COPY}${SUPPORT_COPY}`,
).map((character, index) => ({
  character,
  delay: PRIMARY_DELAYS[index] ?? (index * 7) % 16,
  emphasis: index < Array.from(EMPHASIS_COPY).length,
}));

export const SECONDARY_CHARACTERS = Array.from(SECONDARY_COPY).map(
  (character, index) => ({
    character,
    delay: (index * 5 + 3) % 13,
  }),
);
