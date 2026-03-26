import { Link, Outlet, createRootRoute } from "@tanstack/react-router"
import { TanStackDevtools } from "@tanstack/react-devtools"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"

function RootLayout() {
  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto flex min-h-svh w-full max-w-5xl flex-col px-6 py-6">
        <header className="mb-8 flex items-center justify-between rounded-2xl border border-border/70 bg-card/70 px-4 py-3 backdrop-blur">
          <div>
            <p className="text-sm font-medium text-foreground">
              TanStack Router
            </p>
            <p className="text-xs text-muted-foreground">
              apps/web now uses file-based routing
            </p>
          </div>
          <nav className="flex items-center gap-2 text-sm">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground [&.active]:bg-foreground [&.active]:text-background"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground [&.active]:bg-foreground [&.active]:text-background"
            >
              About
            </Link>
          </nav>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>

      <TanStackDevtools
        config={{
          position: "bottom-right",
        }}
        plugins={[
          {
            name: "TanStack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </div>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
})
