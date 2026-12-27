import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { currentUserFn } from "#/server/auth.functions";
import { AuthedMobileHeader } from "./navigation/mobile-header";
import { AuthedMobileFooter } from "./navigation/mobile-footer";
import { BalanceVisibilityProvider } from "#/components/balance-visibility";

export const Route = createFileRoute("/(authed)")({
  beforeLoad: async () => {
    const user = await currentUserFn();

    if (!user) {
      throw redirect({ to: "/sign-in" });
    }

    return { user };
  },
  component: AuthedLayout,
});

function AuthedLayout() {
  const { user } = Route.useRouteContext();

  return (
    <BalanceVisibilityProvider>
      <div className="bg-background text-foreground flex h-dvh flex-col overflow-hidden">
        <AuthedMobileHeader userName={user.name} />
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <AuthedMobileFooter />
          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-y-contain pb-20 lg:pb-0">
            <Outlet />
          </main>
        </div>
      </div>
    </BalanceVisibilityProvider>
  );
}
