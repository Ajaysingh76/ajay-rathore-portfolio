import { experienceLabels, hookSource } from "@/content/experience";
import { profile } from "@/content/profile";
import { DEVICE_STAGES, type DeviceStage } from "../device/deviceStages";
import { DeviceFrame } from "../device/DeviceFrame";
import { IdePanel } from "../ide/IdePanel";
import { useAutoTypeProgress } from "../scroll/useAutoTypeProgress";

type HookProps = {
  isMotionReduced: boolean;
};

const TYPING_DURATION_MS = 2600;
/** The device boots the moment runApp() finishes writing itself. */
const DEVICE_BOOT_PROGRESS = 0.82;

export function Hook({ isMotionReduced }: HookProps) {
  const typingProgress = useAutoTypeProgress(TYPING_DURATION_MS, !isMotionReduced);
  const isSourceComplete = typingProgress >= 0.999;
  const deviceStage: DeviceStage = typingProgress >= DEVICE_BOOT_PROGRESS
    ? DEVICE_STAGES.HOME_NEUTRAL
    : DEVICE_STAGES.SPLASH;

  return (
    <section id="hook" className="experience-scene experience-hook" data-scene="hook" aria-labelledby="hero-heading">
      <div className="experience-sticky-shell">
        <div className="experience-hero">
          <p className="experience-eyebrow"><span /> {profile.hero.eyebrow}</p>
          <h1 id="hero-heading">{profile.hero.heading.before} <em>{profile.hero.heading.emphasis}</em>{profile.hero.heading.after}</h1>
          <div className="experience-hero-columns">
            <div>
              <p className="experience-lede">{profile.hero.intro}</p>
              <div className="experience-top-actions">
                <a className="experience-start-link" href={`mailto:${profile.email}`}>{experienceLabels.hero.primaryAction} <span aria-hidden="true">↗</span></a>
                <a className="experience-build-link" href="#work">{experienceLabels.hero.secondaryAction} <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="experience-proof">
              <span>{experienceLabels.hero.proofKicker}</span>
              <strong>Nutraize — live on Android · {profile.hero.availability.toLowerCase()}</strong>
            </div>
          </div>
        </div>
        <div
          className="experience-instrument-stage"
          onPointerMove={(event) => {
            if (event.pointerType === "touch") return;
            const bounds = event.currentTarget.getBoundingClientRect();
            const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
            const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
            event.currentTarget.style.setProperty("--stage-tilt-y", `${x * 2.4}deg`);
            event.currentTarget.style.setProperty("--stage-tilt-x", `${y * -1.6}deg`);
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--stage-tilt-y", "0deg");
            event.currentTarget.style.setProperty("--stage-tilt-x", "0deg");
          }}
        >
          <div className="experience-instrument-meta" aria-hidden="true">
            <span><b>01</b> live build</span>
            <span>source <i>→</i> device</span>
          </div>
          <div className="experience-split-screen">
            <IdePanel
              source={hookSource}
              progress={typingProgress}
              fileName={experienceLabels.ideFile}
              language="Dart"
              status={isSourceComplete ? experienceLabels.hook.statusReady : experienceLabels.hook.statusTyping}
            />
            <DeviceFrame stage={deviceStage} reloadCount={0} />
          </div>
        </div>
        <div className="experience-scroll-hint"><span>{experienceLabels.scrollHint}</span><i>↓</i></div>
      </div>
    </section>
  );
}
