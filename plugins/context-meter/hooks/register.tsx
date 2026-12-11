import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionContextUsage, SessionCost, SessionRateLimit } from 'claude-code'

import type { Limit, Meter } from '../types'

const meter = atom({ plugin: 'context-meter', key: 'meter' } as const, null)

const LABELS: Record<string, string> = { five_hour: '5h', seven_day: '7gg', spend_limit: 'spesa' }

function fmt(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`
}

function colorFor(pct: number) {
  return pct >= 85 ? 'red' : pct >= 60 ? 'yellow' : 'green'
}

function untilReset(resetsAt: string | undefined, now: number) {
  if (!resetsAt) return ''
  const ms = Date.parse(resetsAt) - now
  if (!(ms > 0)) return ''
  const min = Math.round(ms / 60000)
  const d = Math.floor(min / 1440)
  const h = Math.floor((min % 1440) / 60)
  const m = min % 60
  return d > 0 ? ` (reset ${d}g ${h}h)` : h > 0 ? ` (reset ${h}h ${m}m)` : ` (reset ${m}m)`
}

function toMeter(context: SessionContextUsage, rateLimits: SessionRateLimit[], cost?: SessionCost): Meter {
  return {
    tokens: context.tokens ?? null,
    window: context.window,
    percent: context.percent ?? null,
    usd: cost?.usd ?? null,
    limits: rateLimits.map((l): Limit => ({ kind: l.kind, percentUsed: l.percentUsed, resetsAt: l.resetsAt })),
  }
}

async function save($: EngineInterface, m: Meter) {
  await update($, meter, () => m)
  const limits = (m.limits ?? []).map(l => ` · ${LABELS[l.kind] ?? l.kind} ${Math.round(l.percentUsed)}%`).join('')
  $.ui.status(`ctx ${m.tokens === null ? '–' : fmt(m.tokens)}/${fmt(m.window)} (${m.percent ?? 0}%)${limits}`)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const r = await next(e)
    const u = await $.session.usage()
    await save($, toMeter(u.context, u.rateLimits, u.cost))
    return r
  })

  on('session.measure', async ($, e, next) => {
    await save($, toMeter(e.context, e.rateLimits, e.cost))
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const m = await read($, meter)
    if (e.props.hasSurvey || m === null) {
      return next(e)
    }
    const { Box, Text } = $.ui.resolve(e)
    const pct = m.percent ?? 0
    const now = await $.clock.now()
    return (
      <Box>
        <Text dimColor>Contesto: </Text>
        <Text color={colorFor(pct)}>
          {m.tokens === null ? '–' : m.tokens.toLocaleString('it-IT')} / {m.window.toLocaleString('it-IT')} token ({pct}%)
        </Text>
        {(m.limits ?? []).map(l => (
          <Text key={l.kind}>
            <Text dimColor>{`  ·  ${LABELS[l.kind] ?? l.kind}: `}</Text>
            <Text color={colorFor(l.percentUsed)}>{`${l.percentUsed}%`}</Text>
            <Text dimColor>{untilReset(l.resetsAt, now)}</Text>
          </Text>
        ))}
        {m.usd !== null ? <Text dimColor>{`  ·  costo stimato $${m.usd.toFixed(2)}`}</Text> : null}
      </Box>
    )
  })
}
