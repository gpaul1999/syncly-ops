import { PackageSearch } from 'lucide-react'

export default function EmptyState({
  icon: Icon = PackageSearch,
  title = 'Không có dữ liệu',
  description = '',
  action,
  compact = false,
}) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: compact ? '24px 16px' : '48px 24px', gap: 12, textAlign: 'center',
    }}>
      <div style={{
        width: compact ? 44 : 56, height: compact ? 44 : 56, borderRadius: '50%',
        background: 'var(--color-surface-container)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4,
      }}>
        <Icon size={compact ? 20 : 26} color="var(--color-outline)" strokeWidth={1.5} />
      </div>
      <div style={{ fontSize: compact ? 13 : 15, fontWeight: 600, color: 'var(--color-on-surface)' }}>
        {title}
      </div>
      {description && (
        <div style={{ fontSize: 13, color: 'var(--color-outline)', maxWidth: 280, lineHeight: 1.6, marginTop: -4 }}>
          {description}
        </div>
      )}
      {action && (
        <button
          onClick={action.onClick}
          style={{
            marginTop: 8, padding: '8px 20px', background: 'var(--color-primary)',
            color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500,
            cursor: 'pointer', transition: 'opacity 150ms',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
