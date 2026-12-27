import { useBalanceVisibility } from "#/components/balance-visibility";
import { PrivateAmount } from "#/components/dashboard/private-amount";
import {
  faArrowUp,
  faChevronDown,
  faCoins,
  faPeopleGroup,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(authed)/(dashboard)/dashboard")({
  component: DashboardPage,
});

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function DashboardPage() {
  const { user } = Route.useRouteContext();
  const { hidden: balancesHidden } = useBalanceVisibility();
  const firstName = user.name.trim().split(/\s+/)[0] || "there";

  return (
    <section className="mx-auto w-full max-w-7xl space-y-5 px-4 py-4 sm:px-6 sm:py-6">
      {/* Active Group Switcher Card */}
      <div className="border-border/80 bg-card hover:border-border flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 shadow-sm transition-colors sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="bg-primary-surface text-primary ring-primary/15 flex size-10 shrink-0 items-center justify-center rounded-xl ring-1">
            <FontAwesomeIcon
              icon={faPeopleGroup}
              className="text-sm"
              aria-hidden="true"
            />
          </span>
          <div className="min-w-0">
            <p className="text-foreground truncate text-sm leading-tight font-bold sm:text-base">
              Umoja Investment Group
            </p>
            <p className="text-muted-foreground mt-0.5 text-xs">
              Administrator · Treasurer
            </p>
          </div>
        </div>
        <FontAwesomeIcon
          icon={faChevronDown}
          className="text-muted-foreground shrink-0 text-xs"
          aria-hidden="true"
        />
      </div>

      {/* Greeting */}
      <div className="px-1">
        <h1 className="text-foreground text-xl font-bold tracking-tight sm:text-2xl">
          {getGreeting()}, {firstName}
        </h1>
        <p className="text-muted-foreground mt-0.5 text-sm">
          Here’s how your group is performing this month.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          {/* Hero: Total Group Savings */}
          <div className="from-primary to-primary/80 relative overflow-hidden rounded-3xl bg-linear-to-br p-5 text-white shadow-lg sm:p-7">
            {/* Decorative rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -bottom-14 size-52 rounded-full border-28 border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 right-12 size-32 rounded-full bg-white/10 blur-2xl"
            />

            <div className="relative flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium tracking-wide text-white/80 uppercase sm:text-sm sm:tracking-normal sm:normal-case">
                  Total Group Savings
                </p>
                <PrivateAmount
                  value="KSh 2,450,000"
                  hidden={balancesHidden}
                  className="mt-1.5 block text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl"
                />
              </div>

              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-sm sm:size-14">
                <FontAwesomeIcon
                  icon={faCoins}
                  aria-hidden="true"
                  className="text-xl text-white sm:text-2xl"
                />
              </span>
            </div>

            {/* Growth pill (strictly success green) */}
            <div className="relative mt-5 flex flex-wrap items-center gap-2.5">
              <span className="bg-success inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm sm:text-sm">
                <FontAwesomeIcon
                  icon={faArrowUp}
                  className="text-[11px]"
                  aria-hidden="true"
                />
                <PrivateAmount value="+12.5%" hidden={balancesHidden} />
              </span>
              <span className="text-xs font-medium text-white/80 sm:text-sm">
                from last month
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
