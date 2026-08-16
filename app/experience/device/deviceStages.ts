/**
 * The device moves through a fixed sequence of visual states. The Hook scene
 * owns the splash → neutral-home transition; each hot-reload edit advances the
 * theme one step, so the "recolor" edit is the moment the theme actually
 * changes from neutral to coral.
 */
export const DEVICE_STAGES = {
  SPLASH: 0,
  HOME_NEUTRAL: 1,
  HOME_RECOLORED: 2,
  HOME_HERO: 3,
  HOME_SPRING: 4,
} as const;

export type DeviceStage = (typeof DEVICE_STAGES)[keyof typeof DEVICE_STAGES];

const STAGE_CLASS_NAMES: readonly string[] = [
  "",
  "",
  "device-stage-coral",
  "device-stage-coral device-stage-hero",
  "device-stage-coral device-stage-bounce",
];

export function getStageClassName(stage: DeviceStage) {
  return STAGE_CLASS_NAMES[stage] ?? "";
}
