import { createVNode, render } from 'vue'
import QcAlert from './QcAlert.vue'

export type QcMessageType = 'info' | 'success' | 'warning' | 'error'

export interface QcMessageOptions {
  message: string
  type?: QcMessageType
  duration?: number
}

let containerEl: HTMLElement | null = null

function ensureContainer(): HTMLElement {
  if (!containerEl || !document.body.contains(containerEl)) {
    containerEl = document.createElement('div')
    containerEl.className = 'qc-message-container'
    document.body.appendChild(containerEl)
  }
  return containerEl
}

function showMessage(input: string | QcMessageOptions) {
  const opts: QcMessageOptions = typeof input === 'string' ? { message: input } : input
  const type = opts.type || 'info'
  const duration = opts.duration ?? 2800

  const host = ensureContainer()
  const itemWrap = document.createElement('div')
  itemWrap.className = 'qc-message-item'
  itemWrap.style.width = '100%'
  host.appendChild(itemWrap)

  let closed = false
  const destroy = () => {
    if (closed) return
    closed = true
    render(null, itemWrap)
    itemWrap.remove()
  }

  const vnode = createVNode(QcAlert, {
    title: opts.message,
    type,
    closable: true,
    onClose: destroy
  })
  render(vnode, itemWrap)

  if (duration > 0) {
    window.setTimeout(destroy, duration)
  }

  return { close: destroy }
}

export const QcMessage = Object.assign(showMessage, {
  success: (message: string, duration?: number) => showMessage({ message, type: 'success', duration }),
  warning: (message: string, duration?: number) => showMessage({ message, type: 'warning', duration }),
  error: (message: string, duration?: number) => showMessage({ message, type: 'error', duration }),
  info: (message: string, duration?: number) => showMessage({ message, type: 'info', duration })
})
