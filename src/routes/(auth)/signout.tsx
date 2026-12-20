import { createFileRoute, redirect } from "@tanstack/react-router";
import { signoutFn } from "#/server/auth.functions";

export const Route = createFileRoute("/(auth)/signout")({
  beforeLoad: async () => {
    await signoutFn();
    throw redirect({ to: "/sign-in" });
  },
  component: signOutPage,
});

function signOutPage() {
  return (
    <main className="bg-background text-foreground flex min-h-dvh items-center justify-center px-6">
      <p className="text-muted-foreground text-sm">Signing you out...</p>
    </main>
  );
}
