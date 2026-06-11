import { useState, useEffect } from 'react'
import { Table, Input, Select, Drawer, Button, Tag, Divider } from 'antd'
import {
  Search, Plus, Tag as TagIcon, Package, AlertTriangle,
  AlertCircle, TrendingUp, Edit3, ExternalLink, X,
  ChevronDown, BarChart2,
} from 'lucide-react'
import { products, productCategories } from '../../data/mockData'
import PlatformBadge from '../../components/ui/PlatformBadge'
import TableSkeleton from '../../components/ui/TableSkeleton'
import toast from '../../hooks/useToast'
import { useApp } from '../../store'

const statusConfig = {
  active:       { label: 'Đang bán',   bg: '#dcfce7', color: '#166534' },
  draft:        { label: 'Nháp',       bg: '#f3f4f6', color: '#374151' },
  out_of_stock: { label: 'Hết hàng',   bg: '#fee2e2', color: '#991b1b' },
}

const statsCards = [
  { label: 'Tổng sản phẩm', value: products.length, suffix: 'SKUs', icon: Package,       color: '#0037ab', bg: 'rgba(0,55,171,.08)' },
  { label: 'Đang bán',       value: products.filter(p => p.status === 'active').length, suffix: 'active', icon: TrendingUp, color: '#16a34a', bg: 'rgba(22,163,74,.08)' },
  { label: 'Sắp hết hàng',   value: products.filter(p => p.totalStock > 0 && p.totalStock <= 10).length, suffix: 'cần nhập', icon: AlertTriangle, color: '#d97706', bg: 'rgba(217,119,6,.08)' },
  { label: 'Hết hàng',       value: products.filter(p => p.totalStock === 0).length, suffix: 'SKUs', icon: AlertCircle, color: '#dc2626', bg: 'rgba(220,38,38,.08)' },
]

