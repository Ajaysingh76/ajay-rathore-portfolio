"use client";

import type { RefObject } from "react";
import { experienceLabels, hotReloadEdits, hotReloadSource } from "@/content/experience";
import { DEVICE_STAGES, type DeviceStage } from "../device/deviceStages";
import { DeviceFrame } from "../device/DeviceFrame";
import { IdePanel } from "../ide/IdePanel";
import { applyEdits, getEditIndex } from "../ide/TypingEngine";

type HotReloadProps = {
  progress: number;
  sectionRef: RefObject<HTMLElement | null>;
  isMotionReduced: boolean;
};

/** Each edit advances the device theme exactly one step, starting from the neutral home the Hook scene left on. */
const STAGE_BY_EDIT_INDEX: readonly DeviceStage[] = [
  DEVICE_STAGES.HOME_RECOLORED,
  DEVICE_STAGES.HOME_HERO,
  DEVICE_STAGES.HOME_SPRING,
];

const NARRATION_PROGRESS = 0.86;

export function HotReload({ progress, sectionRef, isMotionReduced }: HotReloadProps) {
  const editIndex = isMotionReduced ? hotReloadEdits.length - 1 : getEditIndex(progress, hotReloadEdits.length);
  const isReloading = editIndex >= 0;

  const activeEdit = editIndex >= 0 ? hotReloadEdits[editIndex] : undefined;
  const sourceWithEdits = applyEdits(hotReloadSource, hotReloadEdits, editIndex);
  const codeProgress = isMotionReduced ? 1 : Math.min(progress / 0.18, 1);
  const deviceStage: DeviceStage = editIndex >= 0 ? STAGE_BY_EDIT_INDEX[editIndex] : DEVICE_STAGES.HOME_NEUTRAL;
  const narrationVisible = isMotionReduced || progress >= NARRATION_PROGRESS;

  return (
    <section ref={sectionRef} className="experience-scene experience-hot-reload" data-scene="hot-reload">
      <div className="experience-sticky-shell">
        <div className="experience-scene-heading experience-hot-heading">
          <span className="experience-scene-kicker">{experienceLabels.hotReload.kicker}</span>
          <h2>{experienceLabels.hotReload.headingBefore}<br /><em>{experienceLabels.hotReload.headingEmphasis}</em></h2>
          <p>{narrationVisible ? experienceLabels.hotReload.narration : experienceLabels.hotReload.defaultNarration}</p>
        </div>
        <div className="experience-split-screen">
          <IdePanel
            source={sourceWithEdits}
            progress={codeProgress}
            activeEdit={activeEdit}
            isReloading={isReloading}
            fileName={experienceLabels.hotReloadTitle}
            language="Dart"
            status={isReloading ? experienceLabels.hotReload.statusReloading : activeEdit ? experienceLabels.hotReload.statusLive : experienceLabels.hotReload.statusWaiting}
          />
          <DeviceFrame stage={deviceStage} reloadCount={editIndex + 1} isReloading={isReloading} />
        </div>
        <div className="reload-rail" aria-label="Hot reload edits">
          {hotReloadEdits.map((edit, index) => (
            <div className={`reload-step ${index <= editIndex ? "is-complete" : ""} ${index === editIndex ? "is-active" : ""}`} key={edit.id}>
              <span>{String(index + 1).padStart(2, "0")}</span><b>{edit.id}</b><small>⚡ {edit.reloadTime}ms</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
