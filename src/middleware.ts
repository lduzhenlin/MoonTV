/* eslint-disable no-console */

import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  // 直接放行所有请求，不需要密码验证
  return NextResponse.next();
}

// 配置middleware匹配规则
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
