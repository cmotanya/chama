import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLock,
  faUnlock,
  faMoon,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { createFileRoute } from "@tanstack/react-router";
import ThemeToggle from "#/components/theme/theme-toggle";
import { useBalanceVisibility } from "#/components/balance-visibility";

export const Route = createFileRoute("/(authed)/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { hidden, toggle } = useBalanceVisibility();

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-primary text-xs font-bold tracking-[0.16em] uppercase">
        Make it yours
      </p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Settings
      </h1>
      <p className="text-muted-foreground mt-1 text-sm">
        Choose how SmartChama looks and what’s visible on your screen.
      </p>

      <div className="mt-7 space-y-4">
        <section className="border-border bg-card rounded-3xl border p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="bg-primary-surface text-primary flex size-11 shrink-0 items-center justify-center rounded-2xl">
                <FontAwesomeIcon icon={faMoon} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold">Appearance mode</h2>
                <p className="text-muted-foreground mt-1 max-w-md text-xs leading-relaxed">
                  Cycle between your system setting, light mode, and dark mode.
                </p>
              </div>
            </div>
            <ThemeToggle className="size-11 shrink-0 rounded-2xl" />
          </div>
          <div className="text-muted-foreground border-border mt-4 flex items-center gap-2 border-t pt-4 text-xs">
            <FontAwesomeIcon icon={faSun} aria-hidden="true" />
            Light
            <span aria-hidden="true">·</span>
            <FontAwesomeIcon icon={faMoon} aria-hidden="true" />
            Dark
          </div>
        </section>

        <section className="border-border bg-card rounded-3xl border p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="bg-primary-surface text-primary flex size-11 shrink-0 items-center justify-center rounded-2xl">
                <FontAwesomeIcon
                  icon={hidden ? faLock : faUnlock}
                  aria-hidden="true"
                />
              </span>
              <div>
                <h2 className="text-base font-bold">Balance privacy</h2>
                <p className="text-muted-foreground mt-1 max-w-md text-xs leading-relaxed">
                  Blur amounts and charts when you’re in public or sharing your
                  screen.
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-pressed={hidden}
              onClick={toggle}
              className={`focus-visible:ring-ring relative mt-1 inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors focus-visible:ring-2 focus-visible:outline-none ${hidden ? "bg-primary" : "bg-muted-foreground/35"}`}
            >
              <span
                className={`size-5 rounded-full bg-white shadow-sm transition-transform ${hidden ? "translate-x-5" : "translate-x-0"}`}
              />
              <span className="sr-only">
                {hidden ? "Balances are blurred" : "Balances are visible"}
              </span>
            </button>
          </div>
          <div className="text-muted-foreground border-border mt-4 border-t pt-4 text-xs">
            Currently {hidden ? "blurred" : "visible"}. You can also toggle this
            from the header.
          </div>
        </section>
      </div>
    </section>
  );
}
