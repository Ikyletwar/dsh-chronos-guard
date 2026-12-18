/**
 * ChronosGuard — host half.
 *
 * One global, in-memory work clock shared by every agent in this process. It is
 * intentionally dependency-free: a monotonic cumulative counter, one 1 s ticker,
 * one prompt-context line, one tool, and one local bridge for the widget.
 */
export const name = 'dsh-chronos-guard'

const BRIDGE_PATH = '/api/dsh-chronos-guard/state'
const MINUTE = 60_000
const DEFAULT_LIMIT_MS = 15 * MINUTE
const MAX_LIMIT_MS = 24 * 60 * MINUTE
const MAX_BODY_BYTES = 16 * 1024
const WARN_RATIO = 0.15
const HARD_STOP_REASON = 'ChronosGuard hard stop: work-time limit reached'
const GLOBAL_KEY = '__global__'

function sessionKey(value) {
  const candidates = [
    value?.sessionId,
    value?.session?.id,
    value?.agent?.sessionId,
    value?.agent?.session?.id,
  ]
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate !== '') return candidate.slice(0, 200)
  }
  return GLOBAL_KEY
}

function toClock(ms) {
  const total = Math.max(0, Math.floor(Number(ms) / 1000))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  const mm = String(minutes).padStart(2, '0')
  const ss = String(seconds).padStart(2, '0')
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`
}

function clampMinutes(value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return null
  return Math.min(1440, Math.max(0.5, Math.round(n * 2) / 2))
}

function initialState(autoHalt = true) {
  return {
    armed: false,
    limitMs: DEFAULT_LIMIT_MS,
    elapsedMs: 0,
    runningSince: null,
    running: false,
    halted: false,
    stopped: false,
    autoHalt,
    lastReason: '',
    updatedAt: Date.now(),
  }
}

function createClock() {
  let s = initialState(true)

  function materialize(now) {
    let elapsed = s.elapsedMs
    if (s.running && s.runningSince !== null) elapsed += Math.max(0, now - s.runningSince)
    return Math.max(0, Math.min(elapsed, s.limitMs))
  }

  function snapshot(now = Date.now()) {
    const elapsedMs = materialize(now)
    const remainingMs = Math.max(0, s.limitMs - elapsedMs)
    const warning = s.armed && remainingMs > 0 && remainingMs <= Math.floor(s.limitMs * WARN_RATIO)
    return {
      armed: s.armed,
      limitMs: s.limitMs,
      elapsedMs,
      remainingMs,
      running: s.running,
      halted: s.halted,
      stopped: s.stopped,
      autoHalt: s.autoHalt,
      warning,
      updatedAt: s.updatedAt,
    }
  }

  function commit(now) {
    if (s.running && s.runningSince !== null) {
      s.elapsedMs = Math.max(0, Math.min(s.limitMs, s.elapsedMs + Math.max(0, now - s.runningSince)))
      s.runningSince = now
    }
  }

  function start(now = Date.now()) {
    if (s.elapsedMs >= s.limitMs || materialize(now) >= s.limitMs) s.elapsedMs = 0
    s.armed = true
    s.running = true
    s.runningSince = now
    s.halted = false
    s.stopped = false
    s.updatedAt = now
  }

  function pause(now = Date.now()) {
    commit(now)
    s.running = false
    s.runningSince = null
    s.updatedAt = now
  }

  function reset(now = Date.now()) {
    s = initialState(s.autoHalt)
    s.updatedAt = now
  }

  function setLimit(minutes, now = Date.now()) {
    const value = clampMinutes(minutes)
    if (value === null) return false
    s.armed = true
    s.limitMs = Math.round(value * MINUTE)
    s.elapsedMs = 0
    s.running = true
    s.runningSince = now
    s.halted = false
    s.stopped = false
    s.lastReason = ''
    s.updatedAt = now
    return true
  }

  function extend(minutes, reason = '', now = Date.now()) {
    const value = clampMinutes(minutes)
    if (value === null) return false
    commit(now)
    s.limitMs = Math.min(MAX_LIMIT_MS, s.limitMs + Math.round(value * MINUTE))
    s.armed = true
    s.halted = false
    s.stopped = false
    s.lastReason = typeof reason === 'string' ? reason.slice(0, 240) : ''
    if (!s.running) {
      s.running = true
      s.runningSince = now
    }
    s.updatedAt = now
    return true
  }

  function setAutoHalt(enabled, now = Date.now()) {
    s.autoHalt = Boolean(enabled)
    s.updatedAt = now
  }

  function stop(now = Date.now()) {
    commit(now)
    s.running = false
    s.runningSince = null
    s.halted = false
    s.stopped = true
    s.updatedAt = now
  }

  function finish(now = Date.now()) {
    commit(now)
    s.running = false
    s.runningSince = null
    s.armed = false
    s.halted = false
    s.stopped = true
    s.updatedAt = now
  }

  function tick(now, onExpire) {
    if (!s.armed || !s.running) return
    if (materialize(now) < s.limitMs) return
    s.elapsedMs = s.limitMs
    s.running = false
    s.runningSince = null
    s.halted = false
    s.updatedAt = now
    if (s.autoHalt) {
      try {
        onExpire()
      } catch {
        // The clock still ends; only the reminder is best effort.
      }
    }
  }

  function contextLine(now = Date.now()) {
    if (!s.armed) return ''
    const view = snapshot(now)
    const head = `[Time: elapsed ${toClock(view.elapsedMs)} | limit ${toClock(view.limitMs)}`
    if (view.halted) return `${head} | HARD STOP: tools locked until the user extends or stops the session]`
    if (view.remainingMs <= 0) return `${head} | rem 00:00 | TIME UP: STOP now, start no new work, give the final summary report]`
    if (view.warning) return `${head} | rem ${toClock(view.remainingMs)} | WARN 15%: wrap up, save files, finish last step]`
    return `${head} | rem ${toClock(view.remainingMs)}]`
  }

  function isLocked() {
    return s.halted
  }

  function control(body, now = Date.now()) {
    const action = typeof body?.action === 'string' ? body.action : ''
    if (action === 'start') start(now)
    else if (action === 'pause') pause(now)
    else if (action === 'reset') reset(now)
    else if (action === 'stop') stop(now)
    else if (action === 'set') {
      if (!setLimit(body?.minutes, now)) return { ok: false, error: 'minutes must be between 0.5 and 1440' }
    } else if (action === 'extend') {
      if (!extend(body?.minutes, body?.reason, now)) return { ok: false, error: 'minutes must be between 0.5 and 1440' }
    } else if (action === 'autoHalt') {
      setAutoHalt(typeof body?.autoHalt === 'boolean' ? body.autoHalt : body?.enabled, now)
    } else {
      return { ok: false, error: 'unknown action' }
    }
    return { ok: true, state: snapshot(now) }
  }

  return { snapshot, start, pause, reset, setLimit, extend, setAutoHalt, stop, finish, tick, contextLine, isLocked, control }
}

function writeJson(res, status, body) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'referrer-policy': 'no-referrer',
    'cache-control': 'no-store',
  })
  res.end(JSON.stringify(body))
}

async function readJsonBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) throw new Error('request body too large')
    chunks.push(chunk)
  }
  if (size === 0) return {}
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function localSameOrigin(req) {
  const host = req.headers.host
  if (typeof host !== 'string' || host === '') return false
  if (req.headers['sec-fetch-site'] === 'cross-site') return false
  const origin = req.headers.origin
  if (origin !== undefined) {
    try {
      if (new URL(origin).host !== host) return false
    } catch {
      return false
    }
  }
  const remote = req.socket?.remoteAddress ?? ''
  return remote === '127.0.0.1' || remote === '::1' || remote === '::ffff:127.0.0.1'
}

function authRejection(connection, req) {
  if (connection === undefined || connection === null) return undefined
  try {
    if (typeof connection.admit === 'function') {
      const admission = connection.admit(req)
      if (admission && typeof admission === 'object') {
        if ('rejection' in admission) return admission.rejection
        if ('peer' in admission) return undefined
      }
      return 503
    }
    if (typeof connection.requestRejection === 'function') {
      return connection.requestRejection(req) ?? undefined
    }
  } catch {
    return 503
  }
  return undefined
}

function toolView(action, view) {
  return {
    ok: true,
    action,
    elapsed: toClock(view.elapsedMs),
    limit: toClock(view.limitMs),
    remaining: toClock(view.remainingMs),
    running: view.running,
    autoHalt: view.autoHalt,
    halted: view.halted,
    stopped: view.stopped,
    warning: view.warning,
  }
}

function renderTool(_args, value) {
  const v = value && typeof value === 'object' ? value : {}
  if (v.ok === false) return [{ type: 'text', text: `ChronosGuard: ${v.action ?? 'error'} failed — ${v.error ?? 'unknown error'}` }]
  const flags = []
  if (v.halted) flags.push('HARD STOP')
  else if (v.stopped) flags.push('stopped')
  else if (v.warning) flags.push('WARN 15%')
  else if (v.running) flags.push('running')
  else flags.push('paused')
  flags.push(v.autoHalt ? 'auto-halt on' : 'auto-halt off')
  return [{
    type: 'text',
    text: `ChronosGuard ${v.action}: elapsed ${v.elapsed} | limit ${v.limit} | rem ${v.remaining} | ${flags.join(' | ')}`,
  }]
}

const OUTPUT_SCHEMA = {
  type: 'object',
  properties: {
    ok: { type: 'boolean' },
    action: { type: 'string' },
    elapsed: { type: 'string' },
    limit: { type: 'string' },
    remaining: { type: 'string' },
    running: { type: 'boolean' },
    autoHalt: { type: 'boolean' },
    halted: { type: 'boolean' },
    stopped: { type: 'boolean' },
    warning: { type: 'boolean' },
    note: { type: 'string' },
    error: { type: 'string' },
  },
  required: ['ok', 'action'],
  additionalProperties: false,
}

export function apply(ctx) {
  const clocks = new Map()
  let liveAgents

  function clockFor(key) {
    const name = typeof key === 'string' && key !== '' ? key : GLOBAL_KEY
    let clock = clocks.get(name)
    if (!clock) {
      if (clocks.size >= 200) {
        const oldest = clocks.keys().next().value
        clocks.delete(oldest)
      }
      clock = createClock()
      clocks.set(name, clock)
    }
    return clock
  }

  ctx.inject(['agents'], (sctx) => {
    const agents = sctx.get('agents')
    liveAgents = agents
    sctx.effect(() => () => {
      if (liveAgents === agents) liveAgents = undefined
    }, 'chronos-guard: agents reference')
  })

  function notifyExpiry(key) {
    let agents = []
    try {
      agents = liveAgents?.list?.() ?? []
    } catch {
      agents = []
    }
    for (const agent of agents) {
      try {
        if (key !== GLOBAL_KEY && sessionKey(agent) !== key) continue
        const id = globalThis.crypto?.randomUUID?.()
          ?? `chronos-${Date.now()}-${Math.random().toString(36).slice(2)}`
        const message = {
          id,
          role: 'user',
          content: [{
            type: 'text',
            text: '[ChronosGuard] WAKTU HABIS. STOP sekarang — jangan mulai tool atau pekerjaan baru. Berikan ringkasan laporan akhir yang ringkas: apa yang selesai, file/perubahan penting, hasil verifikasi, dan sisa pekerjaan.',
          }],
          source: { kind: 'user' },
        }
        if (agent.status === 'running' && typeof agent.steer === 'function') agent.steer(message)
        else if (typeof agent.followup === 'function') agent.followup(message)
        else if (typeof agent.inject === 'function') agent.inject(message)
      } catch {
        // The timer still ends; only the reminder is best effort.
      }
    }
  }

  ctx.effect(() => {
    const timer = setInterval(() => {
      const now = Date.now()
      for (const [key, clock] of clocks) clock.tick(now, () => notifyExpiry(key))
    }, 1000)
    timer.unref?.()
    return () => clearInterval(timer)
  }, 'chronos-guard: one-second timer')

  ctx.inject(['tools'], (sctx) => {
    sctx.effect(() => sctx.tools.register({
      name: 'chronos',
      description: 'Manage this session\'s AI work-time budget. Use set once when starting heavy work, status to check remaining time, stop when the task is truly finished, and extend (with a reason) only when more time is genuinely required. Keep calls rare; time is already injected once per step.',
      parameters: {
        type: 'object',
        properties: {
          action: {
            type: 'string',
            enum: ['status', 'set', 'extend', 'stop'],
            description: 'status: read the clock; set: start a fresh budget and work timer; extend: add minutes; stop: finish and disable this session clock.',
          },
          minutes: {
            type: 'number',
            minimum: 0.5,
            maximum: 1440,
            description: 'Target or extension length in minutes. Required for set and extend.',
          },
          reason: {
            type: 'string',
            maxLength: 240,
            description: 'Why extra time is needed. Required for extend.',
          },
        },
        required: ['action'],
        additionalProperties: false,
      },
      output: {
        schema: OUTPUT_SCHEMA,
        render: renderTool,
      },
      async execute(args, exec) {
        const input = args && typeof args === 'object' ? args : {}
        const action = typeof input.action === 'string' ? input.action : 'status'
        const now = Date.now()
        const clock = clockFor(sessionKey(exec?.agent))
        if (action === 'status') return toolView(action, clock.snapshot(now))
        if (action === 'stop') {
          clock.finish(now)
          return toolView(action, clock.snapshot(now))
        }
        if (action === 'set') {
          if (input.minutes === undefined) return { ok: false, action, error: 'minutes is required for set' }
          if (!clock.setLimit(input.minutes, now)) return { ok: false, action, error: 'minutes must be between 0.5 and 1440' }
          return toolView(action, clock.snapshot(now))
        }
        if (action === 'extend') {
          if (input.minutes === undefined) return { ok: false, action, error: 'minutes is required for extend' }
          const reason = typeof input.reason === 'string' ? input.reason.trim() : ''
          if (reason === '') return { ok: false, action, error: 'reason is required for extend' }
          if (!clock.extend(input.minutes, reason, now)) return { ok: false, action, error: 'minutes must be between 0.5 and 1440' }
          const out = toolView(action, clock.snapshot(now))
          out.note = reason.slice(0, 240)
          return out
        }
        return { ok: false, action, error: 'unknown action' }
      },
    }), 'chronos-guard: chronos tool')
  })

  ctx.inject(['systemPrompt'], (sctx) => {
    sctx.effect(() => sctx.systemPrompt.context({
      name: 'chronos-guard:clock',
      order: 0,
      required: true,
      interpolate: false,
      text: (context) => clockFor(sessionKey(context)).contextLine(Date.now()),
    }), 'chronos-guard: one-line time context')
  })

  ctx.inject(['webServer'], (sctx) => {
    let connectionContext = sctx
    if (typeof sctx.inject === 'function') {
      sctx.inject(['connection.authentication'], (actx) => {
        connectionContext = actx
        actx.effect(() => () => {
          if (connectionContext === actx) connectionContext = sctx
        }, 'chronos-guard: bridge auth context')
      })
    }

    sctx.effect(() => sctx.get('webServer').register({
      kind: 'exact',
      path: BRIDGE_PATH,
      handler: async (req, res) => {
        if (!localSameOrigin(req)) {
          writeJson(res, 403, { ok: false, error: 'requests must come from the local GUI' })
          return
        }
        let connection
        try {
          connection = connectionContext.get('connection')
        } catch {
          connection = undefined
        }
        const rejection = authRejection(connection, req)
        if (rejection !== undefined) {
          writeJson(res, rejection, { ok: false, error: 'host authentication required' })
          return
        }

        let bridgeKey = GLOBAL_KEY
        try {
          bridgeKey = new URL(req.url ?? '/', 'http://localhost').searchParams.get('session') || GLOBAL_KEY
        } catch {
          bridgeKey = GLOBAL_KEY
        }
        const clock = clockFor(bridgeKey)

        if (req.method === 'GET') {
          writeJson(res, 200, { ok: true, state: clock.snapshot(Date.now()) })
          return
        }
        if (req.method !== 'POST') {
          writeJson(res, 405, { ok: false, error: 'method not allowed' })
          return
        }

        let body
        try {
          body = await readJsonBody(req)
        } catch {
          writeJson(res, 400, { ok: false, error: 'invalid JSON body' })
          return
        }
        const result = clock.control(body, Date.now())
        writeJson(res, result.ok ? 200 : 400, result)
      },
    }), 'chronos-guard: widget bridge')
  })
}

export default apply
