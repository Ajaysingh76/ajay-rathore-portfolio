import { experienceLabels } from "@/content/experience";
import { DeviceScreen } from "./DeviceScreen";
import type { DeviceStage } from "./deviceStages";

type DeviceFrameProps = {
  stage: DeviceStage;
  reloadCount: number;
  isReloading?: boolean;
};

export function DeviceFrame({ stage, reloadCount, isReloading = false }: DeviceFrameProps) {
  return (
    <div className="device-column" aria-label="Live app preview">
      <div className="device-column-label"><span>01</span><span>{experienceLabels.deviceLabel} / iPhone</span></div>
      <div className={`device-frame ${isReloading ? "is-reloading" : ""}`}>
        <div className="device-speaker" aria-hidden="true" />
        <DeviceScreen stage={stage} reloadCount={reloadCount} />
        <div className="device-home-indicator" aria-hidden="true" />
      </div>
      <p className="device-caption">{experienceLabels.deviceCaption}</p>
    </div>
  );
}
