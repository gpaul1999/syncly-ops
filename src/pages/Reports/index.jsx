import { useState, useMemo } from 'react'
import { Select, Table } from 'antd'
import { useApp } from '../../store'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts'
import {
  TrendingUp, TrendingDown, ShoppingBag, DollarSign,
  CheckCircle, RotateCcw, Download, Calendar,
} from 'lucide-react'
import PlatformBadge from '../../components/ui/PlatformBadge'
import EmptyState from '../../components/ui/EmptyState'
import { useDashboard, useRevenue, useTopProducts } from '../../services/hooks'
import dayjs from 'dayjs'

const PERIODS = [
  { value: '7d',  label: '7 ngày'  },
  { value: '30d', label: '30 ngày' },
  { value: '3m',  label: '3 tháng' },
]

function periodRange(period) {
  const to   = dayjs()
  const from = period === '3m' ? to.subtract(90, 'day')
             : period === '30d' ? to.subtract(30, 'day')
             : to.subtract(7, 'day')
  return {
    from:    from.toISOString(),
    to:      to.toISOString(),
    groupBy: period === '3m' ? 'WEEK' : 'DAY',
  }
}

function fmtM(n) {
  if (!n) return '0'
  return (n / 1_000_000).toFixed(1)
}
function fmtCurrency(n) {
  if (!n) return '0đ'
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'Mđ'
  return n.toLocaleString('vi-VN') + 'đ'
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-outline-variant)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--color-on-surface)' }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          <span style={{ color: 'var(--color-on-surface-variant)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>{p.value}M đ</span>
        </div>
      ))}
    </div>
  )
}

const topProductsColumns = [
  {
    title: '#',
    key: 'rank',
    width: 40,
    render: (_, __, i) => (
      <span style={{ display: 'inline-flex', width: 24, height: 24, borderRadius: '50%', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, background: i < 3 ? 'var(--color-primary)' : 'var(--color-surface-container)', color: i < 3 ? '#fff' : 'var(--color-on-surface-variant)' }}>
        {i + 1}
      </span>
    ),
  },
  {
    title: 'Sản phẩm',
    dataIndex: 'productName',
    render: (name, row) => (
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 2 }} className="font-mono">{row.platformSku}</div>
      </div>
    ),
  },
  {
    title: 'Đã bán',
    dataIndex: 'totalQuantity',
    align: 'right',
    render: (v) => <span style={{ fontSize: 13, fontWeight: 600 }}>{v}</span>,
  },
  {
    title: 'Doanh thu',
    dataIndex: 'totalRevenue',
    align: 'right',
    render: (v) => <span style={{ fontSize: 13, fontWeight: 600 }}>{fmtCurrency(v)}</span>,
  },
]

