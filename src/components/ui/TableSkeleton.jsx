import { Skeleton } from 'antd'

export default function TableSkeleton({ rows = 6, columns = 5 }) {
  return (
    <div>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: 12,
            padding: '12px 16px',
            borderBottom: '1px solid var(--color-outline-variant)',
            alignItems: 'center',
          }}
        >
          {Array.from({ length: columns }).map((_, j) => (
            <Skeleton.Input
              key={j}
              active
              size="small"
              style={{
                width: j === 0 ? '60%' : j === columns - 1 ? '40%' : '80%',
                height: 16,
                borderRadius: 4,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
