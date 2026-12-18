window.__ModuleLoader__.load({
  id: '@local/dsh-chronos-guard',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const BRIDGE = '/api/dsh-chronos-guard/state'
    const MONO = "ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace"

    const S = {
      root: {
        boxSizing: 'border-box',
        flex: '1 1 400px',
        minWidth: 0,
        maxWidth: 560,
        alignSelf: 'center',
        display: 'grid',
        gap: 7,
        padding: '9px 11px',
        borderRadius: 12,
        border: '1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, .22))',
        background: 'var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #15171c))',
        color: 'var(--dsw-alias-label-primary, #e5e7eb)',
        boxShadow: '0 1px 2px rgba(0, 0, 0, .18)',
        overflow: 'hidden',
      },
      header: { display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 },
      brand: { display: 'flex', alignItems: 'center', gap: 6, flex: 'none' },
      grip: {
        fontFamily: MONO,
        fontSize: 10,
        lineHeight: 1,
        letterSpacing: '-1px',
        color: 'var(--dsw-alias-label-secondary, #94a3b8)',
        opacity: 0.5,
        userSelect: 'none',
        flex: 'none',
      },
      dot: { width: 7, height: 7, borderRadius: 999, flex: 'none', boxShadow: '0 0 0 3px rgba(94, 234, 212, .08)' },
      name: {
        fontFamily: MONO,
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: '.09em',
        textTransform: 'uppercase',
        color: 'var(--dsw-alias-label-secondary, #94a3b8)',
        whiteSpace: 'nowrap',
      },
      metrics: { display: 'flex', alignItems: 'baseline', gap: 12, marginLeft: 'auto', minWidth: 0 },
      metric: { display: 'grid', gap: 0, minWidth: 0 },
      metricLabel: {
        fontFamily: MONO,
        fontSize: 8,
        fontWeight: 600,
        letterSpacing: '.08em',
        textTransform: 'uppercase',
        color: 'var(--dsw-alias-label-secondary, #94a3b8)',
        lineHeight: 1.1,
      },
      numberSmall: {
        fontFamily: MONO,
        fontSize: 13,
        fontWeight: 650,
        fontVariantNumeric: 'tabular-nums',
        fontFeatureSettings: '"tnum"',
        lineHeight: 1.25,
        color: 'var(--dsw-alias-label-primary, #e5e7eb)',
      },
      numberBig: {
        fontFamily: MONO,
        fontSize: 19,
        fontWeight: 700,
        fontVariantNumeric: 'tabular-nums',
        fontFeatureSettings: '"tnum"',
        lineHeight: 1.05,
        letterSpacing: '-.02em',
      },
      iconButton: {
        width: 24,
        height: 24,
        borderRadius: 8,
        border: '1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, .22))',
        background: 'transparent',
        color: 'var(--dsw-alias-label-primary, #e5e7eb)',
        cursor: 'pointer',
        fontSize: 11,
        lineHeight: 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 'none',
        padding: 0,
      },
      mini: {
        position: 'fixed',
        right: 14,
        bottom: 14,
        zIndex: 60,
        width: 28,
        height: 28,
        borderRadius: 999,
        border: '1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, .22))',
        background: 'var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #15171c))',
        color: 'var(--dsw-alias-label-secondary, #94a3b8)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        opacity: 0.7,
        padding: 0,
        boxShadow: '0 2px 8px rgba(0, 0, 0, .28)',
      },
      track: {
        width: '100%',
        height: 3,
        borderRadius: 999,
        background: 'var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, .14))',
        overflow: 'hidden',
      },
      fill: { height: '100%', borderRadius: 999, transition: 'width .35s linear, background-color .5s linear' },
      bottom: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', minWidth: 0 },
      presets: { display: 'flex', alignItems: 'center', gap: 4 },
      chip: {
        height: 22,
        padding: '0 7px',
        borderRadius: 6,
        border: '1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, .22))',
        background: 'transparent',
        color: 'var(--dsw-alias-label-secondary, #94a3b8)',
        fontFamily: MONO,
        fontSize: 9,
        fontWeight: 600,
        cursor: 'pointer',
        lineHeight: 1,
      },
      chipActive: {
        borderColor: 'rgba(94, 234, 212, .55)',
        color: '#5eead4',
        background: 'rgba(94, 234, 212, .08)',
      },
      custom: { display: 'flex', alignItems: 'center', gap: 3 },
      input: {
        width: 44,
        height: 22,
        padding: '0 5px',
        borderRadius: 6,
        border: '1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, .22))',
        background: 'var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, .08))',
        color: 'var(--dsw-alias-label-primary, #e5e7eb)',
        fontFamily: MONO,
        fontSize: 10,
        fontVariantNumeric: 'tabular-nums',
        textAlign: 'center',
        outline: 'none',
        boxSizing: 'border-box',
      },
      tinyButton: {
        height: 22,
        padding: '0 6px',
        borderRadius: 6,
        border: '1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, .22))',
        background: 'transparent',
        color: 'var(--dsw-alias-label-secondary, #94a3b8)',
        fontFamily: MONO,
        fontSize: 9,
        fontWeight: 600,
        cursor: 'pointer',
        lineHeight: 1,
      },
      switchButton: {
        height: 22,
        padding: '0 6px',
        marginLeft: 'auto',
        borderRadius: 6,
        border: '1px solid transparent',
        background: 'transparent',
        color: 'var(--dsw-alias-label-secondary, #94a3b8)',
        fontFamily: MONO,
        fontSize: 9,
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
      },
      switchTrack: {
        width: 24,
        height: 13,
        borderRadius: 999,
        background: 'var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, .25))',
        position: 'relative',
        transition: 'background-color .2s ease',
        flex: 'none',
      },
      switchKnob: {
        width: 9,
        height: 9,
        borderRadius: 999,
        background: '#f8fafc',
        position: 'absolute',
        top: 2,
        left: 2,
        transition: 'left .2s ease',
      },
      warning: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 10,
        lineHeight: 1.3,
        color: 'var(--dsw-alias-state-warn-primary, #eab308)',
      },
      halt: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        flexWrap: 'wrap',
        padding: '5px 7px',
        borderRadius: 7,
        background: 'color-mix(in srgb, var(--dsw-alias-state-error-primary, #ef4444) 12%, transparent)',
        border: '1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #ef4444) 30%, transparent)',
        fontSize: 10,
        lineHeight: 1.3,
        color: 'var(--dsw-alias-state-error-primary, #ef4444)',
      },
      haltButton: {
        height: 21,
        padding: '0 7px',
        borderRadius: 5,
        border: '1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #ef4444) 42%, transparent)',
        background: 'transparent',
        color: 'inherit',
        fontFamily: MONO,
        fontSize: 9,
        fontWeight: 700,
        cursor: 'pointer',
      },
      error: { fontSize: 10, color: 'var(--dsw-alias-state-error-primary, #ef4444)', lineHeight: 1.3 },
    }

    function clockText(ms) {
      const total = Math.max(0, Math.floor(Number(ms) / 1000))
      const hours = Math.floor(total / 3600)
      const minutes = Math.floor((total % 3600) / 60)
      const seconds = total % 60
      const mm = String(minutes).padStart(2, '0')
      const ss = String(seconds).padStart(2, '0')
      return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`
    }

    function mix(a, b, t) {
      const p = Math.max(0, Math.min(1, t))
      return `rgb(${Math.round(a[0] + (b[0] - a[0]) * p)}, ${Math.round(a[1] + (b[1] - a[1]) * p)}, ${Math.round(a[2] + (b[2] - a[2]) * p)})`
    }

    function remainingColor(ratio) {
      const green = [34, 197, 94]
      const yellow = [234, 179, 8]
      const red = [239, 68, 68]
      if (ratio >= 0.5) return mix(yellow, green, (ratio - 0.5) * 2)
      return mix(red, yellow, ratio * 2)
    }

    function stateLabel(state) {
      if (state.halted) return state.stopped ? 'STOPPED' : 'LOCKED'
      if (state.stopped) return 'STOPPED'
      if (state.armed && state.remainingMs <= 0) return 'TIME UP'
      if (state.warning) return 'WRAP UP'
      if (state.running) return 'RUNNING'
      if (state.elapsedMs > 0) return 'PAUSED'
      return 'IDLE'
    }

    const FLOAT_KEY = 'chronos-guard:float-v3'
    const HIDDEN_KEY = 'chronos-guard:hidden'

    function clampFloat(x, y, width, height) {
      const maxX = Math.max(4, window.innerWidth - width - 4)
      const maxY = Math.max(4, window.innerHeight - height - 4)
      return {
        x: Math.max(4, Math.min(x, maxX)),
        y: Math.max(4, Math.min(y, maxY)),
        width,
        height,
      }
    }

    function readFloat() {
      try {
        const parsed = JSON.parse(window.localStorage.getItem(FLOAT_KEY) || 'null')
        if (!parsed || !Number.isFinite(parsed.x) || !Number.isFinite(parsed.y)) return null
        const width = Math.min(Math.max(260, Number(parsed.width) || 364), Math.max(260, window.innerWidth - 8))
        const height = Math.max(40, Number(parsed.height) || 56)
        return clampFloat(parsed.x, parsed.y, width, height)
      } catch {
        return null
      }
    }

    function readHidden() {
      try {
        return window.localStorage.getItem(HIDDEN_KEY) === '1'
      } catch {
        return false
      }
    }

    function ChronosGuardWidget(props) {
      const sessionId = typeof props?.sessionId === 'string'
        ? props.sessionId
        : (typeof props?.session?.id === 'string' ? props.session.id : '')
      const bridge = sessionId ? `${BRIDGE}?session=${encodeURIComponent(sessionId)}` : BRIDGE
      const [state, setState] = React.useState(null)
      const [custom, setCustom] = React.useState('')
      const [error, setError] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [float, setFloat] = React.useState(readFloat)
      const [hidden, setHidden] = React.useState(readHidden)
      const [popoverOpen, setPopoverOpen] = React.useState(false)
      const [dragging, setDragging] = React.useState(false)
      const busyRef = React.useRef(false)
      const rootRef = React.useRef(null)
      const floatRef = React.useRef(float)
      const dragRef = React.useRef(null)

      React.useEffect(() => {
        floatRef.current = float
      }, [float])

      const isFloating = float !== null
      const hasState = state !== null

      React.useEffect(() => {
        const element = rootRef.current
        if (!element) return
        if (isFloating) {
          let opened = false
          try {
            element.setAttribute('popover', 'manual')
            if (!element.matches(':popover-open')) element.showPopover()
            opened = element.matches(':popover-open')
          } catch {
            opened = false
          }
          if (!opened) {
            element.removeAttribute('popover')
            setPopoverOpen(false)
            floatRef.current = null
            dragRef.current = null
            setDragging(false)
            setFloat(null)
            return
          }
          setPopoverOpen(opened)
        } else {
          try {
            if (element.matches(':popover-open')) element.hidePopover()
          } catch {
            // Older engines may not expose the popover API.
          }
          element.removeAttribute('popover')
          setPopoverOpen(false)
        }
      }, [isFloating, hasState])

      React.useEffect(() => {
        return () => {
          const element = rootRef.current
          if (!element) return
          try {
            if (element.matches(':popover-open')) element.hidePopover()
          } catch {
            // Ignore teardown races.
          }
        }
      }, [])

      React.useEffect(() => {
        if (!dragging) return
        const body = document.body
        const previousSelect = body.style.userSelect
        body.style.userSelect = 'none'

        function onMove(event) {
          const drag = dragRef.current
          if (!drag) return
          event.preventDefault()
          const next = clampFloat(
            event.clientX - drag.dx,
            event.clientY - drag.dy,
            drag.width,
            drag.height,
          )
          floatRef.current = next
          setFloat(next)
        }

        function finish() {
          setDragging(false)
          if (!dragRef.current) return
          dragRef.current = null
          const current = floatRef.current
          if (!current) return
          try {
            window.localStorage.setItem(FLOAT_KEY, JSON.stringify(current))
          } catch {
            // Storage can be unavailable in hardened profiles.
          }
        }

        window.addEventListener('pointermove', onMove, { passive: false })
        window.addEventListener('pointerup', finish)
        window.addEventListener('pointercancel', finish)
        return () => {
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', finish)
          window.removeEventListener('pointercancel', finish)
          body.style.userSelect = previousSelect
        }
      }, [dragging])

      React.useEffect(() => {
        if (!isFloating) return
        function onResize() {
          setFloat((current) => {
            if (!current) return current
            const width = Math.min(current.width, Math.max(260, window.innerWidth - 8))
            return clampFloat(current.x, current.y, width, current.height)
          })
        }
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
      }, [isFloating])

      function beginDrag(event) {
        if (event.button !== 0 || event.isPrimary === false) return
        const element = rootRef.current
        if (!element || typeof element.showPopover !== 'function') return
        const rect = element.getBoundingClientRect()
        dragRef.current = {
          dx: event.clientX - rect.left,
          dy: event.clientY - rect.top,
          width: rect.width,
          height: rect.height,
        }
        const next = { x: rect.left, y: rect.top, width: rect.width, height: rect.height }
        floatRef.current = next
        setFloat(next)
        setDragging(true)
      }

      function resetPosition(event) {
        event.preventDefault()
        event.stopPropagation()
        const element = rootRef.current
        try {
          if (element && element.matches(':popover-open')) element.hidePopover()
        } catch {
          // Ignore close races.
        }
        if (element) element.removeAttribute('popover')
        try {
          window.localStorage.removeItem(FLOAT_KEY)
        } catch {
          // Ignore storage failures; the widget still snaps back for this render.
        }
        floatRef.current = null
        setFloat(null)
        setPopoverOpen(false)
      }

      function hideWidget() {
        const element = rootRef.current
        try {
          if (element && element.matches(':popover-open')) element.hidePopover()
        } catch {
          // Ignore close races.
        }
        if (element) element.removeAttribute('popover')
        dragRef.current = null
        floatRef.current = null
        setDragging(false)
        setFloat(null)
        setPopoverOpen(false)
        setHidden(true)
        try {
          window.localStorage.setItem(HIDDEN_KEY, '1')
        } catch {
          // Hiding still works for this mount when storage is unavailable.
        }
      }

      function showWidget() {
        setHidden(false)
        try {
          window.localStorage.removeItem(HIDDEN_KEY)
        } catch {
          // Ignore storage failures.
        }
      }

      React.useEffect(() => {
        let alive = true
        let timer = null

        async function load() {
          if (busyRef.current) return
          try {
            const res = await fetch(bridge, { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
            const data = await res.json()
            if (!alive) return
            if (data && data.ok && data.state) {
              setState(data.state)
              setError('')
            }
          } catch {
            if (alive) setError('clock offline')
          }
        }

        function onVisibility() {
          if (!document.hidden) load()
        }

        load()
        timer = setInterval(() => {
          if (!document.hidden) load()
        }, 1000)
        document.addEventListener('visibilitychange', onVisibility)
        return () => {
          alive = false
          clearInterval(timer)
          document.removeEventListener('visibilitychange', onVisibility)
        }
      }, [])

      async function send(action, extra) {
        if (busyRef.current) return
        busyRef.current = true
        setBusy(true)
        setError('')
        try {
          const res = await fetch(bridge, {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(Object.assign({ action }, extra || {})),
          })
          const data = await res.json()
          if (!data || !data.ok) throw new Error(data && data.error ? data.error : 'request failed')
          setState(data.state)
        } catch (reason) {
          setError(reason && reason.message ? reason.message : 'clock offline')
        } finally {
          busyRef.current = false
          setBusy(false)
        }
      }

      function applyCustom() {
        const minutes = Number(custom)
        if (!Number.isFinite(minutes) || minutes < 0.5) {
          setError('minimal 0,5 menit')
          return
        }
        send('set', { minutes })
        setCustom('')
      }

      if (hidden) {
        return h('button', {
          type: 'button',
          style: S.mini,
          onClick: showWidget,
          title: 'Tampilkan ChronosGuard',
          'aria-label': 'Tampilkan ChronosGuard',
        }, h('span', { 'aria-hidden': 'true', style: { fontSize: 13, lineHeight: 1 } }, '◷'))
      }

      if (!state) {
        return h('div', { style: S.root, role: 'status', 'aria-live': 'polite' },
          h('div', { style: S.header },
            h('div', { style: S.brand },
              h('span', { style: Object.assign({}, S.dot, { background: 'var(--dsw-alias-label-secondary, #94a3b8)' }) }),
              h('span', { style: S.name }, 'ChronosGuard')),
            h('span', { style: Object.assign({}, S.numberSmall, { marginLeft: 'auto', color: 'var(--dsw-alias-label-secondary, #94a3b8)' }) }, 'menghubungkan…')))
      }

      const ratio = state.limitMs > 0 ? Math.max(0, Math.min(1, state.remainingMs / state.limitMs)) : 0
      const color = state.halted ? 'var(--dsw-alias-state-error-primary, #ef4444)' : remainingColor(ratio)
      const dotColor = state.halted
        ? 'var(--dsw-alias-state-error-primary, #ef4444)'
        : state.warning
          ? 'var(--dsw-alias-state-warn-primary, #eab308)'
          : state.running
            ? 'var(--dsw-alias-state-success-primary, #22c55e)'
            : 'var(--dsw-alias-label-secondary, #94a3b8)'
      const isPreset = (minutes) => Math.abs(state.limitMs - minutes * 60000) < 1000

      const cardStyle = float || dragging
        ? Object.assign({}, S.root, {
            position: 'fixed',
            left: float ? float.x : 0,
            top: float ? float.y : 0,
            right: 'auto',
            bottom: 'auto',
            width: float ? float.width : 360,
            maxWidth: 'none',
            margin: 0,
            alignSelf: 'auto',
            zIndex: 60,
            visibility: popoverOpen ? 'visible' : 'hidden',
            cursor: dragging ? 'grabbing' : 'default',
            boxShadow: '0 14px 36px rgba(0, 0, 0, .42)',
          })
        : S.root

      return h('div', { ref: rootRef, style: cardStyle, 'data-chronos-guard': 'widget' },
        h('div', { style: S.header },
          h('div', {
            style: Object.assign({}, S.brand, {
              cursor: dragging ? 'grabbing' : 'grab',
              touchAction: 'none',
              userSelect: 'none',
            }),
            onPointerDown: beginDrag,
            onDoubleClick: resetPosition,
            title: float ? 'Drag untuk pindah · double-click untuk reset posisi' : 'Drag untuk memindahkan widget',
          },
            h('span', { style: S.grip, 'aria-hidden': 'true' }, '⠿'),
            h('span', { style: Object.assign({}, S.dot, { background: dotColor }) }),
            h('span', { style: S.name }, 'ChronosGuard'),
            h('span', {
              style: Object.assign({}, S.metricLabel, { color: dotColor, fontSize: 8, marginLeft: 2 }),
            }, stateLabel(state))),
          h('div', { style: S.metrics },
            h('div', { style: S.metric },
              h('span', { style: S.metricLabel }, 'Elapsed'),
              h('span', { style: S.numberSmall }, clockText(state.elapsedMs))),
            h('div', { style: S.metric },
              h('span', { style: S.metricLabel }, 'Remaining'),
              h('span', { style: Object.assign({}, S.numberBig, { color }) }, clockText(state.remainingMs)))),
          h('button', {
            type: 'button',
            style: S.iconButton,
            disabled: busy,
            'aria-label': 'Sembunyikan ChronosGuard',
            title: 'Sembunyikan',
            onClick: hideWidget,
          }, '–'),
          h('button', {
            type: 'button',
            style: Object.assign({}, S.iconButton, state.halted ? { opacity: 0.4, cursor: 'not-allowed' } : null),
            disabled: state.halted || busy,
            'aria-label': state.running ? 'Pause timer' : 'Play timer',
            title: state.running ? 'Pause' : 'Play',
            onClick: () => send(state.running ? 'pause' : 'start'),
          }, state.running ? 'II' : '▶'),
          h('button', {
            type: 'button',
            style: S.iconButton,
            disabled: busy,
            'aria-label': 'Reset timer',
            title: 'Reset',
            onClick: () => send('reset'),
          }, '↺')),
        h('div', { style: S.track, role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(ratio * 100) },
          h('div', { style: Object.assign({}, S.fill, { width: `${ratio * 100}%`, background: color }) })),
        h('div', { style: S.bottom },
          h('div', { style: S.presets }, [5, 15, 30, 60].map((minutes) =>
            h('button', {
              key: minutes,
              type: 'button',
              style: Object.assign({}, S.chip, isPreset(minutes) ? S.chipActive : null),
              disabled: busy,
              onClick: () => send('set', { minutes }),
              title: `Set ${minutes} menit dan mulai`,
            }, `${minutes}m`))),
          h('div', { style: S.custom },
            h('input', {
              style: S.input,
              type: 'text',
              inputMode: 'numeric',
              placeholder: 'min',
              value: custom,
              disabled: busy,
              'aria-label': 'Durasi kustom dalam menit',
              onChange: (event) => setCustom(event.target.value),
              onKeyDown: (event) => {
                if (event.key === 'Enter') applyCustom()
              },
            }),
            h('button', { type: 'button', style: S.tinyButton, disabled: busy, onClick: applyCustom }, 'set')),
          h('button', {
            type: 'button',
            style: S.switchButton,
            role: 'switch',
            'aria-checked': state.autoHalt,
            disabled: busy,
            title: 'Kirim perintah STOP dan minta ringkasan saat waktu habis',
            onClick: () => send('autoHalt', { autoHalt: !state.autoHalt }),
          },
          h('span', null, 'Auto-Stop'),
          h('span', { style: Object.assign({}, S.switchTrack, { background: state.autoHalt ? 'rgba(34,197,94,.65)' : S.switchTrack.background }) },
            h('span', { style: Object.assign({}, S.switchKnob, { left: state.autoHalt ? 13 : 2 }) })))),
        state.warning && !state.halted
          ? h('div', { style: S.warning, role: 'status' }, '⚠ Sisa 15% — rangkum progres, simpan file, selesaikan langkah terakhir.')
          : null,
        state.armed && state.remainingMs <= 0 && !state.halted
          ? h('div', { style: S.warning, role: 'status' },
            h('span', null, '⏰ Waktu habis — AI diminta STOP dan membuat ringkasan.'),
            h('button', {
              type: 'button', style: S.haltButton, disabled: busy,
              onClick: () => send('extend', { minutes: 5, reason: 'user extended after time up' }),
            }, 'Extend +5m'))
          : null,
        state.halted
          ? h('div', { style: S.halt },
            h('span', { style: { fontWeight: 700, letterSpacing: '.04em' } }, state.stopped ? 'SESI DIHENTIKAN' : 'HARD STOP'),
            h('span', null, state.stopped ? 'Timer dihentikan.' : 'Waktu habis — tool dikunci.'),
            h('button', {
              type: 'button', style: S.haltButton, disabled: busy,
              onClick: () => send('extend', { minutes: 5, reason: 'user extended from widget' }),
            }, 'Extend +5m'),
            state.stopped ? null : h('button', {
              type: 'button', style: S.haltButton, disabled: busy, onClick: () => send('stop'),
            }, 'Stop Sesi'))
          : null,
        error ? h('div', { style: S.error, role: 'alert' }, error) : null)
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'chronos-guard', order: 20, label: () => 'ChronosGuard' },
            ChronosGuardWidget,
          ),
        )
      },
    }
  },
})
