import { useState, useMemo } from 'react'
import { Table, Skeleton } from 'antd'
import { useApp } from '../../store'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import {
  ShoppingBag, TrendingUp, TrendingDown, AlertCircle,
  RotateCcw, ChevronRight, AlertTriangle, X,
} from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import PlatformBadge from '../../components/ui/PlatformBadge'
import EmptyState from '../../components/ui/EmptyState'
import { useDashboard, useRevenue, useOrders, useShops } from '../../services/hooks'
import { normalizeOrder, buildShopsMap } from '../../services/adapters'
import { useCountUp } from '../../hooks/useCountUp'
import dayjs from 'dayjs'

function fmtVnd(n) {
  if (!n) return '0đ'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'Mđ'
  return n.toLocaleString('vi-VN') + 'đ'
}

const tableColumns = [
  {
    title: 'Mã đơn', dataIndex: 'id',
    render: (val) => <span className="font-mono" style={{ color: 'var(--color-primary)', fontSize: 12, fontWeight: 500 }}>{val}</span>,
  },
  {
    title: 'Sàn', dataIndex: 'platform',
    render: (val) => <PlatformBadge platform={val} />,
  },
  {
    title: 'Khách hàng', dataIndex: 'customer',
    render: (val) => (
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>{val?.name}</div>
        <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>{val?.phone}</div>
      </div>
    ),
  },
  {
    title: 'Giá trị', dataIndex: 'total', align: 'right',
    render: (val) => <span style={{ fontWeight: 600, fontSize: 13 }}>{(val || 0).toLocaleString('vi-VN')}đ</span>,
  },
  {
    title: 'Trạng thái', dataIndex: 'status',
    render: (val) => <StatusBadge status={val} />,
  },
  {
    title: 'Thời gian', dataIndex: 'date',
    render: (val) => (
      <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>
        {val ? new Date(val).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '—'}
      </span>
    ),
  },
]

