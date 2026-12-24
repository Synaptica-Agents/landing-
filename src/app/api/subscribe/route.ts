import { NextResponse } from 'next/server'

/**
 * Request form. Each request is forwarded to an n8n workflow
 * ("Synaptica Website: Entwurf-Anfragen"), which records it and notifies us.
 * N8N_WEBHOOK_URL in the environment overrides the default address.
 */
const WEBHOOK =
  process.env.N8N_WEBHOOK_URL ?? 'https://n8n.synaptica-agents.com/webhook/synaptica-anfrage-dfe271d351ff51b6'

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const name = clean(body.name, 120)
  const company = clean(body.company, 160)
  const email = clean(body.email, 200).toLowerCase()
  const source = clean(body.source, 40) || 'unknown'

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
  }
  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 })
  }
  if (!company) {
    return NextResponse.json({ error: 'Company is required' }, { status: 400 })
  }

  try {
    const res = await fetch(WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, company, email, source }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error('n8n answered ' + res.status)
    return NextResponse.json({ message: 'Success!' })
  } catch (err) {
    console.error('Subscribe error:', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 502 })
  }
}
