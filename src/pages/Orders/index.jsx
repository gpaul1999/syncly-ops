import { useState, useMemo } from 'react'
import { Table, Drawer, Button, Input, Select } from 'antd'
import {
  Search, Filter, Download, Plus, Eye, Truck, MoreHorizontal,
  X, Copy, TrendingUp, Clock, CheckCircle, Timer, ExternalLink,
  SlidersHorizontal,
} from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import PlatformBadge from '../../components/ui/PlatformBadge'
import TableSkeleton from '../../components/ui/TableSkeleton'
import EmptyState from '../../components/ui/EmptyState'
import { useApp } from '../../store'
import { useOrders, useShops } from '../../services/hooks'
import { normalizeOrder, buildShopsMap } from '../../services/adapters'

const TAB_KEYS = [
  { key: 'all',       label: 'Tất cả'    },
  { key: 'pending',   label: 'Cần xử lý' },
  { key: 'shipping',  label: 'Đang giao' },
  { key: 'delivered', label: 'Đã giao'   },
  { key: 'cancelled', label: 'Đã hủy'    },
]

// Stats cards are populated from dashboard API via the Dashboard page
const statsCards = [
  { label: 'Tổng giá trị hôm nay', value: '—', delta: null, icon: TrendingUp, color: 'var(--color-primary)', deltaColor: '#16a34a' },
  { label: 'Đơn hàng mới',         value: '—', delta: null, icon: Clock,      color: 'var(--color-secondary)', deltaColor: '#d97706' },
  { label: 'Tỷ lệ hoàn thành',     value: '—', delta: null, icon: CheckCircle, color: 'var(--color-on-surface)', progress: null },
  { label: 'Thời gian xử lý TB',   value: '—', delta: null, icon: Timer,      color: 'var(--color-on-surface)', deltaColor: '#16a34a' },
]

const timelineSteps = [
  { key: 'placed', label: 'Đặt hàng' },
  { key: 'confirmed', label: 'Xác nhận' },
  { key: 'shipping', label: 'Đang giao' },
  { key: 'delivered', label: 'Đã giao' },
  { key: 'done', label: 'Hoàn tất' },
]

const statusToTimeline = {
  pending:   ['placed'],
  confirmed: ['placed', 'confirmed'],
  shipping:  ['placed', 'confirmed', 'shipping'],
  delivered: ['placed', 'confirmed', 'shipping', 'delivered', 'done'],
  cancelled: [],
  returning: ['placed', 'confirmed', 'shipping'],
}

const DEFAULT_FILTERS = { platform: 'all', status: 'all', dateFrom: null, dateTo: null, shop: 'all' }

const platformOptions = [
  { value: 'all',     label: 'Tất cả sàn' },
  { value: 'shopee',  label: 'Shopee' },
  { value: 'tiktok',  label: 'TikTok Shop' },
]
const statusOptions = [
  { value: 'all',       label: 'Tất cả trạng thái' },
  { value: 'pending',   label: 'Chờ xử lý' },
  { value: 'confirmed', label: 'Đã xác nhận' },
  { value: 'shipping',  label: 'Đang giao' },
  { value: 'delivered', label: 'Đã giao' },
  { value: 'cancelled', label: 'Đã hủy' },
]
const shopOptions = [
  { value: 'all',            label: 'Tất cả shop' },
  { value: 'shopee-hcm',     label: 'Shopee Mall - HCM' },
  { value: 'tiktok-official',label: 'TikTok Store Official' },
]

