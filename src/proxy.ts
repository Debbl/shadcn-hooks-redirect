import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const TARGET = 'https://shadcn-hooks.com'

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  return NextResponse.redirect(`${TARGET}${pathname}${search}`, 308)
}

export const config = {
  matcher: '/(.*)',
}
