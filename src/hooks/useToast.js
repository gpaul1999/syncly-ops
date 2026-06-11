import { notification } from 'antd'
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react'
import { createElement } from 'react'

notification.config({ placement: 'bottomRight', duration: 3.5 })

function icon(type) {
  const map = {
    success: { Component: CheckCircle, color: '#16a34a' },
    error:   { Component: XCircle,     color: '#dc2626' },
    warning: { Component: AlertTriangle, color: '#d97706' },
    info:    { Component: Info,         color: '#0037ab' },
  }
  const { Component, color } = map[type]
  return createElement(Component, { size: 18, color, strokeWidth: 2 })
}

function show(type, title, description) {
  notification[type]({
    message: title,
    description,
    icon: icon(type),
    style: {
      borderRadius: 10,
      border: '1px solid var(--color-outline-variant)',
      background: 'var(--color-surface)',
      color: 'var(--color-on-surface)',
      boxShadow: '0 8px 24px rgba(0,0,0,.12)',
    },
    closeIcon: null,
  })
}

const toast = {
  success: (title, description) => show('success', title, description),
  error:   (title, description) => show('error',   title, description),
  warning: (title, description) => show('warning', title, description),
  info:    (title, description) => show('info',    title, description),
}

export default toast