function StockAlertBanner({ outCount, lowCount, onDismiss }) {
  const isDanger = outCount > 0
  const parts = []
  if (outCount > 0) parts.push(`${outCount} hết hàng`)
  if (lowCount > 0) parts.push(`${lowCount} sắp hết`)
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '11px 16px', borderRadius: 6, marginBottom: 16,
      background: isDanger ? '#FEE2E2' : '#FEF3C7',
      borderLeft: `3px solid ${isDanger ? '#dc2626' : '#d97706'}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
        {isDanger
          ? <AlertCircle size={16} color="#dc2626" strokeWidth={2} />
          : <AlertTriangle size={16} color="#d97706" strokeWidth={2} />}
        <span style={{ fontSize: 13, fontWeight: 500, color: isDanger ? '#991B1B' : '#92400E' }}>
          {parts.join(' · ')}<span style={{ fontWeight: 400 }}> — sản phẩm cần xử lý</span>
        </span>
      </div>
      <button onClick={onDismiss} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, display: 'flex', flexShrink: 0, color: isDanger ? '#991B1B' : '#92400E', opacity: 0.6 }}>
        <X size={14} />
      </button>
    </div>
  )
}

function MetricCardSkeleton() {
  return (
    <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 8, padding: 20, boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <Skeleton.Input active size="small" style={{ width: 90, height: 12 }} />
        <Skeleton.Avatar active size={36} shape="square" style={{ borderRadius: 8 }} />
      </div>
      <Skeleton.Input active size="large" style={{ width: 100, height: 28, display: 'block' }} />
      <Skeleton.Input active size="small" style={{ width: 70, height: 11, marginTop: 10 }} />
    </div>
  )
}

function MetricCard({ label, raw, format, delta, deltaUp, sub, icon: Icon, iconBg, iconColor, progress }) {
  const animated = useCountUp(raw ?? 0)
  const display  = format ? format(animated) : String(Math.round(animated))
  return (
    <div
      style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 8, padding: 20, boxShadow: '0 1px 2px rgba(0,0,0,0.06)', transition: 'box-shadow 150ms' }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.06)')}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={18} color={iconColor} strokeWidth={1.8} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span className="font-heading" style={{ fontSize: 26, fontWeight: 700, color: 'var(--color-on-surface)', lineHeight: 1.2 }}>
          {display}
        </span>
        {delta && (
          <span style={{ fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2, color: deltaUp === true ? '#16a34a' : deltaUp === false ? '#dc2626' : 'var(--color-on-surface-variant)', background: 'var(--color-surface-container-high)', borderRadius: 4, padding: '1px 6px' }}>
            {deltaUp === true && <TrendingUp size={12} />}
            {deltaUp === false && <TrendingDown size={12} />}
            {delta}
          </span>
        )}
      </div>
      {progress != null && (
        <div style={{ marginTop: 12, height: 4, background: 'var(--color-surface-container-high)', borderRadius: 9999, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'var(--color-primary)', borderRadius: 9999, transition: 'width 800ms ease' }} />
        </div>
      )}
      {sub && progress == null && (
        <div style={{ marginTop: 8, fontSize: 11, color: 'var(--color-outline)' }}>{sub}</div>
      )}
    </div>
  )
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 6, padding: '8px 12px', fontSize: 12, color: 'var(--color-on-surface)' }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color, display: 'flex', gap: 8 }}>
          <span>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>{p.value.toFixed(1)}M đ</span>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { isMobile } = useApp()
  const [alertDismissed, setAlertDismissed] = useState(false)

  const { data: dash, isLoading } = useDashboard()
  const { data: ordersRes }       = useOrders({ limit: 5 })
  const { data: rawShops = [] }   = useShops()

  const from7d = dayjs().subtract(7, 'day').toISOString()
  const toNow  = dayjs().toISOString()
  const { data: revenueData } = useRevenue({ from: from7d, to: toNow, groupBy: 'DAY' })

  const shopsMap    = useMemo(() => buildShopsMap(rawShops), [rawShops])
  const recentOrders = useMemo(
    () => (ordersRes?.data ?? []).slice(0, 5).map((o) => normalizeOrder(o, shopsMap)),
    [ordersRes, shopsMap],
  )

  const chartData = useMemo(() => {
    const series = revenueData?.series ?? []
    return series.map((s) => ({ day: dayjs(s.period).format('DD/MM'), revenue: Math.round((s.revenue / 1_000_000) * 10) / 10 }))
  }, [revenueData])

  const platformBreakdown = useMemo(() => {
    const byPlatform = dash?.ordersByPlatform ?? {}
    const total = Object.values(byPlatform).reduce((s, v) => s + v, 0) || 1
    const colors = { SHOPEE: '#EE4D2D', TIKTOK: '#000000' }
    return Object.entries(byPlatform).map(([name, count]) => ({
      platform: name === 'SHOPEE' ? 'Shopee' : name === 'TIKTOK' ? 'TikTok Shop' : name,
      percent:  Math.round((count / total) * 100),
      revenue:  `${count} đơn`,
      color:    colors[name] || '#6366f1',
    }))
  }, [dash])

  const metrics = useMemo(() => {
    if (!dash) return []
    const totalOrders = dash.ordersThisMonth || 1
    const returned    = dash.ordersByStatus?.RETURNED || 0
    const returnRateN = (returned / totalOrders) * 100
    const needAction  = (dash.ordersByStatus?.PENDING || 0) + (dash.ordersByStatus?.CONFIRMED || 0)
    return [
      { label: 'Đơn hôm nay',       raw: dash.ordersToday ?? 0,  format: (n) => String(Math.round(n)), sub: `Tuần này: ${dash.ordersThisWeek ?? 0}`, delta: null, deltaUp: null, icon: ShoppingBag, iconBg: 'rgba(0,55,171,0.08)',    iconColor: '#0037ab' },
      { label: 'Doanh thu hôm nay', raw: dash.revenueToday ?? 0,  format: fmtVnd,                       sub: `Tuần: ${fmtVnd(dash.revenueThisWeek)}`,  delta: null, deltaUp: null, icon: TrendingUp,  iconBg: 'rgba(22,163,74,0.08)',  iconColor: '#16a34a' },
      { label: 'Đơn cần xử lý',     raw: needAction,               format: (n) => String(Math.round(n)), sub: null, delta: 'Ưu tiên cao', deltaUp: null, icon: AlertCircle, iconBg: 'rgba(217,119,6,0.08)', iconColor: '#d97706' },
      { label: 'Tỷ lệ hoàn',        raw: returnRateN,              format: (n) => n.toFixed(1) + '%',    sub: `${returned} đơn đã hoàn`, delta: null, deltaUp: null, icon: RotateCcw, iconBg: 'rgba(220,38,38,0.08)', iconColor: '#dc2626' },
    ]
  }, [dash])

  const showAlert = !alertDismissed && ((dash?.outOfStockCount ?? 0) > 0 || (dash?.lowStockCount ?? 0) > 0)
  const gap = isMobile ? 10 : 16

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap, marginBottom: isMobile ? 14 : 24 }}>
        {isLoading
          ? Array(4).fill(0).map((_, i) => <MetricCardSkeleton key={i} />)
          : metrics.map((m) => <MetricCard key={m.label} {...m} />)
        }
      </div>

      {showAlert && (
        <StockAlertBanner outCount={dash.outOfStockCount} lowCount={dash.lowStockCount} onDismiss={() => setAlertDismissed(true)} />
      )}

      {/* Chart + Platform breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: isMobile ? 12 : 16, marginBottom: isMobile ? 14 : 24 }}>
        <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 8, padding: 24, boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
          <div style={{ marginBottom: 16 }}>
            <h3 className="font-heading" style={{ fontSize: 15, fontWeight: 600, margin: 0, color: 'var(--color-on-surface)' }}>Doanh thu 7 ngày gần nhất</h3>
            <p style={{ fontSize: 12, color: 'var(--color-outline)', margin: '2px 0 0' }}>Đơn vị: triệu VNĐ</p>
          </div>
          {isLoading ? (
            <Skeleton active paragraph={{ rows: 5 }} style={{ padding: '8px 0' }} />
          ) : (
            <ResponsiveContainer width="100%" height={isMobile ? 180 : 240}>
              <BarChart data={chartData} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-outline-variant)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--color-outline)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--color-outline)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="revenue" name="Doanh thu" fill="var(--color-primary)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 8, padding: 24, boxShadow: '0 1px 2px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column' }}>
          <h3 className="font-heading" style={{ fontSize: 16, fontWeight: 600, margin: '0 0 20px', color: 'var(--color-on-surface)' }}>Theo sàn</h3>
          {isLoading ? <Skeleton active paragraph={{ rows: 4 }} /> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
              {platformBreakdown.length === 0 && <div style={{ fontSize: 13, color: 'var(--color-outline)', textAlign: 'center', paddingTop: 20 }}>Chưa có dữ liệu</div>}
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
                    <div style={{ height: '100%', width: `${p.percent}%`, background: p.color, borderRadius: 9999, transition: 'width 600ms ease' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent orders */}
      <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid var(--color-outline-variant)' }}>
          <h3 className="font-heading" style={{ fontSize: 15, fontWeight: 600, margin: 0, color: 'var(--color-on-surface)' }}>Đơn hàng gần nhất</h3>
          <button style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--color-primary)', fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
            Xem tất cả <ChevronRight size={14} />
          </button>
        </div>
        <Table
          dataSource={recentOrders}
          columns={tableColumns}
          rowKey="_id"
          pagination={false}
          size="small"
          style={{ fontSize: 13 }}
          locale={{ emptyText: <EmptyState compact title="Chưa có đơn hàng" description="Đơn hàng mới sẽ xuất hiện ở đây." /> }}
        />
      </div>
    </div>
  )
}
