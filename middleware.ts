// import { clerkMiddleware } from "@clerk/nextjs/server";

// export default clerkMiddleware({
//   //publicRoutes: ["/", "/about"], // 👈 routes anyone can see
// });

// export const config = {
//   matcher: [
//     // Skip Next.js internals and static files
//     '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
//     // Always run for API routes
//     '/(api|trpc)(.*)',
//   ],
// };






import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';

const isAdminRoute = createRouteMatcher(['/admin(.*)']);
const isDashboardRoute = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth: any, req: NextRequest) => {
  // Ensure auth is available
  if (!auth) {
    return NextResponse.redirect(new URL('/sign-in', req.url));
  }

  // Handle admin routes
  if (isAdminRoute(req)) {
    const role = auth.sessionClaims?.publicMetadata?.role;
    if (role !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', req.url));
    }
  }

  // Handle dashboard routes
  if (isDashboardRoute(req)) {
    if (!auth.userId) {
      return NextResponse.redirect(new URL('/sign-in', req.url));
    }
  }

  // Allow the request to continue
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
