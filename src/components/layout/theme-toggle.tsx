"use client";

import { useSyncExternalStore } from "react";

type ColorMode = "Light" | "Dark";

const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

function applyMode(mode: ColorMode) {
  document.documentElement.dataset.color = mode;
  document.documentElement.style.colorScheme = mode === "Dark" ? "dark" : "light";
}

function readMode(): ColorMode {
  return document.documentElement.dataset.color === "Dark" ? "Dark" : "Light";
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  function onStorage(event: StorageEvent) {
    if (event.key !== "theme") return;
    applyMode(event.newValue === "dark" ? "Dark" : "Light");
    notify();
  }

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerMode(): ColorMode {
  return "Light";
}

/**
 * DOM (`data-color`) adalah sumber kebenaran, bukan state React, supaya toggle
 * tidak bentrok dengan inline theme script. Server merender "Light".
 */
export function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, readMode, getServerMode);

  function toggle() {
    const next: ColorMode = readMode() === "Dark" ? "Light" : "Dark";
    applyMode(next);
    try {
      localStorage.setItem("theme", next === "Dark" ? "dark" : "light");
    } catch {
      // localStorage bisa diblokir (private mode); tema tetap berlaku di sesi ini.
    }
    notify();
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={mode === "Dark"}
      className="motion-press text-label inline-flex min-h-(--target-touch) min-w-(--target-touch) items-center justify-center text-subtle hover:text-fg-default"
    >
      {mode === "Dark" ? "Dark" : "Light"}
    </button>
  );
}
