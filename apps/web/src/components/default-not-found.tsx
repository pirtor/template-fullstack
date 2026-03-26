import { Link } from "@tanstack/react-router"

export function DefaultNotFound() {
  return (
    <div className="flex min-h-[40svh] flex-col items-start justify-center gap-3 px-6 py-16">
      <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
        404
      </p>
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="max-w-md text-sm leading-6 text-muted-foreground">
          The page you are looking for does not exist or has moved.
        </p>
      </div>
      <Link
        to="/"
        className="inline-flex h-10 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background"
      >
        Back home
      </Link>
    </div>
  )
}
