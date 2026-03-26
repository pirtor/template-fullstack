import { Link, createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  component: HomePage,
})

function HomePage() {
  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm">
        <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
          Vite + React + TanStack Router
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          File-based routing is now wired into `apps/web`
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          Add new pages inside <code>src/routes</code> and the route tree will
          be generated for you by the TanStack Router Vite plugin.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/about"
            className="inline-flex h-10 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background"
          >
            Open the about route
          </Link>
          <span className="text-xs text-muted-foreground">
            Devtools are available in the bottom corner during development.
          </span>
        </div>
      </div>

      <aside className="rounded-3xl border border-border/70 bg-card p-6 shadow-sm">
        <h2 className="text-sm font-semibold tracking-[0.16em] uppercase">
          Next steps
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
          <li>Create more route files in `src/routes`.</li>
          <li>Use `Link` and `useNavigate` for typed navigation.</li>
          <li>Keep route-specific loaders next to each route file.</li>
        </ul>
      </aside>
    </section>
  )
}
