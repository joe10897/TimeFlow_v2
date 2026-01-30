export { auth as middleware } from "@/auth"

export const config = {
  matcher: ["/clock-in/:path*", "/api/attendance/:path*"],
}
