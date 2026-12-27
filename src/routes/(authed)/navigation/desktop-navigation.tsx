import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(authed)/navigation/desktop-navigation')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(authed)/desktop-navigation"!</div>
}
