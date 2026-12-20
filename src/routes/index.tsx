import { createFileRoute, Navigate, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/sign-in" });
  },
  component: IndexRouteComponent,
});

function IndexRouteComponent() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <Navigate to="/sign-in" replace />
      <p className="text-muted-foreground">
        Taking you to sign in…{" "}
        <a href="/login" className="underline">
          Continue
        </a>
      </p>
    </main>
  );
}
