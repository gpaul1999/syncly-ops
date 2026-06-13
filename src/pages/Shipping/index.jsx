import { useState, useMemo } from 'react'
import { Table, Input, Button } from 'antd'
import { useApp } from '../../store'
import {
  Search, Plus, Printer, ExternalLink,
  Truck, PackageCheck, PackageX, TrendingUp,
} from 'lucide-react'
import { shipmentStatusConfig, carriers } from '../../data/mockData'
import PlatformBadge from '../../components/ui/PlatformBadge'
import CreateShipmentModal from '../../components/CreateShipmentModal'
import TableSkeleton from '../../components/ui/TableSkeleton'
import EmptyState from '../../components/ui/EmptyState'
import { useShipments } from '../../services/hooks'
import { normalizeShipment } from '../../services/adapters'


function CarrierBadge({ code }) {
  const info = carriers[code]
  if (!info) return <span>{code}</span>
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '2px 8px',
        borderRadius: 6,
        background: info.bg,
        color: info.color,
        fontSize: 12,
        fontWeight: 700,
        border: `1px solid ${info.color}30`,
      }}
    >
      {info.logo} {info.code}
    </span>
  )
}

function ShipmentStatusBadge({ status }) {
  const cfg = shipmentStatusConfig[status] || { label: status, bg: '#f3f4f6', color: '#374151' }
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: 999,
        background: cfg.bg,
        color: cfg.color,
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {cfg.label}
    </span>
  )
}

const columns = [
  {
    title: 'Mã vận đơn',
    dataIndex: 'id',
    render: (_, row) => (
      <div>
        <div className="font-mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-primary)' }}>
          {row.trackingCode}
        </div>
        <div style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 1 }}>{row.id}</div>
      </div>
    ),
  },
  {
    title: 'Đơn hàng',
    dataIndex: 'orderId',
    render: (id, row) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span className="font-mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)' }}>
          {id}
        </span>
        <PlatformBadge platform={row.platform} size="sm" />
      </div>
    ),
  },
  {
    title: 'Khách hàng',
    dataIndex: 'customer',
    render: (c) => (
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>{c.name}</div>
        <div style={{ fontSize: 11, color: 'var(--color-outline)' }}>{c.phone}</div>
      </div>
    ),
  },
  {
    title: 'Carrier',
    dataIndex: 'carrier',
    render: (v) => <CarrierBadge code={v} />,
  },
  {
    title: 'COD',
    dataIndex: 'cod',
    align: 'right',
    render: (v) =>
      v > 0 ? (
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)' }}>
          {v.toLocaleString('vi-VN')}đ
        </span>
      ) : (
        <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>Không thu hộ</span>
      ),
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    render: (v) => <ShipmentStatusBadge status={v} />,
  },
  {
    title: 'Ngày tạo',
    dataIndex: 'createdAt',
    render: (v) => (
      <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>
        {new Date(v).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
      </span>
    ),
  },
  {
    title: '',
    key: 'actions',
    render: (_, row) => (
      <div style={{ display: 'flex', gap: 6, opacity: 0 }} className="row-actions">
        <button
          title="In vận đơn"
          style={{
            border: '1px solid var(--color-outline-variant)',
            background: 'var(--color-surface)',
            borderRadius: 6,
            padding: '4px 8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 12,
            color: 'var(--color-on-surface-variant)',
          }}
        >
          <Printer size={13} />
          In
        </button>
        <button
          title="Tra cứu vận đơn"
          style={{
            border: '1px solid var(--color-outline-variant)',
            background: 'var(--color-surface)',
            borderRadius: 6,
            padding: '4px 8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 12,
            color: 'var(--color-primary)',
          }}
        >
          <ExternalLink size={13} />
          Track
        </button>
      </div>
    ),
  },
]

