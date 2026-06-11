import { useState } from 'react'
import { Table } from 'antd'
import { useApp } from '../../store'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  ShoppingBag, TrendingUp, TrendingDown, AlertCircle,
  RotateCcw, ChevronRight, AlertTriangle, X,
} from 'lucide-react'
import { revenueData, recentOrders, platformBreakdown, inventoryItems } from '../../data/mockData'
import StatusBadge from '../../components/ui/StatusBadge'
import PlatformBadge from '../../components/ui/PlatformBadge'

const metrics = [
  {
    label: 'Đơn hôm nay',
    value: '142',
    delta: '+18%',
    deltaUp: true,
    sub: 'so hôm qua',
    icon: ShoppingBag,
    iconBg: 'rgba(0,55,171,0.08)',
    iconColor: '#0037ab',
    progress: 65,
  },
  {
    label: 'Doanh thu hôm nay',
    value: '8.450.000đ',
    delta: '+24%',
    deltaUp: true,
    sub: 'Đạt 92% mục tiêu ngày',
    icon: TrendingUp,
    iconBg: 'rgba(22,163,74,0.08)',
    iconColor: '#16a34a',
    progress: null,
  },
  {
    label: 'Đơn cần xử lý',
    value: '23',
    delta: 'Ưu tiên cao',
    deltaUp: null,
    sub: null,
    icon: AlertCircle,
    iconBg: 'rgba(217,119,6,0.08)',
    iconColor: '#d97706',
    progress: null,
  },
  {
    label: 'Tỷ lệ hoàn',
    value: '2.1%',
    delta: '-0.3%',
    deltaUp: false,
    sub: 'Tốt hơn 15% so với tháng trước',
    icon: RotateCcw,
    iconBg: 'rgba(220,38,38,0.08)',
    iconColor: '#dc2626',
    progress: null,
  },
]

const tableColumns = [
  {
    title: 'Mã đơn',
    dataIndex: 'id',
    key: 'id',
    render: (val) => (
      <span className="font-mono" style={{ color: 'var(--color-primary)', fontSize: 12, fontWeight: 500 }}>
        {val}
      </span>
    ),
  },
  {
    title: 'Sàn',
    dataIndex: 'platform',
    key: 'platform',
    render: (val) => <PlatformBadge platform={val} />,
  },
  {
    title: 'Khách hàng',
    dataIndex: 'customer',
    key: 'customer',
    render: (val) => (
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>{val.name}</div>
        <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>{val.phone}</div>
      </div>
    ),
  },
  {
    title: 'Giá trị',
    dataIndex: 'total',
    key: 'total',
    align: 'right',
    render: (val) => (
      <span style={{ fontWeight: 600, fontSize: 13 }}>
        {val.toLocaleString('vi-VN')}đ
      </span>
    ),
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (val) => <StatusBadge status={val} />,
  },
  {
    title: 'Thời gian',
    dataIndex: 'date',
    key: 'date',
    render: (val) => (
      <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>
        {new Date(val).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}{' '}
        {new Date(val).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}
      </span>
    ),
  },
]

const LOW_STOCK_THRESHOLD = 10

function StockAlertBanner({ outCount, lowCount, onDismiss }) {
  const isDanger = outCount > 0

  const parts = []
  if (outCount > 0) parts.push(`${outCount} hết hàng`)
  if (lowCount > 0) parts.push(`${lowCount} sắp hết`)
  const text = parts.join(' · ')

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '11px 16px', borderRadius: 6, marginBottom: 16,
      background: isDanger ? '#FEE2E2' : '#FEF3C7',
      borderLeft: `3px solid ${isDanger ? '#dc2626' : '#d97706'}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', flex: 1 }}>
        {isDanger
          ? <AlertCircle size={16} color="#dc2626" strokeWidth={2} />
          : <AlertTriangle size={16} color="#d97706" strokeWidth={2} />
        }
        <span style={{
          fontSize: 13, fontWeight: 500,
          color: isDanger ? '#991B1B' : '#92400E',
        }}>
          {text}
          <span style={{ fontWeight: 400 }}> — sản phẩm cần xử lý</span>
        </span>
        <button
          style={{
            display: 'flex', alignItems: 'center', gap: 3,
            border: 'none', background: 'none', cursor: 'pointer', padding: '2px 4px',
            fontSize: 12, fontWeight: 600,
            color: isDanger ? '#991B1B' : '#92400E',
            textDecoration: 'underline', textUnderlineOffset: 2,
          }}
        >
          Xem tồn kho <ChevronRight size={12} />
        </button>
      </div>
      <button
        onClick={onDismiss}
        title="Ẩn thông báo"
        style={{
          border: 'none', background: 'none', cursor: 'pointer', padding: 4,
          display: 'flex', flexShrink: 0, borderRadius: 4,
          color: isDanger ? '#991B1B' : '#92400E', opacity: 0.6,
          transition: 'opacity 150ms',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '1' }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.6' }}
      >
        <X size={14} />
      </button>
    </div>
  )
}

function MetricCard({ metric }) {
  const Icon = metric.icon
  return (
    <div
      style={{
        background: 'var(--color-surface-container-lowest)',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 8,
        padding: '20px 20px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
        cursor: 'default',
        transition: 'box-shadow 150ms',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.06)')}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {metric.label}
        </span>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: metric.iconBg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={18} color={metric.iconColor} strokeWidth={1.8} />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span
          className="font-heading"
          style={{ fontSize: 26, fontWeight: 700, color: 'var(--color-on-surface)', lineHeight: 1.2 }}
        >
          {metric.value}
        </span>
        {metric.delta && metric.deltaUp !== null && (
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              color: metric.deltaUp === true ? '#16a34a' : metric.deltaUp === false ? '#dc2626' : 'var(--color-outline)',
            }}
          >
            {metric.deltaUp === true ? <TrendingUp size={13} /> : metric.deltaUp === false ? <TrendingDown size={13} /> : null}
            {metric.delta}
          </span>
        )}
        {metric.deltaUp === null && metric.delta && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--color-on-surface-variant)',
              background: 'var(--color-surface-container-high)',
              borderRadius: 4,
              padding: '1px 6px',
            }}
          >
            {metric.delta}
          </span>
        )}
      </div>

      {metric.progress !== null && (
        <div
          style={{
            marginTop: 12,
            height: 4,
            background: 'var(--color-surface-container-high)',
            borderRadius: 9999,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${metric.progress}%`,
              background: 'var(--color-primary)',
              borderRadius: 9999,
            }}
          />
        </div>
      )}
      {metric.sub && !metric.progress && (
        <div style={{ marginTop: 8, fontSize: 11, color: 'var(--color-outline)' }}>{metric.sub}</div>
      )}
    </div>
  )
}

function ChartTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: 'var(--color-surface-container-lowest)',
          border: '1px solid var(--color-outline-variant)',
          borderRadius: 6,
          padding: '8px 12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          fontSize: 12,
          color: 'var(--color-on-surface)',
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        {payload.map((p) => (
          <div key={p.dataKey} style={{ color: p.color, display: 'flex', gap: 8, alignItems: 'center' }}>
            <span>{p.name}:</span>
            <span style={{ fontWeight: 600 }}>{p.value}M đ</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const { isMobile } = useApp()
  const [alertDismissed, setAlertDismissed] = useState(false)

  const outOfStock = inventoryItems.filter((i) => i.totalStock === 0)
  const lowStock = inventoryItems.filter((i) => i.totalStock > 0 && i.totalStock <= LOW_STOCK_THRESHOLD)
  const showAlert = !alertDismissed && (outOfStock.length > 0 || lowStock.length > 0)

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Row 1: Metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 10 : 16, marginBottom: isMobile ? 14 : 24 }}>
        {metrics.map((m) => (
          <MetricCard key={m.label} metric={m} />
        ))}
      </div>

      {/* Stock alert banner */}
      {showAlert && (
        <StockAlertBanner
          outCount={outOfStock.length}
          lowCount={lowStock.length}
          onDismiss={() => setAlertDismissed(true)}
        />
      )}

      {/* Row 2: Chart + Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: isMobile ? 12 : 16, marginBottom: isMobile ? 14 : 24 }}>
        {/* Revenue Chart */}
        <div
          style={{
            background: 'var(--color-surface-container-lowest)',
            border: '1px solid var(--color-outline-variant)',
            borderRadius: 8,
            padding: 24,
            boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h3 className="font-heading" style={{ fontSize: 15, fontWeight: 600, margin: 0, color: 'var(--color-on-surface)' }}>
                Doanh thu 7 ngày gần nhất
              </h3>
              <p style={{ fontSize: 12, color: 'var(--color-outline)', margin: '2px 0 0' }}>
                Đơn vị: triệu VNĐ
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[{ label: 'Shopee', color: '#EE4D2D' }, { label: 'TikTok', color: '#000' }].map((l) => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: l.color, display: 'inline-block' }} />
                  {l.label}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={isMobile ? 180 : 240}>
            <BarChart data={revenueData} barGap={4} barCategoryGap="35%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-outline-variant)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--color-outline)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-outline)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="shopee" name="Shopee" fill="#EE4D2D" radius={[3, 3, 0, 0]} />
              <Bar dataKey="tiktok" name="TikTok" fill="#191b24" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Platform breakdown */}
        <div
          style={{
            background: 'var(--color-surface-container-lowest)',
            border: '1px solid var(--color-outline-variant)',
            borderRadius: 8,
            padding: 24,
            boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <h3 className="font-heading" style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px', color: 'var(--color-on-surface)' }}>
            Theo sàn
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
            {platformBreakdown.map((p) => (
              <div key={p.platform}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13, fontWeight: 500 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
                    {p.platform}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontWeight: 600 }}>{p.percent}%</span>
                    <span style={{ color: 'var(--color-outline)', fontSize: 12 }}>{p.revenue}</span>
                  </div>
                </div>
                <div style={{ height: 6, background: 'var(--color-surface-container-high)', borderRadius: 9999, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${p.percent}%`, background: p.color, borderRadius: 9999 }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: '1px solid var(--color-outline-variant)' }}>
            <button
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 6,
                background: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 500,
                color: 'var(--color-on-surface-variant)',
                transition: 'background 150ms',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-surface-container-low)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
            >
              Chi tiết báo cáo
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Recent Orders */}
      <div
        style={{
          background: 'var(--color-surface-container-lowest)',
          border: '1px solid var(--color-outline-variant)',
          borderRadius: 8,
          overflow: 'hidden',
          boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 20px',
            borderBottom: '1px solid var(--color-outline-variant)',
            background: 'var(--color-surface)',
          }}
        >
          <h3 className="font-heading" style={{ fontSize: 15, fontWeight: 600, margin: 0, color: 'var(--color-on-surface)' }}>
            Đơn hàng gần nhất
          </h3>
          <button
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: 'var(--color-primary)',
              fontSize: 13,
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            Xem tất cả <ChevronRight size={14} />
          </button>
        </div>
        <Table
          dataSource={recentOrders}
          columns={tableColumns}
          rowKey="id"
          pagination={false}
          size="small"
          style={{ fontSize: 13 }}
        />
      </div>
    </div>
  )
}
