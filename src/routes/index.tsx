import { getRedirectFn } from "#/server/auth.functions";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: async () => {
    throw redirect({ to: await getRedirectFn() });
  },
  component: IndexRouteComponent,
});

function IndexRouteComponent() {
  return null;
}