function FilterBar({ pending, onChange, onApply, onClear, isMobile }) {
  const colStyle = { flex: '1 1 150px', minWidth: isMobile ? '100%' : 140 }
  const labelStyle = {
    fontSize: 11, fontWeight: 700, display: 'block', marginBottom: 4,
    color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.05em',
  }
  const dateInput = {
    width: '100%', height: 28, padding: '0 8px', fontSize: 12,
    border: '1px solid var(--color-outline-variant)', borderRadius: 4, outline: 'none',
    color: 'var(--color-on-surface)', background: 'var(--color-surface-container-lowest)',
    fontFamily: 'inherit', cursor: 'pointer', transition: 'border-color 150ms',
  }

  return (
    <div style={{
      padding: isMobile ? '12px' : '12px 16px',
      borderBottom: '1px solid var(--color-outline-variant)',
      background: 'var(--color-surface-container-low)',
      display: 'flex', flexWrap: 'wrap', gap: isMobile ? 10 : 12, alignItems: 'flex-end',
    }}>

      {/* Sàn */}
      <div style={colStyle}>
        <label style={labelStyle}>Sàn</label>
        <Select
          value={pending.platform}
          options={platformOptions}
          onChange={(v) => onChange('platform', v)}
          style={{ width: '100%' }}
          size="small"
        />
      </div>

      {/* Trạng thái */}
      <div style={colStyle}>
        <label style={labelStyle}>Trạng thái</label>
        <Select
          value={pending.status}
          options={statusOptions}
          onChange={(v) => onChange('status', v)}
          style={{ width: '100%' }}
          size="small"
        />
      </div>

      {/* Ngày tạo */}
      <div style={{ ...colStyle, flex: '1 1 210px', minWidth: isMobile ? '100%' : 190 }}>
        <label style={labelStyle}>Ngày tạo</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <input
            type="date" value={pending.dateFrom || ''} style={dateInput}
            onChange={(e) => onChange('dateFrom', e.target.value || null)}
            onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary)' }}
            onBlur={(e)  => { e.target.style.borderColor = 'var(--color-outline-variant)' }}
          />
          <span style={{ fontSize: 11, color: 'var(--color-outline)', flexShrink: 0 }}>–</span>
          <input
            type="date" value={pending.dateTo || ''} style={dateInput}
            onChange={(e) => onChange('dateTo', e.target.value || null)}
            onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary)' }}
            onBlur={(e)  => { e.target.style.borderColor = 'var(--color-outline-variant)' }}
          />
        </div>
      </div>

      {/* Shop */}
      <div style={colStyle}>
        <label style={labelStyle}>Shop</label>
        <Select
          value={pending.shop}
          options={shopOptions}
          onChange={(v) => onChange('shop', v)}
          style={{ width: '100%' }}
          size="small"
        />
      </div>

      {/* Actions */}
      <div style={{
        display: 'flex', gap: 8, alignItems: 'flex-end',
        width: isMobile ? '100%' : 'auto',
        justifyContent: isMobile ? 'flex-end' : 'flex-start',
        paddingTop: isMobile ? 2 : 0,
      }}>
        <button
          onClick={onClear}
          style={{
            padding: '5px 12px', border: '1px solid var(--color-outline-variant)', borderRadius: 6,
            background: 'var(--color-surface-container-lowest)', cursor: 'pointer',
            fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)',
          }}
        >
          Xóa bộ lọc
        </button>
        <button
          onClick={onApply}
          style={{
            padding: '5px 16px', border: 'none', borderRadius: 6,
            background: 'var(--color-primary)', cursor: 'pointer',
            fontSize: 13, fontWeight: 600, color: '#fff',
          }}
        >
          Áp dụng
        </button>
      </div>
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <h4 style={{
      fontSize: 11, fontWeight: 700, margin: '0 0 12px',
      color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.06em',
    }}>
      {children}
    </h4>
  )
}

function CopyBtn({ value }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(value || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button
      onClick={handleCopy}
      title="Sao chép"
      style={{
        border: 'none', background: 'none', cursor: 'pointer', padding: 2,
        display: 'flex', flexShrink: 0, opacity: copied ? 1 : 0.5,
        color: copied ? 'var(--color-primary)' : 'var(--color-outline)',
        transition: 'opacity 150ms, color 150ms',
      }}
    >
      <Copy size={12} />
    </button>
  )
}

