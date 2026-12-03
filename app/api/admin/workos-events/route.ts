import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isWorkOSAdminRole, listWorkOSEventTypes, listWorkOSEvents } from '@/lib/workos-audit'

export const runtime = 'nodejs'

async function hasAuditAccess() {
  try {
    const supabase = await createClient()
    const { data: { user }, error } = await supabase.auth.getUser()
    return !error && Boolean(user && isWorkOSAdminRole(user.app_metadata?.role))
  } catch {
    return false
  }
}

export async function GET(request: NextRequest) {
  if (!(await hasAuditAccess())) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
  const url = new URL(request.url)
  const page = Math.max(1, Number(url.searchParams.get('page') ?? 1) || 1)
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get('limit') ?? 25) || 25))
  try {
    const [result, types] = await Promise.all([
      listWorkOSEvents({ page, limit, type: url.searchParams.get('type') || undefined, search: url.searchParams.get('search') || undefined }),
      listWorkOSEventTypes(),
    ])
    return NextResponse.json({ ...result, types, pagination: { page, limit, totalPages: Math.ceil(result.total / limit) } })
  } catch (error) {
    console.error('[v0] WorkOS audit event query failed', error)
    return NextResponse.json({ error: 'Unable to load WorkOS events' }, { status: 500 })
  }
}

export async function POST() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'GET' } })
}
