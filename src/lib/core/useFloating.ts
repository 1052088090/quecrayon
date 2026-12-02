import { nextTick, onBeforeUnmount, ref, watch, type Ref } from 'vue'

export interface FloatingOptions {
  placement?: 'bottom-start' | 'top-center' | 'bottom-center'
  offset?: number
  matchMinWidth?: boolean
}

export function useFloating(
  triggerRef: Ref<HTMLElement | null>,
  floatingRef: Ref<HTMLElement | null>,
  open: Ref<boolean>,
  options: FloatingOptions = {}
) {
  const style = ref<Record<string, string>>({
    position: 'fixed',
    top: '-9999px',
    left: '-9999px',
    zIndex: '2500'
  })

  const placement = options.placement ?? 'bottom-start'
  const offset = options.offset ?? 8

  function update() {
    const trigger = triggerRef.value
    if (!trigger) return
    const tr = trigger.getBoundingClientRect()
    const pop = floatingRef.value
    const popW = pop ? pop.offsetWidth : 0
    const popH = pop ? pop.offsetHeight : 0
    const vw = window.innerWidth
    const vh = window.innerHeight
    const pad = 10

    let top = tr.bottom + offset
    let left = tr.left

    if (placement === 'top-center') {
      top = tr.top - offset - popH
      if (top < pad) top = tr.bottom + offset
      left = tr.left + tr.width / 2 - popW / 2
    } else if (placement === 'bottom-center') {
      top = tr.bottom + offset
      if (popH > 0 && top + popH > vh - pad && tr.top - offset - popH > pad) {
        top = tr.top - offset - popH
      }
      left = tr.left + tr.width / 2 - popW / 2
    } else {
      // bottom-start with automatic upward flip when near viewport bottom
      if (popH > 0 && top + popH > vh - pad && tr.top - offset - popH > pad) {
        top = tr.top - offset - popH
      }
      left = tr.left
    }

    // Clamp horizontally inside viewport
    if (popW > 0) {
      if (left + popW > vw - pad) left = Math.max(pad, vw - pad - popW)
      if (left < pad) left = pad
    }

    const next: Record<string, string> = {
      position: 'fixed',
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      zIndex: '2500'
    }
    if (options.matchMinWidth) {
      next.minWidth = `${Math.round(tr.width)}px`
    }
    style.value = next
  }

  function bindListeners() {
    window.addEventListener('scroll', update, true)
    window.addEventListener('resize', update)
  }

  function unbindListeners() {
    window.removeEventListener('scroll', update, true)
    window.removeEventListener('resize', update)
  }

  watch(open, async (val) => {
    if (val) {
      await nextTick()
      update()
      requestAnimationFrame(update)
      bindListeners()
    } else {
      unbindListeners()
    }
  })

  onBeforeUnmount(unbindListeners)

  return {
    floatingStyle: style,
    updatePosition: update
  }
}
