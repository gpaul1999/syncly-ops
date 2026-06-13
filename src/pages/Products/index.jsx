import { useState, useMemo } from 'react'
import { Table, Input, Drawer, Button } from 'antd'
import {
  Search, Plus, Package, AlertTriangle,
  AlertCircle, TrendingUp, Edit3, X, ChevronDown,
} from 'lucide-react'
import PlatformBadge from '../../components/ui/PlatformBadge'
import TableSkeleton from '../../components/ui/TableSkeleton'
import EmptyState from '../../components/ui/EmptyState'
import toast from '../../hooks/useToast'
import { useApp } from '../../store'
import { useProducts, useUpdateProduct, useSetInventory, useCreateProduct } from '../../services/hooks'
import { normalizeProduct } from '../../services/adapters'

const statusConfig = {
  active:       { label: 'Đang bán',   bg: '#dcfce7', color: '#166534' },
  draft:        { label: 'Nháp',       bg: '#f3f4f6', color: '#374151' },
  out_of_stock: { label: 'Hết hàng',   bg: '#fee2e2', color: '#991b1b' },
}

function ProductThumb({ name, color }) {
  return (
    <div style={{
      width: 40, height: 40, borderRadius: 8, flexShrink: 0,
      background: color + '22', border: `1px solid ${color}44`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 15, fontWeight: 700, color, fontFamily: "'DM Sans', sans-serif",
    }}>
      {name[0]}
    </div>
  )
}

function StockBadge({ value }) {
  if (value === 0)   return <span style={{ fontSize: 13, fontWeight: 700, color: '#dc2626' }}>0</span>
  if (value <= 10)   return <span style={{ fontSize: 13, fontWeight: 700, color: '#d97706' }}>{value} ⚠</span>
  return <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)' }}>{value}</span>
}

function StatusBadge({ status }) {
  const cfg = statusConfig[status] || statusConfig.draft
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '2px 10px', borderRadius: 999, background: cfg.bg, color: cfg.color, fontSize: 12, fontWeight: 600 }}>
      {cfg.label}
    </span>
  )
}

function ProductDrawer({ open, product, onClose, onSave }) {
  const [name, setName]           = useState(product?.name ?? '')
  const [sku, setSku]             = useState(product?.sku ?? '')
  const [qty, setQty]             = useState(product?.quantity ?? 0)
  const [threshold, setThreshold] = useState(product?.lowStockThreshold ?? 5)

  // Sync when a different product is opened
  useMemo(() => {
    if (product) {
      setName(product.name)
      setSku(product.sku || '')
      setQty(product.quantity ?? 0)
      setThreshold(product.lowStockThreshold ?? 5)
    }
  }, [product?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) return null

  const handleSave = () => {
    onSave({
      id:               product.id,
      name,
      internalSku:      sku,
      quantity:         Number(qty),
      lowStockThreshold: Number(threshold),
    })
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      width={440}
      placement="right"
      styles={{ body: { padding: 0 }, header: { display: 'none' } }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '16px 20px', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: '50%', display: 'flex', color: 'var(--color-on-surface-variant)' }}>
          <X size={18} />
        </button>
        <ProductThumb name={product.name} color={product.color} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-on-surface)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</div>
          <div className="font-mono" style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 1 }}>{product.sku || '—'}</div>
        </div>
        <StatusBadge status={product.status} />
      </div>

      {/* Body */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 18, overflowY: 'auto', maxHeight: 'calc(100vh - 130px)' }}>
        {/* Name */}
        <div>
          <div style={{ fontSize: 12, color: 'var(--color-outline)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Tên sản phẩm
          </div>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        {/* Internal SKU */}
        <div>
          <div style={{ fontSize: 12, color: 'var(--color-outline)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Internal SKU
          </div>
          <Input
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            placeholder="Mã SKU nội bộ"
            style={{ fontFamily: 'monospace' }}
          />
          <div style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 4 }}>
            Mã nội bộ của bạn — không liên quan đến SKU sàn
          </div>
        </div>

        {/* Inventory */}
        <div>
          <div style={{ fontSize: 12, color: 'var(--color-outline)', marginBottom: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Tồn kho
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 8, border: '1px solid var(--color-outline-variant)' }}>
              <span style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>Số lượng tổng</span>
              <Input
                type="number"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                min={0}
                style={{ width: 80, textAlign: 'right', fontWeight: 600 }}
                size="small"
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 8, border: '1px solid var(--color-outline-variant)' }}>
              <div>
                <span style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>Ngưỡng cảnh báo</span>
                <div style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 2 }}>Gửi thông báo khi tồn kho ≤ ngưỡng này</div>
              </div>
              <Input
                type="number"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                min={0}
                style={{ width: 80, textAlign: 'right', fontWeight: 600 }}
                size="small"
              />
            </div>
            {product.reservedQuantity > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px', borderRadius: 8, background: 'var(--color-surface-container-low)' }}>
                <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>Đang giữ (đơn đang xử lý)</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#d97706' }}>{product.reservedQuantity}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 20px', borderTop: '1px solid var(--color-outline-variant)', background: 'var(--color-surface)', display: 'flex', gap: 10 }}>
        <Button style={{ flex: 1 }} onClick={onClose}>Hủy</Button>
        <Button type="primary" style={{ flex: 1 }} onClick={handleSave}>Lưu thay đổi</Button>
      </div>
    </Drawer>
  )
}

