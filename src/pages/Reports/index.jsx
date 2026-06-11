import { useState } from 'react'
import { Select, Table } from 'antd'
import { useApp } from '../../store'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  DollarSign,
  CheckCircle,
  RotateCcw,
  Download,
  Calendar,
} from 'lucide-react'
import {
  revenueByDay,
  revenueByMonth,
  platformRevenue,
  topProducts,
} from '../../data/mockData'
import PlatformBadge from '../../components/ui/PlatformBadge'

const periods = [
  { value: '7d', label: '7 ngày' },
  { value: '30d', label: '30 ngày' },
  { value: '3m', label: '3 tháng' },
]

const kpiCards = [
  {
    label: 'Tổng doanh thu',
    value: '9.000.000đ',
    raw: '(tuần này)',
    delta: '+18.4%',
    up: true,
    sub: 'so tuần trước',
    icon: DollarSign,
    iconBg: 'rgba(0,55,171,0.08)',
    iconColor: '#0037ab',
  },
  {
    label: 'Tổng đơn hàng',
    value: '342',
    delta: '+12.1%',
    up: true,
    sub: 'so tuần trước',
    icon: ShoppingBag,
    iconBg: 'rgba(22,163,74,0.08)',
    iconColor: '#16a34a',
  },
  {
    label: 'Đơn hoàn thành',
    value: '201',
    delta: '94.2% tỉ lệ',
    up: true,
    sub: 'thành công',
    icon: CheckCircle,
    iconBg: 'rgba(22,163,74,0.08)',
    iconColor: '#16a34a',
    progress: 94.2,
  },
  {
    label: 'Tỷ lệ hoàn hàng',
    value: '2.1%',
    delta: '-0.3%',
    up: false,
    sub: 'tốt hơn tháng trước',
    icon: RotateCcw,
    iconBg: 'rgba(220,38,38,0.08)',
    iconColor: '#dc2626',
  },
]

function fmt(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K'
  return n.toLocaleString('vi-VN')
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 8,
        padding: '10px 14px',
        boxShadow: '0 4px 12px rgba(0,0,0,.1)',
        fontSize: 12,
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--color-on-surface)' }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          <span style={{ color: 'var(--color-on-surface-variant)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>{p.value}M</span>
        </div>
      ))}
    </div>
  )
}

const DonutTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: 12,
        boxShadow: '0 4px 12px rgba(0,0,0,.1)',
      }}
    >
      <div style={{ fontWeight: 700, color: d.color }}>{d.name}</div>
      <div style={{ color: 'var(--color-on-surface)' }}>
        {d.value}% · {d.revenue.toLocaleString('vi-VN')}đ
      </div>
    </div>
  )
}

const topProductsColumns = [
  {
    title: '#',
    dataIndex: 'rank',
    width: 40,
    render: (v) => (
      <span
        style={{
          display: 'inline-flex',
          width: 24,
          height: 24,
          borderRadius: '50%',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 11,
          fontWeight: 700,
          background: v <= 3 ? 'var(--color-primary)' : 'var(--color-surface-container)',
          color: v <= 3 ? '#fff' : 'var(--color-on-surface-variant)',
        }}
      >
        {v}
      </span>
    ),
  },
  {
    title: 'Sản phẩm',
    dataIndex: 'name',
    render: (name, row) => (
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>{name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
          <span className="font-mono" style={{ fontSize: 11, color: 'var(--color-outline)' }}>{row.sku}</span>
          <PlatformBadge platform={row.platform} size="sm" />
        </div>
      </div>
    ),
  },
  {
    title: 'Đã bán',
    dataIndex: 'sold',
    align: 'right',
    render: (v) => (
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)' }}>{v}</span>
    ),
  },
  {
    title: 'Doanh thu',
    dataIndex: 'revenue',
    align: 'right',
    render: (v) => (
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)' }}>
        {(v / 1000000).toFixed(1)}M đ
      </span>
    ),
  },
  {
    title: 'Tăng trưởng',
    dataIndex: 'growth',
    align: 'right',
    render: (v) => (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 3,
          fontSize: 12,
          fontWeight: 700,
          color: v >= 0 ? '#16a34a' : '#dc2626',
        }}
      >
        {v >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        {Math.abs(v)}%
      </span>
    ),
  },
]

