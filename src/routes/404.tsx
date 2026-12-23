import { createFileRoute } from "@tanstack/react-router";

import { NotFoundComponent } from "./__root";

// Prerendered to 404.html. Cloudflare serves it, with a 404 status, for any
// URL that has no file of its own.
export const Route = createFileRoute("/404")({
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: NotFoundComponent,
});
