"use client";

import { useEffect, useState } from "react";

type FlowState = "courses" | "breathing" | "done";

const BREATH_PHASES = ["Inhale", "Exhale"] as const;
const BREATH_PHASE_MS = 4000;

const COURSES = [
  { id: "morning", name: "Morning stretch", detail: "8 poses · 6 min" },
  { id: "focus", name: "Focus flow", detail: "12 poses · 11 min" },
] as const;

export function YogaFlow() {
  const [state, setState] = useState<FlowState>("courses");
  const [courseName, setCourseName] = useState<string>(COURSES[0].name);
  const [breathPhase, setBreathPhase] = useState(0);
  const [breathCycles, setBreathCycles] = useState(0);

  useEffect(() => {
    if (state !== "breathing") {
      return;
    }
    const intervalId = window.setInterval(() => {
      setBreathPhase((phase) => (phase + 1) % BREATH_PHASES.length);
      setBreathCycles((cycles) => cycles + 1);
    }, BREATH_PHASE_MS);
    return () => window.clearInterval(intervalId);
  }, [state]);

  return (
    <div className={`flow-phone flow-yoga is-${state}`}>
      <div className="flow-status"><span>9:41</span><span>▮▮▮ ◼</span></div>
      <div className="flow-body">
        {state === "courses" ? (
          <>
            <p className="flow-title">Yoga</p>
            <p className="flow-hint">Animated tutorials, timed sessions, reminders.</p>
            {COURSES.map((course) => (
              <button className="yoga-course" type="button" key={course.id} onClick={() => { setCourseName(course.name); setState("breathing"); }}>
                <strong>{course.name}</strong>
                <span>{course.detail}</span>
                <i aria-hidden="true">▶</i>
              </button>
            ))}
          </>
        ) : null}

        {state === "breathing" ? (
          <>
            <button className="foodie-back" type="button" onClick={() => setState("courses")}>← {courseName}</button>
            <div className="yoga-breath" aria-hidden="true">
              <span className={`yoga-breath-circle is-${BREATH_PHASES[breathPhase]}`} />
            </div>
            <p className="yoga-phase">{BREATH_PHASES[breathPhase]}</p>
            <p className="flow-hint">{breathCycles} breath {breathCycles === 1 ? "cycle" : "cycles"} · pose timer running</p>
            <button className="flow-button" type="button" onClick={() => setState("done")}>Finish session</button>
          </>
        ) : null}

        {state === "done" ? (
          <>
            <p className="flow-logged"><span>✓</span> Session complete</p>
            <p className="flow-hint">{courseName} · progress saved · reminder set for tomorrow</p>
            <button className="flow-button" type="button" onClick={() => { setBreathCycles(0); setBreathPhase(0); setState("courses"); }}>Practice again</button>
          </>
        ) : null}
      </div>
    </div>
  );
}