export default function Reports() {
  const [period, setPeriod] = useState('7d')
  const { isMobile } = useApp()

  const range = useMemo(() => periodRange(period), [period])

  const { data: dash }        = useDashboard()
  const { data: revenueData } = useRevenue(range)
  const { data: topProducts = [] } = useTopProducts({ from: range.from, to: range.to, limit: 10 })

  // KPI cards from dashboard
  const total = dash?.ordersThisMonth || 1
  const delivered = dash?.ordersByStatus?.DELIVERED || 0
  const returned  = dash?.ordersByStatus?.RETURNED  || 0
  const completionRate = Math.round((delivered / total) * 100)
  const returnRate     = ((returned / total) * 100).toFixed(1)

  const kpiCards = [
    { label: 'Tổng doanh thu',   value: fmtCurrency(dash?.revenueThisMonth), delta: null, up: null, sub: 'tháng này',        icon: DollarSign, iconBg: 'rgba(0,55,171,0.08)',    iconColor: '#0037ab', progress: null },
    { label: 'Tổng đơn hàng',    value: String(dash?.ordersThisMonth ?? '—'), delta: null, up: null, sub: 'tháng này',        icon: ShoppingBag, iconBg: 'rgba(22,163,74,0.08)', iconColor: '#16a34a', progress: null },
    { label: 'Đơn hoàn thành',   value: String(delivered),                    delta: `${completionRate}% tỉ lệ`, up: true, sub: 'thành công',  icon: CheckCircle, iconBg: 'rgba(22,163,74,0.08)', iconColor: '#16a34a', progress: completionRate },
    { label: 'Tỷ lệ hoàn hàng',  value: `${returnRate}%`,                     delta: null, up: false, sub: 'tháng này',       icon: RotateCcw,  iconBg: 'rgba(220,38,38,0.08)',   iconColor: '#dc2626', progress: null },
  ]

  // Revenue chart: total per period
  const chartData = useMemo(() => {
    const series = revenueData?.series ?? []
    return series.map((s) => ({
      day:     period === '3m' ? dayjs(s.period).format('DD/MM') : dayjs(s.period).format('DD/MM'),
      revenue: Math.round((s.revenue / 1_000_000) * 10) / 10,
    }))
  }, [revenueData, period])

  // Platform donut from dashboard ordersByPlatform
  const platformRevenue = useMemo(() => {
    const byPlatform = dash?.ordersByPlatform ?? {}
    const total_ = Object.values(byPlatform).reduce((s, v) => s + v, 0) || 1
    const colors  = { SHOPEE: '#EE4D2D', TIKTOK: '#000000' }
    return Object.entries(byPlatform).map(([name, count]) => ({
      name:    name === 'SHOPEE' ? 'Shopee' : name === 'TIKTOK' ? 'TikTok Shop' : name,
      value:   Math.round((count / total_) * 100),
      revenue: count,
      color:   colors[name] || '#6366f1',
    }))
  }, [dash])

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: isMobile ? 14 : 20 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Calendar size={18} color="var(--color-primary)" />
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-on-surface)' }}>Kỳ báo cáo:</span>
          <Select value={period} onChange={setPeriod} options={PERIODS} style={{ width: 120 }} size="small" />
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', border: '1px solid var(--color-outline-variant)', borderRadius: 8, background: 'var(--color-surface-container-lowest)', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
          <Download size={14} /> Xuất báo cáo
        </button>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 10 : 16 }}>
        {kpiCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.label} style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, padding: '18px 20px', boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>{card.label}</span>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: card.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={16} color={card.iconColor} />
                </div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--color-on-surface)', lineHeight: 1.2, marginBottom: 4 }}>
                {card.value}
              </div>
              {card.progress != null && (
                <div style={{ height: 4, borderRadius: 2, background: 'var(--color-surface-container-highest)', margin: '8px 0', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${card.progress}%`, background: '#16a34a', borderRadius: 2 }} />
                </div>
              )}
              {(card.delta || card.sub) && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: card.up === true ? '#16a34a' : card.up === false ? '#dc2626' : 'var(--color-outline)' }}>
                  {card.up === true && <TrendingUp size={12} />}
                  {card.up === false && <TrendingDown size={12} />}
                  {card.delta}
                  <span style={{ color: 'var(--color-outline)', fontWeight: 400, marginLeft: 2 }}>{card.sub}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: 16 }}>
        {/* Revenue bar chart */}
        <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, padding: '20px 20px 12px', boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)' }}>Doanh thu theo thời gian</div>
            <div style={{ fontSize: 12, color: 'var(--color-outline)', marginTop: 2 }}>Đơn vị: triệu VNĐ</div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-outline-variant)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--color-outline)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-outline)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}M`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-surface-container-low)' }} />
              <Bar dataKey="revenue" name="Doanh thu" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Platform donut */}
        <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, padding: '20px 20px 12px', boxShadow: '0 1px 3px rgba(0,0,0,.06)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: 4 }}>Tỷ trọng theo sàn</div>
          <div style={{ fontSize: 12, color: 'var(--color-outline)', marginBottom: 16 }}>Số đơn theo sàn (tháng)</div>
          {platformRevenue.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={platformRevenue} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                    {platformRevenue.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(v, n, p) => [`${v}%`, p.payload.name]} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                {platformRevenue.map((p) => (
                  <div key={p.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 10, height: 10, borderRadius: 2, background: p.color, display: 'inline-block', flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>{p.name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 80, height: 5, borderRadius: 3, background: 'var(--color-surface-container-highest)', overflow: 'hidden' }}>
                        <div style={{ width: `${p.value}%`, height: '100%', background: p.color, borderRadius: 3 }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-on-surface)', width: 32, textAlign: 'right' }}>{p.value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-outline)', fontSize: 13 }}>
              Chưa có dữ liệu
            </div>
          )}
        </div>
      </div>

      {/* Top products */}
      <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--color-outline-variant)' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)' }}>Top sản phẩm bán chạy</div>
            <div style={{ fontSize: 12, color: 'var(--color-outline)', marginTop: 2 }}>Dựa trên doanh thu trong kỳ được chọn</div>
          </div>
        </div>
        <Table
          dataSource={topProducts}
          columns={topProductsColumns}
          rowKey={(r, i) => r.platformSku || i}
          pagination={false}
          size="middle"
          style={{ fontSize: 13 }}
          locale={{ emptyText: <EmptyState compact title="Chưa có dữ liệu" description="Không có đơn nào trong kỳ báo cáo được chọn" /> }}
        />
      </div>
    </div>
  )
}
