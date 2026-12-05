import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { previewSafetyEnabled, previewStaticOnly } from "@/lib/preview-safety";
import { getLegacyPageIdRedirect } from "@/lib/legacy-url-redirects";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const decapAsset = pathname === "/admin/index.html" || pathname === "/admin/config.yml";
  const adminRoute = pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/api/admin/");
  if ((decapAsset && previewSafetyEnabled()) ||
      (adminRoute && previewStaticOnly() && pathname !== "/api/admin/public-work-cases")) {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  if (pathname !== "/") return NextResponse.next();
  const redirect = getLegacyPageIdRedirect(pathname, request.nextUrl.searchParams);

  if (redirect) {
    return NextResponse.redirect(redirect.destination, redirect.statusCode);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/admin/:path*", "/api/admin/:path*"],
};
