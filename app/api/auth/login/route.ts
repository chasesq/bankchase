import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const { username, password, token } = await request.json()
    const email = typeof username === 'string' ? username.trim() : ''
    const secret = typeof password === 'string' ? password : ''

    if (!email || !secret) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }
    if (token !== undefined) {
      return NextResponse.json({ error: 'Security token sign-in is not available' }, { status: 400 })
    }
    if (!email.includes('@')) {
      return NextResponse.json({ error: 'Use your email address to sign in' }, { status: 400 })
    }

    const supabase = await createClient()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: secret })

    if (error || !data.user || !data.session) {
      if (error?.code === 'email_not_confirmed') {
        return NextResponse.json({ error: 'Please confirm your email before signing in' }, { status: 403 })
      }
      if (error?.status === 429) {
        return NextResponse.json({ error: 'Too many sign-in attempts. Please try again later.' }, { status: 429 })
      }
      if (error && (error.status === undefined || error.status >= 500)) {
        return NextResponse.json({ error: 'Unable to sign in right now' }, { status: 503 })
      }
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
    }

    const user = data.user
    return NextResponse.json({
      success: true,
      token: data.session.access_token,
      user: {
        id: user.id,
        email: user.email,
        username: user.user_metadata?.username ?? user.email,
        firstName: user.user_metadata?.firstName ?? '',
        lastName: user.user_metadata?.lastName ?? '',
        role: user.app_metadata?.role ?? 'customer',
        emailVerified: Boolean(user.email_confirmed_at),
      },
    }, { headers: { 'Cache-Control': 'no-store, max-age=0' } })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Unable to sign in right now' }, { status: 500 })
  }
}
