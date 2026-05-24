import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

import { NextRequest, NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher(["/sign-in", "/sign-up"]);

const isOrganizationRoute = createRouteMatcher(["/orgs-selection(.*)"]);
export default clerkMiddleware((async (auth, req: NextRequest) => {
  const { userId , orgId } = await auth();
  // allow public routes
  if (isPublicRoute(req)) {
  return NextResponse.next();
  }
  
  // protect non-public routes
  if (!userId) {
    await auth.protect();
  }
  // allow org slection page 
  if (isOrganizationRoute(req)) {
    return NextResponse.next();
  }
  // protect all other routes with orgId
  if (!orgId && userId) {
    const orgSelection = new URL("/orgs-selection", req.url);
    return NextResponse.redirect(orgSelection);
  }
  return NextResponse.next();

})
);
export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
    // Always run for Clerk-specific frontend API routes
    '/__clerk/(.*)',
  ],
}
 
