export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/dashboard/:path*", "/services/:path*", "/profile/:path*"],
};
