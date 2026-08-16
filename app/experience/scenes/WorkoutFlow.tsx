"use client";

import { useEffect, useState } from "react";

type FlowState = "idle" | "exercising" | "complete";

/** Demo interval length — the real app runs 30s exercise / rest cycles. */
const INTERVAL_SECONDS = 10;
const TOTAL_EXERCISES = 12;

export function WorkoutFlow() {
  const [state, setState] = useState<FlowState>("idle");
  const [secondsLeft, setSecondsLeft] = useState(INTERVAL_SECONDS);

  useEffect(() => {
    if (state !== "exercising") {
      return;
    }
    const intervalId = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(intervalId);
          setState("complete");
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [state]);

  const ringProgress = (secondsLeft / INTERVAL_SECONDS) * 100;

  return (
    <div className={`flow-phone flow-workout is-${state}`}>
      <div className="flow-status"><span>9:41</span><span>▮▮▮ ◼</span></div>
      <div className="flow-body">
        {state === "idle" ? (
          <>
            <p className="flow-title">7 Min Workout</p>
            <p className="flow-hint">{TOTAL_EXERCISES} exercises · guided timer, cues, history</p>
            <div className="workout-dots" aria-hidden="true">
              {Array.from({ length: TOTAL_EXERCISES }, (_, index) => <i key={index} />)}
            </div>
            <button className="flow-button" type="button" onClick={() => setState("exercising")}>Start session</button>
          </>
        ) : null}

        {state === "exercising" ? (
          <>
            <div className="workout-ring" style={{ background: `conic-gradient(var(--experience-coral) ${ringProgress}%, rgba(255,255,255,.12) 0)` }}>
              <span>{secondsLeft}</span>
            </div>
            <p className="workout-exercise">Jumping jacks</p>
            <p className="flow-hint">Up next · Wall sit</p>
            <p className="flow-hint workout-demo">demo: {INTERVAL_SECONDS}s interval</p>
          </>
        ) : null}

        {state === "complete" ? (
          <>
            <p className="flow-logged"><span>✓</span> Session complete</p>
            <p className="flow-hint">History +1 · total {TOTAL_EXERCISES} exercises</p>
            <button className="flow-button" type="button" onClick={() => { setSecondsLeft(INTERVAL_SECONDS); setState("exercising"); }}>Go again</button>
          </>
        ) : null}
      </div>
    </div>
  );
}
