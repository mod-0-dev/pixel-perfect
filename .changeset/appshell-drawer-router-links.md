---
"@mod-0-dev/pixel-perfect": patch
---

`AppShell` with `collapseTo="drawer"`: following a link from the menu now closes the drawer when the link belongs to a client-side router (Next's `Link`, TanStack Router, React Router). Before, it closed only for a plain `<a>`, and stayed open over the new page after every in-app navigation, because a router's link prevents the click's default to navigate itself. A modified click, `target="_blank"` and `download` still leave it open.
