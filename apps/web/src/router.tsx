import { createRouter } from "@tanstack/react-router"

import { DefaultNotFound } from "@/components/default-not-found.tsx"
import { routeTree } from "./routeTree.gen"

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
  defaultNotFoundComponent: DefaultNotFound,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
