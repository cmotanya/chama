import { useEffect, useState } from "react";
import {
  faEllipsis,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useRouterState } from "@tanstack/react-router";

import ThemeToggle from "#/components/theme/theme-toggle";
import {
  authedMobileFooterLinks,
  authedMobileFooterMoreLinks,
} from "#/data/authedLinks";
import { cn } from "#/lib/utils";

const tabBaseClass =
  "focus-visible:ring-ring relative flex min-h-14 w-full min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl px-1 outline-none transition-all duration-150 focus-visible:ring-2 active:scale-[0.96]";

export function AuthedMobileFooter() {
  const [moreOpen, setMoreOpen] = useState(false);

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const hash = useRouterState({ select: (state) => state.location.hash });

  const isDashboardLinkActive = (targetHash?: string) =>
    pathname === "/dashboard" && hash === (targetHash ?? "");

  const moreActive = authedMobileFooterMoreLinks.some(
    (item) => item.to === pathname,
  );

  // Close popover on Escape
  useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moreOpen]);

  return (
    <>
      {/* Backdrop */}
      {moreOpen && (
        <button
          type="button"
          aria-label="Close more navigation"
          onClick={() => setMoreOpen(false)}
          className="fixed inset-0 z-40 cursor-default bg-black/25 backdrop-blur-[2px] transition-opacity lg:hidden"
        />
      )}

      <footer className="border-border/70 bg-background/90 fixed inset-x-0 bottom-0 z-50 border-t pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:hidden">
        <nav
          aria-label="Main navigation"
          className="relative mx-auto grid min-h-17.5 w-full max-w-xl grid-cols-5 items-center gap-1 px-2 py-1.5"
        >
          {authedMobileFooterLinks.map((item) => {
            const active = isDashboardLinkActive(item.hash);

            return (
              <Link
                key={item.label}
                to="/dashboard"
                hash={item.hash ?? ""}
                onClick={() => setMoreOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  tabBaseClass,
                  active
                    ? "bg-primary-surface text-primary ring-primary/20 ring-1"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                )}
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className={cn(
                    "text-[17px] transition-transform",
                    active && "translate-y-0.5 scale-105",
                  )}
                  aria-hidden="true"
                />
                <span className="max-w-full truncate text-center text-[10px] leading-none font-semibold tracking-tight">
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* More Trigger */}
          <button
            type="button"
            onClick={() => setMoreOpen((open) => !open)}
            aria-expanded={moreOpen}
            aria-controls="mobile-more-menu"
            aria-label={moreOpen ? "Close more navigation" : "More navigation"}
            className={cn(
              tabBaseClass,
              moreOpen
                ? "bg-primary text-primary-foreground shadow-sm"
                : moreActive
                  ? "bg-primary-surface text-primary ring-primary/20 ring-1"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
            )}
          >
            <FontAwesomeIcon
              icon={moreOpen ? faXmark : faEllipsis}
              className="text-[17px]"
              aria-hidden="true"
            />
            <span className="text-[10px] leading-none font-semibold tracking-tight">
              {moreOpen ? "Close" : "More"}
            </span>
          </button>

          {/* Popover Sheet */}
          {moreOpen && (
            <section
              id="mobile-more-menu"
              aria-label="More navigation links"
              className="border-border/80 bg-card/98 animate-in fade-in-0 slide-in-from-bottom-3 absolute right-2 bottom-full z-50 mb-3 w-[min(20rem,calc(100vw-1rem))] rounded-3xl border p-2.5 shadow-2xl shadow-black/20 backdrop-blur-xl"
            >
              {/* Grab handle hint */}
              <div className="mb-1.5 flex justify-center">
                <span
                  aria-hidden="true"
                  className="bg-border h-1 w-9 rounded-full"
                />
              </div>

              <div className="px-3 pb-2">
                <p className="text-foreground text-sm font-bold tracking-tight">
                  More
                </p>
                <p className="text-muted-foreground text-xs">
                  Account, group setup & preferences
                </p>
              </div>

              <div className="space-y-1">
                {authedMobileFooterMoreLinks.map((item) => {
                  const active = item.to === pathname;
                  const isSignOut = item.to === "/signout";
                  const isCreate = item.to === "/onboarding";

                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMoreOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "focus-visible:ring-ring flex min-h-11 items-center justify-between rounded-2xl px-3 text-sm font-semibold transition-colors outline-none focus-visible:ring-2",
                        active && "bg-primary-surface text-primary",
                        !active &&
                          !isSignOut &&
                          !isCreate &&
                          "text-foreground hover:bg-muted/80",
                        isCreate &&
                          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
                        isSignOut && "text-error hover:bg-error-surface mt-1",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <FontAwesomeIcon
                          icon={item.icon}
                          className="w-4 opacity-90"
                          aria-hidden="true"
                        />
                        {item.label}
                      </span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="bg-primary size-1.5 rounded-full"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="border-border/70 bg-muted/40 mt-2.5 flex min-h-12 items-center justify-between rounded-2xl border px-3">
                <span className="text-foreground flex items-center gap-3 text-xs font-semibold">
                  <FontAwesomeIcon
                    icon={faSliders}
                    className="text-muted-foreground w-4"
                    aria-hidden="true"
                  />
                  Appearance
                </span>
                <ThemeToggle className="size-9 rounded-xl border-0 bg-transparent" />
              </div>
            </section>
          )}
        </nav>
      </footer>
    </>
  );
}