function OrderCard({ order, onClick }) {
  const dateStr = new Date(order.date).toLocaleString('vi-VN', {
    day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit',
  })
  return (
    <div
      onClick={onClick}
      style={{
        background: 'var(--color-surface-container-lowest)',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 10, padding: '12px 14px', cursor: 'pointer',
        transition: 'background 100ms',
      }}
      onTouchStart={(e) => { e.currentTarget.style.background = 'var(--color-surface-container-low)' }}
      onTouchEnd={(e)   => { e.currentTarget.style.background = 'var(--color-surface-container-lowest)' }}
    >
      {/* Row 1: ID + platform */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <span className="font-mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-primary)' }}>
          {order.id}
        </span>
        <PlatformBadge platform={order.platform} />
      </div>

      {/* Row 2: Customer */}
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)', marginBottom: 5 }}>
        {order.customer.name}
        <span style={{ fontSize: 12, color: 'var(--color-outline)', fontWeight: 400 }}>
          {' · '}{order.customer.phone}
        </span>
      </div>

      {/* Row 3: Product + total */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, gap: 8 }}>
        <span style={{
          fontSize: 12, color: 'var(--color-on-surface-variant)',
          flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {order.product}
        </span>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-on-surface)', flexShrink: 0 }}>
          {order.total.toLocaleString('vi-VN')}đ
        </span>
      </div>

      {/* Row 4: status + date */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <StatusBadge status={order.status} />
        <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>{dateStr}</span>
      </div>
    </div>
  )
}

function OrderDrawer({ open, order, onClose, isMobile }) {
  const [note, setNote] = useState('')

  useEffect(() => {
    setNote(order?.note || '')
  }, [order?.id])

  const completedSteps = order?.timeline || []
  const allDone = timelineSteps.every(s => completedSteps.includes(s.key))
  const lastStep = completedSteps[completedSteps.length - 1]

  const totalItems = order?.items?.reduce((s, i) => s + i.qty * i.price, 0) || 0
  const grandTotal = totalItems + (order?.shipping || 0) - (order?.discount || 0)

  const hasShipping = order?.carrier && order?.timeline?.includes('shipping')

  return (
    <Drawer
      open={open}
      onClose={onClose}
      width={isMobile ? '100%' : 480}
      placement="right"
      styles={{ body: { padding: 0 }, header: { display: 'none' } }}
      style={{ top: 0 }}
    >
      {/* ── Header ─────────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px', borderBottom: '1px solid var(--color-outline-variant)',
        background: 'var(--color-surface-container-lowest)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={onClose}
            style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: '50%', display: 'flex' }}
          >
            <X size={18} color="var(--color-on-surface-variant)" />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
              <span className="font-mono" style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-on-surface)' }}>
                {order?.id}
              </span>
              <PlatformBadge platform={order?.platform} />
            </div>
            <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>
              {order?.shop} · {order?.placedAt && new Date(order.placedAt).toLocaleString('vi-VN')}
            </span>
          </div>
        </div>
        <button style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: '50%', display: 'flex' }}>
          <MoreHorizontal size={18} color="var(--color-on-surface-variant)" />
        </button>
      </div>

      {/* ── Scrollable body ─────────────────────────────── */}
      <div style={{ overflowY: 'auto', height: 'calc(100vh - 136px)', padding: '20px' }}>

        {/* Timeline */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            {timelineSteps.map((step, i) => {
              const isInCompleted = completedSteps.includes(step.key)
              const isCurrent = step.key === lastStep && !allDone
              const isDone = isInCompleted && !isCurrent
              const nextStep = timelineSteps[i + 1]
              const lineActive = nextStep && completedSteps.includes(nextStep.key)

              return (
                <div
                  key={step.key}
                  style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}
                >
                  {/* Connector line */}
                  {i < timelineSteps.length - 1 && (
                    <div style={{
                      position: 'absolute', top: 11, left: '50%', right: '-50%', height: 2, zIndex: 0,
                      background: lineActive ? 'var(--color-primary)' : 'var(--color-outline-variant)',
                      transition: 'background 300ms',
                    }} />
                  )}

                  {/* Dot */}
                  <div
                    className={isCurrent ? 'timeline-step-current' : ''}
                    style={{
                      width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                      position: 'relative', zIndex: 1,
                      background: (isDone || isCurrent) ? 'var(--color-primary)' : 'transparent',
                      border: (isDone || isCurrent) ? 'none' : '2px solid var(--color-outline-variant)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'background 300ms, border 300ms',
                    }}
                  >
                    {isDone && <CheckCircle size={13} color="#fff" strokeWidth={2.5} />}
                    {isCurrent && <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff' }} />}
                  </div>

                  {/* Label */}
                  <span style={{
                    fontSize: 10, marginTop: 6, textAlign: 'center', lineHeight: 1.3,
                    fontWeight: (isDone || isCurrent) ? 600 : 400,
                    color: (isDone || isCurrent) ? 'var(--color-primary)' : 'var(--color-outline)',
                  }}>
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Customer info */}
        <section style={{ marginBottom: 16, background: 'var(--color-surface-container-low)', borderRadius: 8, padding: 16 }}>
          <SectionTitle>Thông tin khách hàng</SectionTitle>
          {[
            { label: 'Tên',     value: order?.customer?.name,    copyable: false },
            { label: 'SĐT',     value: order?.customer?.phone,   copyable: true  },
            { label: 'Địa chỉ', value: order?.customer?.address, copyable: true  },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: 'var(--color-outline)', minWidth: 60, flexShrink: 0, paddingTop: 1 }}>
                {row.label}
              </span>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 4, flex: 1, justifyContent: 'flex-end' }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)', textAlign: 'right' }}>
                  {row.value}
                </span>
                {row.copyable && <CopyBtn value={row.value} />}
              </div>
            </div>
          ))}
        </section>

        {/* Products */}
        <section style={{ marginBottom: 16 }}>
          <SectionTitle>Sản phẩm đặt mua</SectionTitle>
          <div style={{ border: '1px solid var(--color-outline-variant)', borderRadius: 6, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--color-surface-container-low)' }}>
                  {['Sản phẩm', 'SL', 'Đơn giá', 'T.tiền'].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: '8px 10px', fontSize: 11, fontWeight: 700,
                        color: 'var(--color-outline)', textTransform: 'uppercase',
                        textAlign: h === 'Sản phẩm' ? 'left' : 'right',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {order?.items?.map((item, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--color-outline-variant)' }}>
                    <td style={{ padding: '10px 10px', color: 'var(--color-on-surface)' }}>{item.name}</td>
                    <td style={{ padding: '10px 10px', textAlign: 'right', color: 'var(--color-outline)' }}>{item.qty}</td>
                    <td style={{ padding: '10px 10px', textAlign: 'right', color: 'var(--color-outline)' }}>
                      {item.price.toLocaleString('vi-VN')}đ
                    </td>
                    <td style={{ padding: '10px 10px', textAlign: 'right', fontWeight: 600 }}>
                      {(item.qty * item.price).toLocaleString('vi-VN')}đ
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ borderTop: '1px solid var(--color-outline-variant)', padding: '10px 10px 8px', fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', color: 'var(--color-outline)' }}>
                <span>Phí vận chuyển</span>
                <span>{(order?.shipping || 0).toLocaleString('vi-VN')}đ</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0', color: '#dc2626' }}>
                <span>Giảm giá</span>
                <span>−{(order?.discount || 0).toLocaleString('vi-VN')}đ</span>
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between', marginTop: 6,
                padding: '8px 0 2px', borderTop: '1px dashed var(--color-outline-variant)',
                fontWeight: 700, fontSize: 14,
              }}>
                <span>Tổng cộng</span>
                <span style={{ color: 'var(--color-primary)' }}>{grandTotal.toLocaleString('vi-VN')}đ</span>
              </div>
            </div>
          </div>
        </section>

        {/* Shipping */}
        {hasShipping && (
          <section style={{ marginBottom: 16, background: 'var(--color-surface-container-low)', borderRadius: 8, padding: 16 }}>
            <SectionTitle>Vận chuyển</SectionTitle>
            {[
              { label: 'Đơn vị',     value: order.carrier,        copyable: false },
              { label: 'Mã vận đơn', value: order.trackingCode,   copyable: true  },
              { label: 'Trạng thái', value: order.trackingStatus, copyable: false },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: 'var(--color-outline)', flexShrink: 0 }}>{row.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span className={row.label === 'Mã vận đơn' ? 'font-mono' : ''} style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>
                    {row.value}
                  </span>
                  {row.copyable && <CopyBtn value={row.value} />}
                </div>
              </div>
            ))}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                marginTop: 4, fontSize: 13, color: 'var(--color-primary)',
                fontWeight: 500, textDecoration: 'none',
              }}
            >
              Theo dõi đơn hàng <ExternalLink size={12} />
            </a>
          </section>
        )}

        {/* Internal note */}
        <section>
          <SectionTitle>Ghi chú nội bộ</SectionTitle>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Thêm ghi chú nội bộ..."
            style={{
              width: '100%', minHeight: 80, boxSizing: 'border-box',
              border: '1px solid var(--color-outline-variant)', borderRadius: 6,
              padding: '10px 12px', fontSize: 13, fontFamily: 'inherit',
              resize: 'vertical', outline: 'none',
              color: 'var(--color-on-surface)',
              background: 'var(--color-surface-container-low)',
              transition: 'border-color 150ms',
            }}
            onFocus={(e) => { e.target.style.borderColor = 'var(--color-primary)' }}
            onBlur={(e)  => { e.target.style.borderColor = 'var(--color-outline-variant)' }}
          />
          <p style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 4 }}>
            Không hiển thị với khách hàng
          </p>
        </section>
      </div>

      {/* ── Footer ─────────────────────────────────────── */}
      <div style={{
        padding: '12px 20px', borderTop: '1px solid var(--color-outline-variant)',
        display: 'flex', gap: 8, background: 'var(--color-surface-container-lowest)',
      }}>
        <Button
          type="primary"
          icon={<Truck size={14} />}
          style={{
            background: 'var(--color-primary)', borderColor: 'var(--color-primary)',
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}
        >
          Tạo vận đơn
        </Button>
        <Button style={{ flex: 1 }}>Đánh dấu đã xử lý</Button>
      </div>
    </Drawer>
  )
}

