import { NextResponse } from 'next/server'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/server'

const noStore = { 'Cache-Control': 'no-store, max-age=0' }

export async function GET() {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json({ user: null, session: null }, { headers: noStore })
    }

    const supabase = await createClient()
    const { data: userData, error: userError } = await supabase.auth.getUser()

    if (userError || !userData.user) {
      return NextResponse.json({ user: null, session: null }, { headers: noStore })
    }

    const { data: sessionData } = await supabase.auth.getSession()
    return NextResponse.json(
      { user: userData.user, session: sessionData.session },
      { headers: noStore },
    )
  } catch (error) {
    console.warn('Session fetch unavailable:', error)
    return NextResponse.json({ user: null, session: null }, { headers: noStore })
  }
}
