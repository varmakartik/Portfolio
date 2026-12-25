// The bot sleeps when nobody uses it, and the first request after that takes 30-60 seconds.
const HEALTH_TIMEOUT_MS = 60000
const WAKE_LIMIT_MS = 100000
const WAKE_RETRY_MS = 3000
const CHAT_TIMEOUT_MS = 75000

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
const baseUrl = apiUrl => apiUrl.trim().replace(/\/+$/, '')
// The bot always answers in JSON. An HTML error page comes from the host while the bot is starting.
const isStarting = response => !response.ok && !response.headers?.get('content-type')?.includes('json')

async function fetchWithTimeout(fetcher, url, options = {}, timeout = CHAT_TIMEOUT_MS) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)
  try {
    return await fetcher(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

function safeLink(url) {
  try {
    const parsed = new URL(url)
    return ['http:', 'https:', 'mailto:'].includes(parsed.protocol) ? parsed.href : null
  } catch {
    return null
  }
}

export function formatKaiReply(reply, visual) {
  let link
  let label
  const text = reply
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (_, title, url) => {
      if (!link && safeLink(url)) {
        link = safeLink(url)
        label = title
      }
      return title
    })
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .trim()

  if (!link) {
    const rawUrl = text.match(/https?:\/\/[^\s)]+/)
    if (rawUrl) {
      link = safeLink(rawUrl[0].replace(/[.,!?;:]+$/, ''))
      label = 'Open link'
    }
  }

  const steps = visual?.steps?.length
    ? `\n\n${visual.title}\n${visual.steps.map((step, index) => `${index + 1}. ${step.label} — ${step.detail}`).join('\n')}${visual.support ? `\n${visual.support}` : ''}`
    : ''

  return { text: text + steps, ...(link ? { link, label } : {}) }
}

// Resolves true once the bot can answer, waiting through a cold start if needed.
export async function wakeKai(apiUrl, fetcher = fetch) {
  if (!apiUrl?.trim()) return false
  const deadline = Date.now() + WAKE_LIMIT_MS
  while (Date.now() < deadline) {
    try {
      const health = await fetchWithTimeout(fetcher, `${baseUrl(apiUrl)}/health`, {}, HEALTH_TIMEOUT_MS)
      if (health.ok) {
        const status = await health.json()
        return status.status === 'ok' && status.api_key_set === true
      }
      if (!isStarting(health)) return false
    } catch (error) {
      // A timeout can mean a slow start; any other failure means the bot cannot be reached.
      if (error?.name !== 'AbortError') return false
    }
    await wait(WAKE_RETRY_MS)
  }
  return false
}

export async function requestKaiReply(message, history, apiUrl, fetcher = fetch, pageContext = null) {
  if (!apiUrl?.trim()) return null
  const ask = () => fetchWithTimeout(fetcher, `${baseUrl(apiUrl)}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history: history.slice(-12), page_context: pageContext }),
  })
  let response = await ask()
  // The bot may have gone to sleep since the page was opened.
  if (isStarting(response) && await wakeKai(apiUrl, fetcher)) response = await ask()
  if (!response.ok) throw new Error('KAI request failed')
  const data = await response.json()
  if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('KAI returned no reply')
  return formatKaiReply(data.reply, data.visual)
}
