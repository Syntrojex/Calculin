import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/**
 * Gentle idle rotation for 3D graphs.
 * Spins slowly while untouched; stops the moment the user grabs / zooms / pans
 * (so they can set their own view), and resumes slowly after they let go.
 * Everything else about the controls stays exactly as it was.
 */
export function enableSlowSpin(controls: OrbitControls, resumeDelayMs = 900) {
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.7; // ~1 turn per 85 s at 60 fps
  let timer: number | undefined;
  controls.addEventListener("start", () => {
    window.clearTimeout(timer);
    controls.autoRotate = false;
  });
  controls.addEventListener("end", () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { controls.autoRotate = true; }, resumeDelayMs);
  });
}
