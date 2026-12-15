// Private analytics for the /analytics page.
// Runs on Vercel's servers, so the access token never reaches the browser.
//
// Set these in Vercel → Project → Settings → Environment Variables:
//   ANALYTICS_PASSWORD  the password you type on /analytics
//   VERCEL_TOKEN        an access token from vercel.com/account/tokens
//   VERCEL_PROJECT_ID   Project → Settings → General → Project ID
//   VERCEL_TEAM_ID      only if the project belongs to a team (leave unset for a personal account)

import { timingSafeEqual } from 'node:crypto'

const API = 'https://api.vercel.com/v1/query/web-analytics/visits'

function passwordMatches(given) {
  const expected = process.env.ANALYTICS_PASSWORD || ''
  if (!expected || typeof given !== 'string') return false
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

function day(date) {
  return date.toISOString().slice(0, 10)
}

async function query(endpoint, params) {
  const url = new URL(`${API}/${endpoint}`)
  url.searchParams.set('projectId', process.env.VERCEL_PROJECT_ID || '')
  if (process.env.VERCEL_TEAM_ID) url.searchParams.set('teamId', process.env.VERCEL_TEAM_ID)
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value))
  const response = await fetch(url, { headers: { Authorization: `Bearer ${process.env.VERCEL_TOKEN}` } })
  if (!response.ok) throw new Error(`Vercel API ${response.status}: ${await response.text()}`)
  const body = await response.json()
  return body.data
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Robots-Tag', 'noindex')

  if (!process.env.ANALYTICS_PASSWORD) {
    return res.status(500).json({
      error: 'ANALYTICS_PASSWORD is not set for this deployment. Add it in Vercel → Settings → Environment Variables, then redeploy.',
    })
  }
  if (!passwordMatches(req.headers['x-analytics-password'])) {
    // A short pause makes guessing the password slower
    await new Promise((resolve) => setTimeout(resolve, 600))
    return res.status(401).json({ error: 'Wrong password' })
  }
  if (!process.env.VERCEL_TOKEN || !process.env.VERCEL_PROJECT_ID) {
    return res.status(500).json({ error: 'VERCEL_TOKEN or VERCEL_PROJECT_ID is not set in Vercel' })
  }

  const days = Math.min(Math.max(parseInt(req.query.days, 10) || 30, 1), 30)
  const until = new Date()
  const since = new Date(until.getTime() - (days - 1) * 86400000)
  const range = { since: day(since), until: day(until) }
  // Leave out your own visits to this private page
  const notMe = "requestPath ne '/analytics'"

  try {
    const [daily, pages, referrers, countries, devices] = await Promise.all([
      query('aggregate', { ...range, by: 'day', filter: notMe }),
      // Enough rows to include every personal /hi/ link as well as the main pages
      query('aggregate', { ...range, by: 'requestPath', limit: 100, filter: notMe }),
      query('aggregate', { ...range, by: 'referrerHostname', limit: 8, filter: notMe }),
      query('aggregate', { ...range, by: 'country', limit: 8, filter: notMe }),
      query('aggregate', { ...range, by: 'deviceType', limit: 5, filter: notMe }),
    ])
    return res.status(200).json({ range, daily, pages, referrers, countries, devices })
  } catch (error) {
    return res.status(502).json({ error: String(error.message || error) })
  }
}