function ProductThumb({ name, color }) {
  return (
    <div
      style={{
        width: 40, height: 40, borderRadius: 8, flexShrink: 0,
        background: color + '22',
        border: `1px solid ${color}44`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, fontWeight: 700, color,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {name[0]}
    </div>
  )
}

function StockBadge({ value }) {
  if (value === 0) return <span style={{ fontSize: 13, fontWeight: 700, color: '#dc2626' }}>0</span>
  if (value <= 10) return <span style={{ fontSize: 13, fontWeight: 700, color: '#d97706' }}>{value} ⚠</span>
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
  const [price, setPrice] = useState(product?.price ?? '')
  const [shopeeStock, setShopeeStock] = useState(product?.shopeeStock ?? 0)
  const [tiktokStock, setTiktokStock] = useState(product?.tiktokStock ?? 0)

  useEffect(() => {
    if (product) {
      setPrice(product.price)
      setShopeeStock(product.shopeeStock)
      setTiktokStock(product.tiktokStock)
    }
  }, [product])

  if (!product) return null

  const handleSave = () => {
    onSave({ ...product, price: Number(price), shopeeStock: Number(shopeeStock), tiktokStock: Number(tiktokStock) })
    toast.success('Đã lưu sản phẩm', `${product.name} đã được cập nhật.`)
    onClose()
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
          <div className="font-mono" style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 1 }}>{product.sku}</div>
        </div>
        <StatusBadge status={product.status} />
      </div>

      {/* Body */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto', maxHeight: 'calc(100vh - 130px)' }}>
        {/* Info row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div style={{ background: 'var(--color-surface-container-low)', borderRadius: 8, padding: '12px 14px' }}>
            <div style={{ fontSize: 11, color: 'var(--color-outline)', marginBottom: 4 }}>Danh mục</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)' }}>{product.category}</div>
          </div>
          <div style={{ background: 'var(--color-surface-container-low)', borderRadius: 8, padding: '12px 14px' }}>
            <div style={{ fontSize: 11, color: 'var(--color-outline)', marginBottom: 4 }}>Sàn bán</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {product.platforms.map(p => <PlatformBadge key={p} platform={p} size="sm" />)}
            </div>
          </div>
        </div>

        {/* Price */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: 8 }}>Giá bán</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Input
              value={price}
              onChange={e => setPrice(e.target.value)}
              suffix="đ"
              style={{ fontWeight: 600 }}
            />
            {product.comparePrice && (
              <span style={{ fontSize: 12, color: 'var(--color-outline)', textDecoration: 'line-through', whiteSpace: 'nowrap' }}>
                {product.comparePrice.toLocaleString('vi-VN')}đ
              </span>
            )}
          </div>
        </div>

        {/* Stock per platform */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: 10 }}>Tồn kho theo sàn</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 8, border: '1px solid var(--color-outline-variant)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PlatformBadge platform="shopee" size="sm" />
                <span style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>Shopee</span>
              </div>
              <Input
                type="number"
                value={shopeeStock}
                onChange={e => setShopeeStock(e.target.value)}
                min={0}
                style={{ width: 80, textAlign: 'right', fontWeight: 600 }}
                size="small"
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 8, border: '1px solid var(--color-outline-variant)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PlatformBadge platform="tiktok" size="sm" />
                <span style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>TikTok Shop</span>
              </div>
              <Input
                type="number"
                value={tiktokStock}
                onChange={e => setTiktokStock(e.target.value)}
                min={0}
                style={{ width: 80, textAlign: 'right', fontWeight: 600 }}
                size="small"
              />
            </div>
          </div>
          <div style={{ marginTop: 10, padding: '8px 14px', borderRadius: 8, background: 'var(--color-surface-container-low)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>Tổng tồn kho</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)' }}>
              {Number(shopeeStock) + Number(tiktokStock)}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
            <BarChart2 size={14} />
            Hiệu suất bán hàng
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { label: 'Đã bán (tháng)', value: Math.floor(Math.random() * 80) + 20 },
              { label: 'Doanh thu (tháng)', value: ((Math.random() * 50 + 10) * 1000000).toFixed(0) / 1000000 + 'M đ' },
            ].map(s => (
              <div key={s.label} style={{ background: 'var(--color-surface-container-low)', borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--color-outline)', marginBottom: 3 }}>{s.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-on-surface)' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 20px', borderTop: '1px solid var(--color-outline-variant)', background: 'var(--color-surface)', display: 'flex', gap: 10 }}>
        <Button style={{ flex: 1 }} icon={<ExternalLink size={14} />}>Xem trên sàn</Button>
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
          <div className="font-mono" style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 1 }}>{row.sku}</div>
        </div>
      </div>
    ),
  },
  ...(!isMobile ? [{
    title: 'Danh mục',
    dataIndex: 'category',
    render: v => <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>{v}</span>,
  }] : []),
  {
    title: 'Sàn',
    dataIndex: 'platforms',
    render: platforms => (
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {platforms.map(p => <PlatformBadge key={p} platform={p} size="sm" />)}
      </div>
    ),
  },
  ...(!isMobile ? [{
    title: 'Giá bán',
    dataIndex: 'price',
    align: 'right',
    render: (v, row) => (
      <div>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{v.toLocaleString('vi-VN')}đ</div>
        {row.comparePrice && (
          <div style={{ fontSize: 11, color: 'var(--color-outline)', textDecoration: 'line-through' }}>{row.comparePrice.toLocaleString('vi-VN')}đ</div>
        )}
      </div>
    ),
  }] : []),
  {
    title: 'Tồn kho',
    dataIndex: 'totalStock',
    align: 'right',
    render: v => <StockBadge value={v} />,
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    render: v => <StatusBadge status={v} />,
  },
  {
    title: '',
    key: 'actions',
    render: (_, row) => (
      <div className="row-actions" style={{ display: 'flex', gap: 6 }}>
        <button
          onClick={e => { e.stopPropagation(); onEdit(row) }}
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
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState(products)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Tất cả')
  const [platform, setPlatform] = useState('all')
  const [selected, setSelected] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  const filtered = data.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'Tất cả' || p.category === category
    const matchPlat = platform === 'all' || p.platforms.includes(platform)
    return matchSearch && matchCat && matchPlat
  })

  const handleEdit = (product) => {
    setSelected(product)
    setDrawerOpen(true)
  }

  const handleSave = (updated) => {
    setData(prev => prev.map(p => p.id === updated.id ? updated : p))
  }

  const columns = buildColumns(handleEdit, isMobile)

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: isMobile ? 14 : 20 }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 10 : 16 }}>
        {statsCards.map(card => {
          const Icon = card.icon
          return (
            <div key={card.label} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, padding: '16px 18px', boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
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
      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-outline-variant)', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--color-outline-variant)', gap: 10, flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
          <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: 0, flexWrap: 'wrap' }}>
            <Input
              prefix={<Search size={14} style={{ color: 'var(--color-outline)' }} />}
              placeholder={isMobile ? 'Tìm sản phẩm...' : 'Tìm tên sản phẩm, SKU...'}
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: isMobile ? '100%' : 240 }}
              allowClear
            />
            {!isMobile && (
              <>
                <Select
                  value={category}
                  onChange={setCategory}
                  options={productCategories.map(c => ({ value: c, label: c }))}
                  style={{ width: 160 }}
                  suffixIcon={<ChevronDown size={14} />}
                />
                <Select
                  value={platform}
                  onChange={setPlatform}
                  options={[
                    { value: 'all', label: 'Tất cả sàn' },
                    { value: 'shopee', label: 'Shopee' },
                    { value: 'tiktok', label: 'TikTok Shop' },
                  ]}
                  style={{ width: 140 }}
                  suffixIcon={<ChevronDown size={14} />}
                />
              </>
            )}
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
          <TableSkeleton rows={6} columns={isMobile ? 4 : 6} />
        ) : (
          <Table
            dataSource={filtered}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10, showTotal: total => `${total} sản phẩm`, style: { padding: '10px 16px' } }}
            size="middle"
            onRow={row => ({ onClick: () => handleEdit(row), style: { cursor: 'pointer' } })}
            locale={{ emptyText: 'Không tìm thấy sản phẩm' }}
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
