import { Button } from "#/components/ui/button";
import { currentUserFn } from "#/server/auth.functions";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/(authed)/dashboard")({
  beforeLoad: async () => {
    const user = await currentUserFn();

    if (!user) {
      throw redirect({ to: "/sign-in" });
    }

    return { user };
  },
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = Route.useRouteContext();

  return (
    <main className="bg-background text-foreground min-h-dvh px-6 py-8 sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-muted-foreground text-sm font-medium">
              Your chama space
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Welcome, {user.name.split(" ")[0]}
            </h1>
            <p className="text-muted-foreground mt-2">
              Here’s your account overview.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/signout">Sign out</Link>
          </Button>
        </header>

        <section
          aria-labelledby="account-heading"
          className="border-border bg-card rounded-3xl border p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="account-heading" className="text-lg font-semibold">
                Account
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                Your signed-in details
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-12">
              <div>
                <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                  Name
                </p>
                <p className="mt-1 font-medium">{user.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                  Phone
                </p>
                <p className="mt-1 font-medium">{user.phone}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="overview-heading"
          className="border-border bg-card rounded-3xl border p-6 sm:p-8"
        >
          <h2 id="overview-heading" className="text-lg font-semibold">
            Chama overview
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-6">
            Your group details and contribution activity will appear here.
          </p>
        </section>
      </div>
    </main>
  );
}
