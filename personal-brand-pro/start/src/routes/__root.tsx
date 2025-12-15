import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import '../styles/globals.css'

export const Route = createRootRoute({
  component: RootLayout
})

function RootLayout() {
  return (
    <html lang="en">
      <body>
        <Outlet />
      </body>
    </html>
  )
}
