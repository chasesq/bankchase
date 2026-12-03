/** @jest-environment node */

import { NextRequest } from 'next/server'
import { GET as getSession } from '@/app/api/auth/session/route'
import { POST as login } from '@/app/api/auth/login/route'
import { GET as getAuditEvents } from '@/app/api/admin/workos-events/route'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/server'
import { listWorkOSEvents, listWorkOSEventTypes } from '@/lib/workos-audit'

jest.mock('@/lib/supabase/server', () => ({ createClient: jest.fn(), isSupabaseConfigured: jest.fn() }))
jest.mock('@/lib/workos-audit', () => ({
  isWorkOSAdminRole: (role: unknown) => role === 'admin' || role === 'auditor',
  listWorkOSEvents: jest.fn(),
  listWorkOSEventTypes: jest.fn(),
}))

const mockCreateClient = jest.mocked(createClient)
const mockConfigured = jest.mocked(isSupabaseConfigured)
const mockGetUser = jest.fn()
const mockGetSession = jest.fn()
const mockSignIn = jest.fn()

beforeEach(() => {
  jest.clearAllMocks()
  mockConfigured.mockReturnValue(true)
  mockCreateClient.mockResolvedValue({ auth: { getUser: mockGetUser, getSession: mockGetSession, signInWithPassword: mockSignIn } } as never)
  mockGetUser.mockResolvedValue({ data: { user: null }, error: null })
})

test('a forged demo admin cookie cannot create a session', async () => {
  const response = await getSession()
  expect(await response.json()).toEqual({ user: null, session: null })
  expect(response.headers.get('cache-control')).toContain('no-store')
  expect(mockGetSession).not.toHaveBeenCalled()
})

test('a verified Supabase user restores a session', async () => {
  const user = { id: 'verified-user', app_metadata: { role: 'customer' } }
  const session = { access_token: 'verified-token' }
  mockGetUser.mockResolvedValue({ data: { user }, error: null })
  mockGetSession.mockResolvedValue({ data: { session } })
  const response = await getSession()
  expect(await response.json()).toEqual({ user, session })
})

test('legacy admin credentials do not bypass Supabase', async () => {
  mockSignIn.mockResolvedValue({ data: { user: null, session: null }, error: { status: 400 } })
  const request = new NextRequest('http://localhost/api/auth/login', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'admin@bankchase.local', password: 'changeme' }),
  })
  const response = await login(request)
  expect(response.status).toBe(401)
  expect(response.cookies.get('demo_auth')).toBeUndefined()
  expect(mockSignIn).toHaveBeenCalled()
})

test('login requires a real Supabase session and does not accept an unverified security token', async () => {
  const user = { id: 'verified-user', email: 'person@example.com', app_metadata: {}, user_metadata: {} }
  mockSignIn.mockResolvedValue({ data: { user, session: null }, error: null })
  const request = () => new NextRequest('http://localhost/api/auth/login', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: user.email, password: 'password' }),
  })
  expect((await login(request())).status).toBe(401)
  mockSignIn.mockResolvedValue({ data: { user, session: { access_token: 'verified-token' } }, error: null })
  expect((await login(request())).status).toBe(200)
  const tokenRequest = new NextRequest('http://localhost/api/auth/login', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: user.email, password: 'password', token: '123456' }),
  })
  expect((await login(tokenRequest)).status).toBe(400)
})

test('audit events reject anonymous and non-admin users', async () => {
  const request = new NextRequest('http://localhost/api/admin/workos-events', { headers: { cookie: 'demo_auth=admin', authorization: 'Bearer demo-session' } })
  expect((await getAuditEvents(request)).status).toBe(403)
  mockGetUser.mockResolvedValue({ data: { user: { app_metadata: { role: 'customer' }, user_metadata: { role: 'admin' } } }, error: null })
  expect((await getAuditEvents(request)).status).toBe(403)
  expect(listWorkOSEvents).not.toHaveBeenCalled()
})

test('audit events allow a verified administrator', async () => {
  mockGetUser.mockResolvedValue({ data: { user: { app_metadata: { role: 'admin' } } }, error: null })
  jest.mocked(listWorkOSEvents).mockResolvedValue({ events: [], total: 0 })
  jest.mocked(listWorkOSEventTypes).mockResolvedValue([])
  const response = await getAuditEvents(new NextRequest('http://localhost/api/admin/workos-events'))
  expect(response.status).toBe(200)
})