export default function Shipping() {
  const [activeTab, setActiveTab]   = useState('all')
  const [search, setSearch]         = useState('')
  const [modalOpen, setModalOpen]   = useState(false)
  const { isMobile } = useApp()

  const { data: rawShipments = [], isLoading: loading } = useShipments()

  const allShipments = useMemo(
    () => rawShipments.map(normalizeShipment),
    [rawShipments],
  )

  const tabs = useMemo(() => [
    { key: 'all',            label: 'Tất cả',         count: allShipments.length },
    { key: 'in_transit',     label: 'Đang giao',       count: allShipments.filter((s) => s.status === 'in_transit').length },
    { key: 'waiting_pickup', label: 'Chờ lấy hàng',   count: allShipments.filter((s) => s.status === 'waiting_pickup').length },
    { key: 'delivered',      label: 'Đã giao',         count: allShipments.filter((s) => s.status === 'delivered').length },
    { key: 'failed',         label: 'Giao thất bại',   count: allShipments.filter((s) => s.status === 'failed').length },
  ], [allShipments])

  const statsCards = useMemo(() => [
    { label: 'Tổng vận đơn',       value: allShipments.length,                                               suffix: 'vận đơn', icon: Truck,        color: 'var(--color-primary)', bg: 'rgba(0,55,171,0.08)', delta: '', deltaColor: '#16a34a' },
    { label: 'Đang giao',           value: allShipments.filter((s) => s.status === 'in_transit').length,     suffix: 'vận đơn', icon: TrendingUp,   color: '#5B21B6',              bg: '#EDE9FE',             delta: '', deltaColor: '#5B21B6'  },
    { label: 'Đã giao thành công',  value: allShipments.filter((s) => s.status === 'delivered').length,     suffix: 'vận đơn', icon: PackageCheck, color: '#166534',              bg: '#DCFCE7',             delta: '', deltaColor: '#166534'  },
    { label: 'Giao thất bại',       value: allShipments.filter((s) => s.status === 'failed').length,        suffix: 'vận đơn', icon: PackageX,     color: '#991B1B',              bg: '#FEE2E2',             delta: 'Cần xử lý lại',    deltaColor: '#991B1B'  },
  ], [allShipments])

  const filtered = useMemo(
    () => allShipments.filter((s) => {
      const matchTab    = activeTab === 'all' || s.status === activeTab
      const matchSearch = !search ||
        s.trackingCode.toLowerCase().includes(search.toLowerCase()) ||
        String(s.orderId || '').toLowerCase().includes(search.toLowerCase())
      return matchTab && matchSearch
    }),
    [allShipments, activeTab, search],
  )

  return (
    <div style={{ padding: 24 }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: isMobile ? 10 : 16, marginBottom: isMobile ? 14 : 24 }}>
        {statsCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-outline-variant)',
                borderRadius: 12,
                padding: '18px 20px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 1px 3px rgba(0,0,0,.06)',
                transition: 'box-shadow .15s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--color-outline)', marginBottom: 4 }}>{card.label}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontSize: 28, fontWeight: 700, color: 'var(--color-on-surface)', lineHeight: 1.2 }}>
                      {card.value}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--color-outline)' }}>{card.suffix}</span>
                  </div>
                </div>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: card.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={18} color={card.color} />
                </div>
              </div>
              <div style={{ fontSize: 12, color: card.deltaColor, marginTop: 10, fontWeight: 600 }}>
                {card.delta}
              </div>
            </div>
          )
        })}
      </div>

      {/* Table card */}
      <div
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-outline-variant)',
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,.06)',
        }}
      >
        {/* Toolbar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '1px solid var(--color-outline-variant)',
            gap: 10,
            flexWrap: isMobile ? 'wrap' : 'nowrap',
          }}
        >
          <Input
            prefix={<Search size={14} style={{ color: 'var(--color-outline)' }} />}
            placeholder={isMobile ? 'Tìm vận đơn...' : 'Tìm mã vận đơn, đơn hàng, khách hàng...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: isMobile ? '100%' : 340, minWidth: 0 }}
            allowClear
          />
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            {!isMobile && <Button icon={<Printer size={14} />}>In hàng loạt</Button>}
            <Button type="primary" icon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
              Tạo vận đơn
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: 0,
            borderBottom: '1px solid var(--color-outline-variant)',
            padding: '0 20px',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '12px 16px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: activeTab === tab.key ? 700 : 500,
                color: activeTab === tab.key ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                borderBottom: activeTab === tab.key ? '2px solid var(--color-primary)' : '2px solid transparent',
                transition: 'all .12s',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {tab.label}
              <span
                style={{
                  fontSize: 11,
                  background: activeTab === tab.key ? 'var(--color-primary)' : 'var(--color-surface-container)',
                  color: activeTab === tab.key ? '#fff' : 'var(--color-on-surface-variant)',
                  borderRadius: 999,
                  padding: '1px 6px',
                  fontWeight: 600,
                }}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Table */}
        <style>{`
          .shipment-table .ant-table-row:hover .row-actions { opacity: 1 !important; }
        `}</style>
        {loading ? <TableSkeleton rows={7} columns={isMobile ? 4 : 6} /> : null}
        <Table
          className="shipment-table"
          dataSource={filtered}
          columns={columns}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showTotal: (total) => `${total} vận đơn`,
            style: { padding: '12px 20px' },
          }}
          size="middle"
          style={{ fontSize: 13, display: loading ? 'none' : undefined }}
          locale={{ emptyText: <EmptyState compact icon={Truck} title="Không có vận đơn nào" description="Tạo vận đơn mới để bắt đầu theo dõi" /> }}
        />
      </div>

      <CreateShipmentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={() => setModalOpen(false)}
      />
    </div>
  )
}
