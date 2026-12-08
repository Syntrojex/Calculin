import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export function enableSlowSpin(controls: OrbitControls, resumeDelayMs = 900) {
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.2;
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
