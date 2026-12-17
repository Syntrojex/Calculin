import type { RefObject } from "react";

export async function downloadCanvasPNG(
  source: HTMLCanvasElement | RefObject<HTMLDivElement | null> | RefObject<HTMLCanvasElement | null>,
  filename: string
): Promise<void> {
  let sourceCanvas: HTMLCanvasElement | null = null;

  if (source instanceof HTMLCanvasElement) {
    sourceCanvas = source;
  } else if (source && "current" in source && source.current) {
    sourceCanvas =
      source.current instanceof HTMLCanvasElement
        ? source.current
        : (source.current.querySelector("canvas") as HTMLCanvasElement | null);
  }
  if (!sourceCanvas) return;

  const flattened = document.createElement("canvas");
  flattened.width = sourceCanvas.width;
  flattened.height = sourceCanvas.height;
  const ctx = flattened.getContext("2d");
  if (!ctx) return;

  const bg = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
  ctx.fillStyle = bg || (document.documentElement.classList.contains("dark") ? "#0a0a0f" : "#ffffff");
  ctx.fillRect(0, 0, flattened.width, flattened.height);
  ctx.drawImage(sourceCanvas, 0, 0);

  const blob: Blob | null = await new Promise((resolve) => flattened.toBlob(resolve, "image/png"));
  if (!blob) return;

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = `${filename}.png`;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}

export function slugifyForFilename(expr: string, maxLen = 24): string {
  const cleaned = expr.replace(/[^a-zA-Z0-9+\-*/^().]/g, "").slice(0, maxLen);
  return cleaned || "graph";
}
