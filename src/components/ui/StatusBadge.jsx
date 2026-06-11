import { statusConfig } from '../../data/mockData'

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || { label: status, bg: '#f3f2ff', color: '#434655' }
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 8px',
        borderRadius: 9999,
        fontSize: 11,
        fontWeight: 700,
        background: config.bg,
        color: config.color,
        whiteSpace: 'nowrap',
      }}
    >
      {config.label}
    </span>
  )
}
