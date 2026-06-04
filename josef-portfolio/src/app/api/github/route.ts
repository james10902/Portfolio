import { NextResponse } from 'next/server'

const GITHUB_USERNAME = 'james10902'
const CACHE_DURATION = 300 // 5 minutes

let cachedRepos: unknown[] = []
let cacheTimestamp = 0

export async function GET() {
  const now = Date.now()

  if (cachedRepos.length > 0 && now - cacheTimestamp < CACHE_DURATION * 1000) {
    return NextResponse.json(cachedRepos, {
      headers: {
        'Cache-Control': `public, s-maxage=${CACHE_DURATION}, stale-while-revalidate=60`,
      },
    })
  }

  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
    }

    // Optional: use a GitHub token if available for higher rate limits
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    }

    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=owner`,
      { headers }
    )

    if (!res.ok) {
      throw new Error(`GitHub API error: ${res.status}`)
    }

    const data = await res.json()
    const filtered = data.filter(
      (repo: Record<string, unknown>) => !repo.fork && !repo.archived
    )

    cachedRepos = filtered
    cacheTimestamp = now

    return NextResponse.json(filtered, {
      headers: {
        'Cache-Control': `public, s-maxage=${CACHE_DURATION}, stale-while-revalidate=60`,
      },
    })
  } catch (error) {
    console.error('GitHub API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch repositories' },
      { status: 500 }
    )
  }
}