const buildColumns = (onEdit, isMobile) => [
  {
    title: 'Sản phẩm',
    dataIndex: 'name',
    render: (name, row) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <ProductThumb name={name} color={row.color} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: isMobile ? 140 : 220 }}>{name}</div>
          <div className="font-mono" style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 1 }}>{row.sku || '—'}</div>
        </div>
      </div>
    ),
  },
  {
    title: 'Tồn kho',
    dataIndex: 'totalStock',
    align: 'right',
    render: (v) => <StockBadge value={v} />,
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    render: (v) => <StatusBadge status={v} />,
  },
  {
    title: 'Cập nhật',
    dataIndex: 'updatedAt',
    render: (v) => (
      <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>
        {v ? new Date(v).toLocaleDateString('vi-VN') : '—'}
      </span>
    ),
  },
  {
    title: '',
    key: 'actions',
    render: (_, row) => (
      <div className="row-actions" style={{ display: 'flex', gap: 6 }}>
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(row) }}
          style={{ border: '1px solid var(--color-outline-variant)', background: 'var(--color-surface)', borderRadius: 6, padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--color-on-surface-variant)' }}
        >
          <Edit3 size={12} /> Sửa
        </button>
      </div>
    ),
  },
]

export default function Products() {
  const { isMobile } = useApp()
  const [search, setSearch]       = useState('')
  const [selected, setSelected]   = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { data: productsRes, isLoading: loading } = useProducts()
  const { mutate: updateProduct }  = useUpdateProduct()
  const { mutate: setInventory }   = useSetInventory()
  const { mutate: createProduct }  = useCreateProduct()

  const data = useMemo(
    () => (productsRes?.data ?? []).map((p, i) => normalizeProduct(p, i)),
    [productsRes],
  )

  const statsCards = useMemo(() => [
    { label: 'Tổng sản phẩm', value: data.length,                                           suffix: 'SKUs',   icon: Package,       color: '#0037ab', bg: 'rgba(0,55,171,.08)'    },
    { label: 'Đang bán',       value: data.filter((p) => p.status === 'active').length,      suffix: 'active', icon: TrendingUp,    color: '#16a34a', bg: 'rgba(22,163,74,.08)'   },
    { label: 'Sắp hết hàng',   value: data.filter((p) => p.totalStock > 0 && p.totalStock <= 10).length, suffix: 'cần nhập', icon: AlertTriangle, color: '#d97706', bg: 'rgba(217,119,6,.08)'  },
    { label: 'Hết hàng',       value: data.filter((p) => p.totalStock === 0).length,         suffix: 'SKUs',   icon: AlertCircle,   color: '#dc2626', bg: 'rgba(220,38,38,.08)'   },
  ], [data])

  const filtered = useMemo(() => data.filter((p) => {
    if (!search) return true
    return p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  }), [data, search])

  const handleEdit = (product) => {
    setSelected(product)
    setDrawerOpen(true)
  }

  const handleSave = ({ id, name, internalSku, quantity, lowStockThreshold }) => {
    updateProduct(
      { id, name, internalSku },
      {
        onSuccess: () => {
          setInventory(
            { id, quantity, lowStockThreshold },
            {
              onSuccess: () => {
                toast.success('Đã lưu sản phẩm', `${name} đã được cập nhật.`)
                setDrawerOpen(false)
              },
              onError: () => toast.error('Lỗi', 'Không thể cập nhật tồn kho.'),
            },
          )
        },
        onError: () => toast.error('Lỗi', 'Không thể cập nhật sản phẩm.'),
      },
    )
  }

  const columns = buildColumns(handleEdit, isMobile)

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: isMobile ? 14 : 20 }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 10 : 16 }}>
        {statsCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.label} style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, padding: '16px 18px', boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>{card.label}</span>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={15} color={card.color} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontSize: 26, fontWeight: 700, color: 'var(--color-on-surface)', lineHeight: 1.2 }}>{card.value}</span>
                <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>{card.suffix}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Table card */}
      <div style={{ background: 'var(--color-surface-container-lowest)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--color-outline-variant)', gap: 10, flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
          <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: 0, flexWrap: 'wrap' }}>
            <Input
              prefix={<Search size={14} style={{ color: 'var(--color-outline)' }} />}
              placeholder={isMobile ? 'Tìm sản phẩm...' : 'Tìm tên sản phẩm, SKU...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: isMobile ? '100%' : 240 }}
              allowClear
            />
          </div>
          <Button
            type="primary"
            icon={<Plus size={14} />}
            onClick={() => toast.info('Sắp có', 'Tính năng thêm sản phẩm đang phát triển.')}
            style={{ flexShrink: 0 }}
          >
            Thêm sản phẩm
          </Button>
        </div>

        {/* Table */}
        {loading ? (
          <TableSkeleton rows={6} columns={isMobile ? 3 : 5} />
        ) : (
          <Table
            dataSource={filtered}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10, showTotal: (total) => `${total} sản phẩm`, style: { padding: '10px 16px' } }}
            size="middle"
            onRow={(row) => ({ onClick: () => handleEdit(row), style: { cursor: 'pointer' } })}
            locale={{ emptyText: <EmptyState compact icon={Package} title="Không tìm thấy sản phẩm" description="Thử tìm kiếm với từ khóa khác" /> }}
          />
        )}
      </div>

      <ProductDrawer
        open={drawerOpen}
        product={selected}
        onClose={() => setDrawerOpen(false)}
        onSave={handleSave}
      />
    </div>
  )
}
