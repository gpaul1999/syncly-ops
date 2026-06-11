import { useState, useEffect } from 'react'
import { Table, Input, Select } from 'antd'
import { Search, Filter, RefreshCw, Edit3, Package, AlertTriangle, AlertCircle, TrendingUp } from 'lucide-react'
import { inventoryItems } from '../../data/mockData'
import TableSkeleton from '../../components/ui/TableSkeleton'
import toast from '../../hooks/useToast'

const summaryCards = [
  { label: 'Total SKU', value: '248', delta: '+12 from last week', icon: Package, iconBg: 'rgba(0,55,171,0.08)', iconColor: 'var(--color-primary)', deltaColor: '#16a34a' },
  { label: 'Low Stock (≤10)', value: '12', icon: AlertTriangle, iconBg: 'rgba(217,119,6,0.08)', iconColor: '#d97706', deltaColor: '#d97706', sub: 'Ngưỡng cảnh báo < 10' },
  { label: 'Out of Stock', value: '3', icon: AlertCircle, iconBg: 'rgba(220,38,38,0.08)', iconColor: '#dc2626', deltaColor: '#dc2626', sub: 'Cần xử lý ngay' },
]

function StockCell({ value, sku, onChange }) {
  const [editing, setEditing] = useState(false)
  const [val, setVal] = useState(value)

  const isLow = val > 0 && val <= 10
  const isEmpty = val === 0

  const color = isEmpty ? '#dc2626' : isLow ? '#d97706' : 'var(--color-on-surface)'

  const handleBlur = () => {
    setEditing(false)
    const num = parseInt(val, 10)
    if (!isNaN(num) && num !== value) {
      onChange(sku, num)
      toast.success('Đã cập nhật tồn kho', `${sku}: ${value} → ${num}`)
    }
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <input
        type="number"
        value={val}
        min={0}
        onChange={(e) => setVal(e.target.value)}
        onFocus={() => setEditing(true)}
        onBlur={handleBlur}
        style={{
          width: 72,
          padding: '4px 8px',
          border: `1px solid ${editing ? 'var(--color-primary)' : 'transparent'}`,
          borderRadius: 4,
          fontSize: 14,
          fontWeight: 700,
          color,
          background: editing ? '#fff' : 'transparent',
          cursor: 'text',
          outline: 'none',
          fontFamily: 'inherit',
        }}
        onMouseEnter={(e) => {
          if (!editing) e.currentTarget.style.borderColor = 'var(--color-outline-variant)'
        }}
        onMouseLeave={(e) => {
          if (!editing) e.currentTarget.style.borderColor = 'transparent'
        }}
      />
      {isLow && <AlertTriangle size={15} color="#d97706" />}
    </div>
  )
}

