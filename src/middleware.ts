import { NextResponse, type NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  const isDev = process.env.NODE_ENV !== 'production'
  const scriptSrc = isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'"
  const connectSrc = isDev
    ? "connect-src 'self' ws: wss: http://localhost:3000 http://127.0.0.1:3000"
    : "connect-src 'self'"
  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "img-src 'self' data: blob:",
    scriptSrc,
    "style-src 'self' 'unsafe-inline'",
    connectSrc,
    "font-src 'self' data:",
    "frame-ancestors 'none'",
    "worker-src 'self' blob:",
  ].join('; ')
  const res = NextResponse.next()
  res.headers.set('Content-Security-Policy', csp)
  return res
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api).*)',
  ],
}
