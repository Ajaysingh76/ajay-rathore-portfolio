"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { DEVICE_STAGES, getStageClassName, type DeviceStage } from "./deviceStages";

type DeviceScreenProps = {
  stage: DeviceStage;
  /** Remounts the screen per edit so the reload ripple replays. */
  reloadCount: number;
};

export function DeviceScreen({ stage, reloadCount }: DeviceScreenProps) {
  const [localTime, setLocalTime] = useState("--:--");

  useEffect(() => {
    const updateLocalTime = () => setLocalTime(formatLocalTime(new Date()));
    updateLocalTime();
    const intervalId = window.setInterval(updateLocalTime, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className={`device-screen ${getStageClassName(stage)}`} key={reloadCount}>
      <div className="device-status-bar"><span>{localTime}</span><span className="device-status-icons">▮▮▮ ◼</span></div>
      {stage === DEVICE_STAGES.SPLASH ? <SplashScreen /> : <HomeScreen stage={stage} />}
      <span className="device-ripple" aria-hidden="true" />
    </div>
  );
}

function SplashScreen() {
  return (
    <div className="device-splash">
      <span className="device-splash-mark">AR<span>✳</span></span>
      <span className="device-splash-label">hot reload / ready</span>
    </div>
  );
}

function HomeScreen({ stage }: { stage: DeviceStage }) {
  return (
    <div className="device-home">
      <div className="device-home-heading"><span>Good morning</span><b>{profile.shortName}.</b></div>
      <p className="device-kicker">{profile.role}</p>
      <h2>Build useful<br /><em>things.</em></h2>
      <div className="device-availability"><span className="device-live-dot" /> Available for work <b>●</b></div>
      <div className="device-home-card">
        <span>Current focus</span>
        <strong>{stage >= DEVICE_STAGES.HOME_HERO ? "Making work visible" : "Mobile · Web · APIs"}</strong>
        <i>↗</i>
      </div>
      <div className="device-home-footer"><span>Flutter</span><span>React</span><span>Node.js</span></div>
    </div>
  );
}

function formatLocalTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
