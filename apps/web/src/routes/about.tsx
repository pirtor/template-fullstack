import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/about")({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div>
      <h1 className="font-medium">About</h1>
      <p>This page is here to keep the routing example in place.</p>
      <p>Add new files in <code>src/routes</code> to create more pages.</p>
    </div>
  )
}
