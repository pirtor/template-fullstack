import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/about")({
  component: AboutPage,
})

function AboutPage() {
  return (
    <section className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm">
      <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
        About this setup
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        TanStack Router is integrated with Vite
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
        The router uses the official Vite plugin, generates
        <code> routeTree.gen.ts </code>
        from <code>src/routes</code>, and exposes a typed router instance from
        <code>src/router.tsx</code>.
      </p>
    </section>
  )
}
