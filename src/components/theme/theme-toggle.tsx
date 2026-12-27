import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDesktop, faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { cn } from "#/lib/utils";

type ThemeMode = "light" | "dark" | "system";

function getInitialMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return "system";
}

function applyThemeMode(mode: ThemeMode, persist = true) {
  const resolved =
    mode === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : mode;

  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(resolved);
  document.documentElement.style.colorScheme = resolved;

  if (mode === "system") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", mode);
  }

  if (persist) localStorage.setItem("theme", mode === "system" ? "auto" : mode);
}

function nextMode(mode: ThemeMode): ThemeMode {
  if (mode === "system") return "light";
  if (mode === "light") return "dark";
  return "system";
}

export default function ThemeToggle({ className }: { className?: string }) {
  const [mode, setMode] = useState<ThemeMode>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getInitialMode();
    setMode(initial);
    applyThemeMode(initial, false);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || mode !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => applyThemeMode("system", false);
    media.addEventListener("change", syncSystemTheme);
    return () => media.removeEventListener("change", syncSystemTheme);
  }, [mode, mounted]);

  const next = nextMode(mode);
  const icon =
    mode === "system" ? (
      <FontAwesomeIcon icon={faDesktop} className="text-lg" />
    ) : mode === "dark" ? (
      <FontAwesomeIcon icon={faMoon} className="text-lg" />
    ) : (
      <FontAwesomeIcon icon={faSun} className="text-lg" />
    );

  return (
    <button
      type="button"
      onClick={() => {
        const updated = nextMode(mode);
        setMode(updated);
        applyThemeMode(updated);
      }}
      aria-label={`Theme is ${mode}. Switch to ${next} theme.`}
      title={`Theme: ${mode}`}
      aria-pressed={mode === "dark"}
      className={cn(
        "border-border bg-card text-foreground focus-visible:ring-ring hover:bg-muted flex size-12 cursor-pointer items-center justify-center rounded-xl border transition-colors focus-visible:ring-2 focus-visible:outline-none",
        className,
      )}
    >
      <span aria-hidden="true" suppressHydrationWarning>
        {mounted ? (
          icon
        ) : (
          <FontAwesomeIcon icon={faDesktop} className="text-lg" />
        )}
      </span>
    </button>
  );
}
