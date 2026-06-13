import { useState, useMemo } from 'react'
import { Table, Input, Select } from 'antd'
import { Search, Filter, Package, AlertTriangle, AlertCircle, TrendingUp } from 'lucide-react'
import TableSkeleton from '../../components/ui/TableSkeleton'
import EmptyState from '../../components/ui/EmptyState'
import toast from '../../hooks/useToast'
import { useProducts, useSetInventory } from '../../services/hooks'
import { normalizeProduct } from '../../services/adapters'

function StockCell({ productId, value, lowStockThreshold, onSave }) {
  const [editing, setEditing] = useState(false)
  const [val, setVal] = useState(value)

  const isLow   = val > 0 && val <= 10
  const isEmpty = val === 0
  const color   = isEmpty ? '#dc2626' : isLow ? '#d97706' : 'var(--color-on-surface)'

  const handleBlur = () => {
    setEditing(false)
    const num = parseInt(val, 10)
    if (!isNaN(num) && num !== value) {
      onSave(productId, num, lowStockThreshold)
    } else {
      setVal(value)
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
          width: 72, padding: '4px 8px',
          border: `1px solid ${editing ? 'var(--color-primary)' : 'transparent'}`,
          borderRadius: 4, fontSize: 14, fontWeight: 700,
          color, background: editing ? 'var(--color-surface-container-lowest)' : 'transparent',
          cursor: 'text', outline: 'none', fontFamily: 'inherit',
        }}
        onMouseEnter={(e) => { if (!editing) e.currentTarget.style.borderColor = 'var(--color-outline-variant)' }}
        onMouseLeave={(e) => { if (!editing) e.currentTarget.style.borderColor = 'transparent' }}
      />
      {isLow && <AlertTriangle size={15} color="#d97706" />}
    </div>
  )
}

export default function Inventory() {
  const [search, setSearch] = useState('')

  const { data: productsRes, isLoading: loading } = useProducts()
  const { mutate: setInventory } = useSetInventory()

  const items = useMemo(
    () => (productsRes?.data ?? []).map((p, i) => normalizeProduct(p, i)),
    [productsRes],
  )

  const filtered = useMemo(
    () => items.filter((item) => {
      if (!search) return true
      return (
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase())
      )
    }),
    [items, search],
  )

  const lowStockItems = items.filter((i) => i.totalStock > 0 && i.totalStock <= 10)
  const outOfStock    = items.filter((i) => i.totalStock === 0)

  const summaryCards = [
    { label: 'Total SKU',       value: items.length,          icon: Package,       iconBg: 'rgba(0,55,171,0.08)',     iconColor: 'var(--color-primary)', sub: 'sản phẩm đang quản lý' },
    { label: 'Low Stock (≤10)', value: lowStockItems.length,  icon: AlertTriangle, iconBg: 'rgba(217,119,6,0.08)',    iconColor: '#d97706',               sub: 'Ngưỡng cảnh báo < 10' },
    { label: 'Out of Stock',    value: outOfStock.length,     icon: AlertCircle,   iconBg: 'rgba(220,38,38,0.08)',    iconColor: '#dc2626',               sub: 'Cần xử lý ngay' },
  ]

  const handleStockSave = (productId, newQty, lowStockThreshold) => {
    setInventory(
      { id: productId, quantity: newQty, lowStockThreshold },
      {
        onSuccess: () => toast.success('Đã cập nhật tồn kho', `Số lượng mới: ${newQty}`),
        onError:   () => toast.error('Lỗi', 'Không thể cập nhật tồn kho.'),
      },
    )
  }

  const columns = [
    {
      title: 'Sản phẩm',
      dataIndex: 'name',
      key: 'name',
      render: (name, record) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, background: record.color + '22', border: `1px solid ${record.color}44`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 15, fontWeight: 700, color: record.color }}>
            {name[0]}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>{name}</div>
            <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>SKU: {record.sku || '—'}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Internal SKU',
      dataIndex: 'sku',
      key: 'sku',
      width: 150,
      render: (val) => (
        <span className="font-mono" style={{ fontSize: 12, color: 'var(--color-primary)', fontWeight: 500 }}>
          {val || '—'}
        </span>
      ),
    },
    {
      title: 'Tổng tồn kho',
      dataIndex: 'totalStock',
      key: 'totalStock',
      width: 150,
      render: (val, record) => (
        <StockCell
          productId={record.id}
          value={val}
          lowStockThreshold={record.lowStockThreshold}
          onSave={handleStockSave}
        />
      ),
    },
    {
      title: 'Đã giữ',
      dataIndex: 'reservedQuantity',
      key: 'reservedQuantity',
      width: 90,
      render: (val) => (
        <span style={{ fontSize: 13, color: 'var(--color-outline)' }}>{val ?? 0}</span>
      ),
    },
    {
      title: 'Ngưỡng cảnh báo',
      dataIndex: 'lowStockThreshold',
      key: 'lowStockThreshold',
      width: 130,
      render: (val) => (
        <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>{val ?? 5}</span>
      ),
    },
    {
      title: 'Cập nhật',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 130,
      render: (val) => (
        <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>
          {val ? new Date(val).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—'}
        </span>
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
                background: 'var(--color-surface-container-lowest)',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 8, padding: '16px 20px',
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
              {card.sub && (
                <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>{card.sub}</div>
              )}
            </div>
          )
        })}
      </div>

      {/* Table card */}
      <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '12px 16px', borderBottom: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 300 }}>
            <Input
              prefix={<Search size={14} color="var(--color-outline)" />}
              placeholder="Tìm SKU, tên sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ maxWidth: 280, fontSize: 13, borderColor: 'var(--color-outline-variant)' }}
              size="small"
            />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', border: '1px solid var(--color-outline-variant)', borderRadius: 6, background: 'var(--color-surface-container-lowest)', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
              <Filter size={14} /> Bộ lọc
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', border: '1px solid var(--color-outline-variant)', borderRadius: 6, background: 'var(--color-surface-container-lowest)', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
              <TrendingUp size={14} /> Xuất file
            </button>
          </div>
        </div>

        {loading ? <TableSkeleton rows={7} columns={6} /> : null}
        <Table
          style={{ display: loading ? 'none' : undefined, fontSize: 13 }}
          dataSource={filtered}
          columns={columns}
          rowKey="id"
          rowClassName={(record) => {
            if (record.totalStock === 0) return 'inventory-row-danger'
            if (record.totalStock <= 10) return 'inventory-row-warning'
            return ''
          }}
          size="small"
          pagination={{
            pageSize: 10,
            showSizeChanger: false,
            showTotal: (total, range) => (
              <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>
                Hiển thị {range[0]}–{range[1]} của {total} sản phẩm
              </span>
            ),
            style: { padding: '8px 16px', borderTop: '1px solid var(--color-outline-variant)', margin: 0 },
          }}
          locale={{ emptyText: <EmptyState compact icon={Package} title="Chưa có sản phẩm" description="Kết nối sàn để đồng bộ dữ liệu tồn kho" /> }}
        />
        <style>{`
          .inventory-row-warning > td { background: rgba(217,119,6,0.04) !important; }
          .inventory-row-danger > td  { background: rgba(220,38,38,0.04) !important; }
          .inventory-row-warning:hover > td { background: rgba(217,119,6,0.08) !important; }
          .inventory-row-danger:hover > td  { background: rgba(220,38,38,0.08) !important; }
        `}</style>
      </div>
    </div>
  )
}
