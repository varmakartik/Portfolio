import { afterEach, describe, expect, it, vi } from 'vitest'
import { formatKaiReply, requestKaiReply, wakeKai } from './kaiClient'

const healthy = { ok: true, json: async () => ({ status: 'ok', api_key_set: true }) }
const startingPage = { ok: false, status: 502, headers: new Headers({ 'content-type': 'text/html' }) }

describe('KAI response adapter', () => {
  afterEach(() => vi.useRealTimers())

  it('keeps the existing chat text and action-link shape', () => {
    expect(formatKaiReply('**Connect** is live. [Live demo](https://crosser.vercel.app).', {
      title: 'Connect flow',
      steps: [{ label: 'Editor', detail: 'Write a document.' }],
    })).toEqual({
      text: 'Connect is live. Live demo.\n\nConnect flow\n1. Editor — Write a document.',
      link: 'https://crosser.vercel.app/',
      label: 'Live demo',
    })
  })

  it('sends only the configured public API URL and recent conversation', async () => {
    const fetcher = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ reply: 'KAI answer', visual: null }) })
    const pageContext = { section_id: 'projects', section_title: 'Projects', excerpt: 'Selected work' }
    const result = await requestKaiReply('What about it?', [{ role: 'user', content: 'Tell me about Connect' }], 'https://kai.example/', fetcher, pageContext)
    expect(result.text).toBe('KAI answer')
    expect(fetcher).toHaveBeenCalledTimes(1)
    expect(fetcher.mock.calls[0][0]).toBe('https://kai.example/chat')
    expect(JSON.parse(fetcher.mock.calls[0][1].body).history).toEqual([{ role: 'user', content: 'Tell me about Connect' }])
    expect(JSON.parse(fetcher.mock.calls[0][1].body).page_context).toEqual(pageContext)
  })

  it('reports unavailable when the health request fails', async () => {
    expect(await wakeKai('', vi.fn())).toBe(false)
    expect(await wakeKai('https://kai.example', vi.fn().mockRejectedValue(new Error('offline')))).toBe(false)
  })

  it('keeps waiting while the host is starting the bot', async () => {
    vi.useFakeTimers()
    const fetcher = vi.fn().mockResolvedValueOnce(startingPage).mockResolvedValueOnce(startingPage).mockResolvedValueOnce(healthy)
    const result = wakeKai('https://kai.example', fetcher)
    await vi.advanceTimersByTimeAsync(10000)
    expect(await result).toBe(true)
    expect(fetcher).toHaveBeenCalledTimes(3)
  })

  it('wakes the bot and asks again if it fell asleep mid-visit, but not when the bot itself reports an error', async () => {
    const fetcher = vi.fn().mockResolvedValueOnce(startingPage).mockResolvedValueOnce(healthy)
      .mockResolvedValueOnce({ ok: true, json: async () => ({ reply: 'Awake again' }) })
    expect((await requestKaiReply('Hello', [], 'https://kai.example', fetcher)).text).toBe('Awake again')
    const busy = vi.fn().mockResolvedValue({ ok: false, status: 503, headers: new Headers({ 'content-type': 'application/json' }) })
    await expect(requestKaiReply('Hello', [], 'https://kai.example', busy)).rejects.toThrow('KAI request failed')
    expect(busy).toHaveBeenCalledTimes(1)
  })
})