export default function Inventory() {
  const [loading, setLoading] = useState(true)
  const [items, setItems] = useState(inventoryItems)
  const [search, setSearch] = useState('')
  const [platform, setPlatform] = useState('all')
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  const handleStockChange = (sku, newVal) => {
    setItems((prev) => prev.map((item) => (item.sku === sku ? { ...item, totalStock: newVal } : item)))
  }

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => {
      setSyncing(false)
      toast.success('Đồng bộ thành công', 'Tồn kho đã được cập nhật từ các sàn.')
    }, 2000)
  }

  const filtered = items.filter((item) => {
    if (search && !item.name.toLowerCase().includes(search.toLowerCase()) && !item.sku.includes(search)) return false
    return true
  })

  const columns = [
    {
      title: 'Sản phẩm',
      dataIndex: 'name',
      key: 'name',
      render: (name, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              background: 'var(--color-surface-container)',
              border: '1px solid var(--color-outline-variant)',
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Package size={16} color="var(--color-outline)" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>{name}</div>
            <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>Category: {record.category}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      width: 130,
      render: (val) => (
        <span className="font-mono" style={{ fontSize: 12, color: 'var(--color-primary)', fontWeight: 500 }}>
          {val}
        </span>
      ),
    },
    {
      title: 'Tổng tồn kho',
      dataIndex: 'totalStock',
      key: 'totalStock',
      width: 130,
      render: (val, record) => (
        <StockCell value={val} sku={record.sku} onChange={handleStockChange} />
      ),
    },
    {
      title: 'Shopee',
      dataIndex: 'shopee',
      key: 'shopee',
      width: 80,
      render: (val, record) => (
        <span style={{ fontSize: 13, color: record.totalStock === 0 ? '#dc2626' : 'var(--color-on-surface)', fontWeight: record.totalStock === 0 ? 600 : 400 }}>
          {val}
        </span>
      ),
    },
    {
      title: 'TikTok',
      dataIndex: 'tiktok',
      key: 'tiktok',
      width: 80,
      render: (val, record) => (
        <span style={{ fontSize: 13, color: record.totalStock === 0 ? '#dc2626' : 'var(--color-on-surface)', fontWeight: record.totalStock === 0 ? 600 : 400 }}>
          {val}
        </span>
      ),
    },
    {
      title: 'Cập nhật',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 110,
      render: (val) => <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>{val}</span>,
    },
    {
      title: '',
      key: 'actions',
      width: 60,
      render: (_, record) => (
        <div className="row-actions" style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: 4, display: 'flex', alignItems: 'center', color: 'var(--color-outline)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-container)'; e.currentTarget.style.color = 'var(--color-primary)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--color-outline)' }}
          >
            <Edit3 size={15} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              style={{
                background: '#fff',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 8,
                padding: '16px 20px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {card.label}
                </span>
                <div style={{ width: 36, height: 36, background: card.iconBg, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={card.iconColor} strokeWidth={1.8} />
                </div>
              </div>
              <div className="font-heading" style={{ fontSize: 26, fontWeight: 700, color: card.iconColor, marginBottom: 4 }}>
                {card.value}
              </div>
              {card.delta && (
                <div style={{ fontSize: 11, fontWeight: 600, color: card.deltaColor, display: 'flex', alignItems: 'center', gap: 3 }}>
                  {card.deltaColor === '#16a34a' && <TrendingUp size={11} />}
                  {card.delta}
                </div>
              )}
              {card.sub && !card.delta && (
                <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>{card.sub}</div>
              )}
            </div>
          )
        })}
      </div>

      {/* Table card */}
      <div
        style={{
          background: '#fff',
          border: '1px solid var(--color-outline-variant)',
          borderRadius: 8,
          overflow: 'hidden',
          boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
        }}
      >
        {/* Toolbar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            padding: '12px 16px',
            borderBottom: '1px solid var(--color-outline-variant)',
            background: 'var(--color-surface-container-lowest)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 300 }}>
            <Input
              prefix={<Search size={14} color="var(--color-outline)" />}
              placeholder="Tìm SKU, tên sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ maxWidth: 280, fontSize: 13, borderColor: 'var(--color-outline-variant)' }}
              size="small"
            />
            <Select
              value={platform}
              onChange={setPlatform}
              size="small"
              style={{ width: 150, fontSize: 13 }}
              options={[
                { value: 'all', label: 'Tất cả sàn' },
                { value: 'shopee', label: 'Shopee' },
                { value: 'tiktok', label: 'TikTok Shop' },
              ]}
            />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px',
                border: '1px solid var(--color-outline-variant)', borderRadius: 6,
                background: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 500,
                color: 'var(--color-on-surface-variant)',
              }}
            >
              <Filter size={14} /> Bộ lọc
            </button>
            <button
              onClick={handleSync}
              disabled={syncing}
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '5px 14px',
                background: 'var(--color-primary-container)', color: '#fff',
                border: 'none', borderRadius: 6, cursor: syncing ? 'not-allowed' : 'pointer',
                fontSize: 13, fontWeight: 600, opacity: syncing ? 0.7 : 1,
              }}
            >
              <RefreshCw size={14} style={{ animation: syncing ? 'spin 1s linear infinite' : 'none' }} />
              {syncing ? 'Đang đồng bộ...' : 'Đồng bộ'}
              <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            </button>
          </div>
        </div>

        {loading ? <TableSkeleton rows={7} columns={7} /> : null}
        <Table
          style={{ display: loading ? 'none' : undefined }}
          dataSource={filtered}
          columns={columns}
          rowKey="sku"
          rowClassName={(record) => {
            if (record.totalStock === 0) return 'inventory-row-danger'
            if (record.totalStock <= 10) return 'inventory-row-warning'
            return ''
          }}
          size="small"
          pagination={{
            total: 248,
            pageSize: 10,
            showSizeChanger: false,
            showTotal: (total, range) => (
              <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>
                Hiển thị {range[0]}–{range[1]} của {total} SKU
              </span>
            ),
            style: { padding: '8px 16px', borderTop: '1px solid var(--color-outline-variant)', margin: 0 },
          }}
          style={{ fontSize: 13 }}
        />
        <style>{`
          .inventory-row-warning > td { background: rgba(217,119,6,0.04) !important; }
          .inventory-row-danger > td { background: rgba(220,38,38,0.04) !important; }
          .inventory-row-warning:hover > td { background: rgba(217,119,6,0.08) !important; }
          .inventory-row-danger:hover > td { background: rgba(220,38,38,0.08) !important; }
        `}</style>
      </div>
    </div>
  )
}