export default function Orders() {
  const { isMobile } = useApp()
  const [activeTab, setActiveTab] = useState('all')
  const [selectedRows, setSelectedRows] = useState([])
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [search, setSearch] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [pendingFilters, setPendingFilters] = useState(DEFAULT_FILTERS)

  // Build API params from active tab + filter bar
  const apiStatus = activeTab !== 'all'
    ? activeTab.toUpperCase()
    : filters.status !== 'all' ? filters.status.toUpperCase() : undefined
  const apiParams = {
    ...(apiStatus && { status: apiStatus }),
    ...(filters.dateFrom && { from: `${filters.dateFrom}T00:00:00Z` }),
    ...(filters.dateTo   && { to:   `${filters.dateTo}T23:59:59Z`   }),
    limit: 100,
  }

  const { data: ordersRes, isLoading: loading } = useOrders(apiParams)
  const { data: rawShops = [] } = useShops()

  const shopsMap = useMemo(() => buildShopsMap(rawShops), [rawShops])

  const allOrders = useMemo(
    () => (ordersRes?.data ?? []).map((o) => normalizeOrder(o, shopsMap)),
    [ordersRes, shopsMap],
  )

  const activeFilterCount = [
    filters.platform !== 'all',
    filters.status !== 'all',
    filters.dateFrom !== null,
    filters.dateTo !== null,
    filters.shop !== 'all',
  ].filter(Boolean).length

  const toggleFilters = () => {
    if (!showFilters) setPendingFilters({ ...filters })
    setShowFilters((v) => !v)
  }
  const handleFilterChange = (field, value) => setPendingFilters((p) => ({ ...p, [field]: value }))
  const applyFilters = () => { setFilters({ ...pendingFilters }); setShowFilters(false) }
  const clearFilters = () => { setFilters(DEFAULT_FILTERS); setPendingFilters(DEFAULT_FILTERS); setShowFilters(false) }

  const openOrder = (row) => {
    const timeline = statusToTimeline[row.status] ?? ['placed']
    setSelectedOrder({
      id:        row.id,
      platform:  row.platform,
      shop:      row.shopName,
      status:    row.status,
      placedAt:  row.date,
      note:      row.note || '',
      timeline,
      customer:  row.customer,
      items:     row.items ?? [],
      shipping:  0,
      discount:  0,
      carrier:        null,
      trackingCode:   null,
      trackingStatus: null,
    })
  }

  // Client-side search + platform filter (status/date filtered server-side)
  const filtered = allOrders.filter((o) => {
    if (search && !o.customer?.name?.toLowerCase().includes(search.toLowerCase()) && !String(o.id || '').includes(search)) return false
    if (filters.platform !== 'all' && o.platform !== filters.platform) return false
    return true
  })

  const columns = [
    {
      title: 'Mã đơn',
      dataIndex: 'id',
      key: 'id',
      width: 140,
      render: (val, record) => (
        <button
          onClick={() => openOrder(record)}
          style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
        >
          <span className="font-mono" style={{ color: 'var(--color-primary)', fontSize: 12, fontWeight: 500, textDecoration: 'underline' }}>
            {val}
          </span>
        </button>
      ),
    },
    {
      title: 'Sàn',
      dataIndex: 'platform',
      key: 'platform',
      width: 110,
      render: (val) => <PlatformBadge platform={val} />,
    },
    {
      title: 'Khách hàng',
      dataIndex: 'customer',
      key: 'customer',
      width: 180,
      render: (val) => (
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{val.name}</div>
          <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>{val.phone}</div>
        </div>
      ),
    },
    {
      title: 'Sản phẩm',
      dataIndex: 'product',
      key: 'product',
      ellipsis: true,
      render: (val) => (
        <span style={{ fontSize: 13, color: 'var(--color-on-surface-variant)' }}>{val}</span>
      ),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'total',
      key: 'total',
      width: 120,
      align: 'right',
      render: (val) => (
        <span style={{ fontWeight: 700, fontSize: 13 }}>{val.toLocaleString('vi-VN')}đ</span>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (val) => <StatusBadge status={val} />,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'date',
      key: 'date',
      width: 110,
      render: (val) => (
        <span style={{ fontSize: 11, color: 'var(--color-outline)' }}>
          {new Date(val).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
        </span>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 90,
      render: (_, record) => (
        <div className="row-actions" style={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
          <button
            onClick={() => openOrder(record)}
            style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: 4, display: 'flex', alignItems: 'center', color: 'var(--color-outline)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-container)'; e.currentTarget.style.color = 'var(--color-primary)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--color-outline)' }}
          >
            <Eye size={15} />
          </button>
          <button
            style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: 4, display: 'flex', alignItems: 'center', color: 'var(--color-outline)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-container)'; e.currentTarget.style.color = 'var(--color-primary)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--color-outline)' }}
          >
            <Truck size={15} />
          </button>
          <button
            style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: 4, display: 'flex', alignItems: 'center', color: 'var(--color-outline)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-container)'; e.currentTarget.style.color = 'var(--color-on-surface)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--color-outline)' }}
          >
            <MoreHorizontal size={15} />
          </button>
        </div>
      ),
    },
  ]

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 10 : 16, marginBottom: isMobile ? 14 : 24 }}>
        {statsCards.map((s) => {
          const Icon = s.icon
          return (
            <div
              key={s.label}
              style={{
                background: 'var(--color-surface-container-lowest)',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 8, padding: '16px 20px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>
                {s.label}
              </div>
              <div className="font-heading" style={{ fontSize: 24, fontWeight: 700, color: s.color, marginBottom: 4 }}>
                {s.value}
              </div>
              {s.delta && (
                <div style={{ fontSize: 11, fontWeight: 600, color: s.deltaColor || 'var(--color-outline)', display: 'flex', alignItems: 'center', gap: 3 }}>
                  {s.deltaColor === '#16a34a' && <TrendingUp size={11} />}
                  {s.delta}
                </div>
              )}
              {s.progress !== undefined && s.progress !== null && (
                <div style={{ marginTop: 8, height: 4, background: 'var(--color-surface-container-high)', borderRadius: 9999, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${s.progress}%`, background: '#16a34a', borderRadius: 9999 }} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Table card */}
      <div style={{
        background: 'var(--color-surface-container-lowest)',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 8, overflow: 'hidden',
        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
      }}>
        {/* Toolbar */}
        <div style={{
          padding: isMobile ? '10px 12px' : '12px 16px',
          borderBottom: '1px solid var(--color-outline-variant)',
          background: 'var(--color-surface-container-lowest)',
          display: 'flex', flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'stretch' : 'center',
          justifyContent: 'space-between', gap: isMobile ? 8 : 0,
        }}>
          {isMobile ? (
            /* Mobile toolbar: search full-width + icon buttons */
            <div style={{ display: 'flex', gap: 8 }}>
              <Input
                prefix={<Search size={14} color="var(--color-outline)" />}
                placeholder="Tìm mã đơn, khách hàng..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ flex: 1, fontSize: 13, borderColor: 'var(--color-outline-variant)' }}
                size="small"
              />
              <button
                onClick={toggleFilters}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 32, height: 32, flexShrink: 0, position: 'relative',
                  border: '1px solid var(--color-outline-variant)', borderRadius: 6,
                  background: activeFilterCount > 0 ? 'var(--color-primary)' : 'var(--color-surface-container-lowest)',
                  cursor: 'pointer',
                  color: activeFilterCount > 0 ? '#fff' : 'var(--color-on-surface-variant)',
                }}
              >
                <SlidersHorizontal size={15} />
                {activeFilterCount > 0 && (
                  <span style={{
                    position: 'absolute', top: -5, right: -5,
                    background: '#dc2626', color: '#fff', borderRadius: 9999,
                    fontSize: 9, fontWeight: 700, width: 15, height: 15,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px',
                height: 32, flexShrink: 0,
                background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: 6,
                cursor: 'pointer', fontSize: 13, fontWeight: 600,
              }}>
                <Plus size={15} /> Tạo đơn
              </button>
            </div>
          ) : (
            /* Desktop toolbar */
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Input
                  prefix={<Search size={14} color="var(--color-outline)" />}
                  placeholder="Tìm kiếm mã đơn, khách hàng..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ width: 260, fontSize: 13, borderColor: 'var(--color-outline-variant)' }}
                  size="small"
                />
                <button
                  onClick={toggleFilters}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px',
                    border: '1px solid var(--color-outline-variant)', borderRadius: 6,
                    background: activeFilterCount > 0 ? 'var(--color-primary)' : showFilters ? 'var(--color-surface-container)' : 'var(--color-surface-container-lowest)',
                    cursor: 'pointer', fontSize: 13, fontWeight: 500,
                    color: activeFilterCount > 0 ? '#fff' : 'var(--color-on-surface-variant)',
                    transition: 'background 150ms',
                  }}
                >
                  <Filter size={14} />
                  Bộ lọc
                  {activeFilterCount > 0 && (
                    <span style={{
                      background: 'rgba(255,255,255,0.25)', borderRadius: 9999,
                      fontSize: 11, fontWeight: 700, padding: '0 5px',
                      lineHeight: '16px', minWidth: 16,
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <div style={{ width: 1, height: 16, background: 'var(--color-outline-variant)' }} />
                <button style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px',
                  border: '1px solid var(--color-outline-variant)', borderRadius: 6,
                  background: 'var(--color-surface-container-lowest)', cursor: 'pointer', fontSize: 13, fontWeight: 500,
                  color: 'var(--color-on-surface-variant)',
                }}>
                  <Download size={14} /> Xuất file
                </button>
              </div>
              <button style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
                background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: 6,
                cursor: 'pointer', fontSize: 13, fontWeight: 600,
              }}>
                <Plus size={16} /> Tạo đơn mới
              </button>
            </>
          )}
        </div>

        {/* Filter bar (collapsible) */}
        {showFilters && (
          <FilterBar
            pending={pendingFilters}
            onChange={handleFilterChange}
            onApply={applyFilters}
            onClear={clearFilters}
            isMobile={isMobile}
          />
        )}

        {/* Status Tabs */}
        <div style={{
          display: 'flex', gap: 24, padding: '0 16px',
          borderBottom: '1px solid var(--color-outline-variant)', overflowX: 'auto',
        }}>
          {TAB_KEYS.map((tab) => (
            <button
              key={tab.key}
              className={`tab-btn${activeTab === tab.key ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Table (desktop) / Card list (mobile) */}
        {isMobile ? (
          <div style={{ padding: '10px 12px 4px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} style={{
                    height: 104, borderRadius: 10,
                    background: 'var(--color-surface-container)',
                    animation: 'shimmer 1.4s ease infinite',
                  }} />
                ))
              : filtered.length > 0
                ? filtered.map((order) => (
                    <OrderCard key={order.id} order={order} onClick={() => openOrder(order)} />
                  ))
                : (
                  <EmptyState compact title="Không có đơn hàng nào" description="Thử thay đổi bộ lọc hoặc tab trạng thái" />
                )
            }
          </div>
        ) : (
          <>
            {loading && <TableSkeleton rows={8} columns={6} />}
            <Table
              dataSource={filtered}
              columns={columns}
              rowKey="_id"
              rowSelection={{ selectedRowKeys: selectedRows, onChange: setSelectedRows }}
              onRow={(record) => ({ onClick: () => openOrder(record), style: { cursor: 'pointer' } })}
              size="small"
              pagination={{
                pageSize: 20, showSizeChanger: true,
                pageSizeOptions: ['20', '50', '100'],
                showTotal: (total, range) => (
                  <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>
                    Hiển thị {range[0]}–{range[1]} của {total} đơn hàng
                  </span>
                ),
                style: { padding: '8px 16px', borderTop: '1px solid var(--color-outline-variant)', margin: 0 },
              }}
              style={{ fontSize: 13, display: loading ? 'none' : undefined }}
              locale={{ emptyText: <EmptyState compact title="Không có đơn hàng nào" description="Thử thay đổi bộ lọc hoặc tab trạng thái" /> }}
            />
          </>
        )}
      </div>

      {/* Bulk action bar — desktop only */}
      {!isMobile && selectedRows.length > 0 && (
        <div style={{
          position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          background: 'var(--color-primary)', color: '#fff',
          borderRadius: 8, padding: '10px 20px', boxShadow: '0 8px 24px rgba(0,55,171,0.3)',
          display: 'flex', alignItems: 'center', gap: 16, zIndex: 200,
          fontSize: 13, fontWeight: 500,
        }}>
          <span>Đã chọn {selectedRows.length} đơn</span>
          <button style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: 6, padding: '4px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Truck size={14} /> Tạo vận đơn
          </button>
          <button style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: 6, padding: '4px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download size={14} /> Xuất
          </button>
          <button
            onClick={() => setSelectedRows([])}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', display: 'flex', padding: 4 }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      <OrderDrawer
        open={!!selectedOrder}
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        isMobile={isMobile}
      />
    </div>
  )
}
