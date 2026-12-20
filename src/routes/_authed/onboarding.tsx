import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/onboarding')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/authed/onboarding"!</div>
}
