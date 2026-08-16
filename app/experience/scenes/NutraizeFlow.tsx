"use client";

import { useEffect, useState } from "react";

type FlowState = "idle" | "scanning" | "result" | "logged";

const SCANNING_MS = 900;

const MACROS = [
  { label: "Calories", value: 512, unit: "kcal" },
  { label: "Protein", value: 34, unit: "g" },
  { label: "Carbs", value: 52, unit: "g" },
  { label: "Fat", value: 18, unit: "g" },
] as const;

/** A tap-through of Nutraize's real loop: scan a plate → macros → logged. */
export function NutraizeFlow() {
  const [state, setState] = useState<FlowState>("idle");

  useEffect(() => {
    if (state !== "scanning") {
      return;
    }
    const timeoutId = window.setTimeout(() => setState("result"), SCANNING_MS);
    return () => window.clearTimeout(timeoutId);
  }, [state]);

  return (
    <div className={`flow-phone is-${state}`}>
      <div className="flow-status"><span>9:41</span><span>▮▮▮ ◼</span></div>
      <div className="flow-body">
        <div className="flow-plate" aria-hidden="true">
          <span className="flow-plate-base" />
          <span className="flow-food flow-food-one" />
          <span className="flow-food flow-food-two" />
          <span className="flow-food flow-food-three" />
          <span className="flow-scan-line" />
        </div>

        {state === "idle" ? (
          <>
            <p className="flow-title">Today&apos;s lunch</p>
            <p className="flow-hint">Point at a plate. No searching, no typing.</p>
            <button className="flow-button" type="button" onClick={() => setState("scanning")}>Scan meal</button>
          </>
        ) : null}

        {state === "scanning" ? (
          <>
            <p className="flow-title">Detecting…</p>
            <p className="flow-hint">AI food recognition on-device</p>
            <button className="flow-button" type="button" disabled>Scanning…</button>
          </>
        ) : null}

        {state === "result" || state === "logged" ? (
          <>
            <div className="flow-macros" aria-label="Detected macros">
              {MACROS.map((macro, index) => (
                <div className="flow-macro" style={{ transitionDelay: `${index * 90}ms` }} key={macro.label}>
                  <span>{macro.label}</span>
                  <strong>{macro.value}<small>{macro.unit}</small></strong>
                  <i style={{ width: `${Math.min(macro.value / 6, 100)}%` }} />
                </div>
              ))}
            </div>
            {state === "logged" ? (
              <p className="flow-logged"><span>✓</span> Logged · streak 12 days</p>
            ) : (
              <button className="flow-button" type="button" onClick={() => setState("logged")}>Log meal</button>
            )}
          </>
        ) : null}
      </div>
      {state === "logged" ? (
        <button className="flow-again" type="button" onClick={() => setState("idle")}>Scan again ↻</button>
      ) : null}
    </div>
  );
}
