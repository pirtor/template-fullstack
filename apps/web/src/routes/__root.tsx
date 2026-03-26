import { Link, Outlet, createRootRoute } from "@tanstack/react-router"
import { TanStackDevtools } from "@tanstack/react-devtools"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"

function RootLayout() {
  return (
    <>
      <div className="flex min-h-svh p-6">
        <main className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
          <nav className="flex items-center gap-3 font-mono text-sm text-muted-foreground">
            <Link
              to="/"
              activeOptions={{ exact: true }}
              className="py-1 transition-colors hover:text-foreground [&.active]:text-foreground"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="py-1 transition-colors hover:text-foreground [&.active]:text-foreground"
            >
              About
            </Link>
          </nav>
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
    </>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
})
