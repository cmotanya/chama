import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faSliders, faUser } from "@fortawesome/free-solid-svg-icons";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getInitials } from "#/lib/utils";

export const Route = createFileRoute("/(authed)/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = Route.useRouteContext();
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-primary text-xs font-bold tracking-[0.16em] uppercase">
        Your account
      </p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Profile
      </h1>
      <p className="text-muted-foreground mt-1 text-sm">
        Your SmartChama account details.
      </p>

      <div className="border-border bg-card mt-7 overflow-hidden rounded-3xl border shadow-sm">
        <div className="from-primary-surface h-24 bg-gradient-to-r to-transparent" />
        <div className="px-5 pb-5 sm:px-7 sm:pb-7">
          <div className="-mt-10 flex items-end gap-4">
            <span className="border-card bg-primary text-primary-foreground flex size-20 items-center justify-center rounded-3xl border-4 text-2xl font-extrabold shadow-sm">
              {getInitials(user.name)}
            </span>
            <div className="pb-2">
              <h2 className="text-lg font-bold">{user.name}</h2>
              <p className="text-muted-foreground text-xs">SmartChama member</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <ProfileDetail icon={faUser} label="Full name" value={user.name} />
            <ProfileDetail
              icon={faPhone}
              label="Phone number"
              value={user.phone}
            />
          </div>

          <Link
            to="/settings"
            className="border-border hover:bg-muted mt-5 flex min-h-12 items-center justify-between rounded-2xl border px-4 text-sm font-semibold transition-colors"
          >
            <span className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={faSliders}
                className="text-primary"
                aria-hidden="true"
              />
              Account settings
            </span>
            <span className="text-muted-foreground" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProfileDetail({
  icon,
  label,
  value,
}: {
  icon: typeof faUser;
  label: string;
  value: string;
}) {
  return (
    <div className="border-border bg-background/70 flex min-h-20 items-center gap-3 rounded-2xl border px-4 py-3">
      <span className="bg-primary-surface text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
        <FontAwesomeIcon icon={icon} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="text-muted-foreground block text-xs">{label}</span>
        <span className="block truncate text-sm font-semibold">{value}</span>
      </span>
    </div>
  );
}