export default function Reports() {
  const [period, setPeriod] = useState('7d')
  const { isMobile } = useApp()

  const chartData = period === '3m' ? revenueByMonth.map((d) => ({ ...d, day: d.month })) : revenueByDay

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: isMobile ? 14 : 20 }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Calendar size={18} color="var(--color-primary)" />
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-on-surface)' }}>Kỳ báo cáo:</span>
          <Select
            value={period}
            onChange={setPeriod}
            options={periods}
            style={{ width: 120 }}
            size="small"
          />
        </div>
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '7px 14px',
            border: '1px solid var(--color-outline-variant)',
            borderRadius: 8,
            background: 'var(--color-surface)',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--color-on-surface-variant)',
          }}
        >
          <Download size={14} />
          Xuất báo cáo
        </button>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 10 : 16 }}>
        {kpiCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 12,
                padding: '18px 20px',
                boxShadow: '0 1px 3px rgba(0,0,0,.06)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>{card.label}</span>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: card.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={16} color={card.iconColor} />
                </div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--color-on-surface)', lineHeight: 1.2, marginBottom: 4 }}>
                {card.value}
              </div>
              {card.progress != null && (
                <div
                  style={{
                    height: 4,
                    borderRadius: 2,
                    background: 'var(--color-surface-container-highest)',
                    margin: '8px 0',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${card.progress}%`,
                      background: '#16a34a',
                      borderRadius: 2,
                    }}
                  />
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 12,
                  fontWeight: 600,
                  color: card.up ? '#16a34a' : '#dc2626',
                }}
              >
                {card.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {card.delta}
                <span style={{ color: 'var(--color-outline)', fontWeight: 400, marginLeft: 2 }}>{card.sub}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: 16 }}>
        {/* Grouped bar chart */}
        <div
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-outline-variant)',
            borderRadius: 12,
            padding: '20px 20px 12px',
            boxShadow: '0 1px 3px rgba(0,0,0,.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)' }}>
                Doanh thu theo sàn
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-outline)', marginTop: 2 }}>
                Đơn vị: triệu VNĐ
              </div>
            </div>
            <div style={{ display: 'flex', gap: 14 }}>
              {[
                { label: 'Shopee', color: '#EE4D2D' },
                { label: 'TikTok', color: '#111111' },
                { label: 'Lazada', color: '#0F146B' },
              ].map((l) => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: l.color, display: 'inline-block' }} />
                  <span style={{ color: 'var(--color-on-surface-variant)' }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} barGap={3} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-outline-variant)" vertical={false} />
              <XAxis
                dataKey={period === '3m' ? 'month' : 'day'}
                tick={{ fontSize: 11, fill: 'var(--color-outline)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: 'var(--color-outline)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}M`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-surface-container-low)' }} />
              <Bar dataKey="shopee" name="Shopee" fill="#EE4D2D" radius={[4, 4, 0, 0]} />
              <Bar dataKey="tiktok" name="TikTok" fill="#111111" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lazada" name="Lazada" fill="#0F146B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Donut chart */}
        <div
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-outline-variant)',
            borderRadius: 12,
            padding: '20px 20px 12px',
            boxShadow: '0 1px 3px rgba(0,0,0,.06)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)', marginBottom: 4 }}>
            Tỷ trọng theo sàn
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-outline)', marginBottom: 16 }}>Tính trên doanh thu</div>

          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={platformRevenue}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
              >
                {platformRevenue.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {platformRevenue.map((p) => (
              <div key={p.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 2,
                      background: p.color,
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>{p.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 80,
                      height: 5,
                      borderRadius: 3,
                      background: 'var(--color-surface-container-highest)',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ width: `${p.value}%`, height: '100%', background: p.color, borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-on-surface)', width: 32, textAlign: 'right' }}>
                    {p.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: 14,
              borderTop: '1px solid var(--color-outline-variant)',
              fontSize: 12,
              color: 'var(--color-outline)',
            }}
          >
            Tổng: {platformRevenue.reduce((s, p) => s + p.revenue, 0).toLocaleString('vi-VN')}đ
          </div>
        </div>
      </div>

      {/* Top products table */}
      <div
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-outline-variant)',
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,.06)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: '1px solid var(--color-outline-variant)',
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)' }}>
              Top sản phẩm bán chạy
            </div>
            <div style={{ fontSize: 12, color: 'var(--color-outline)', marginTop: 2 }}>
              Dựa trên doanh thu trong kỳ được chọn
            </div>
          </div>
        </div>
        <Table
          dataSource={topProducts}
          columns={topProductsColumns}
          rowKey="rank"
          pagination={false}
          size="middle"
          style={{ fontSize: 13 }}
        />
      </div>
    </div>
  )
}
