import { useState } from 'react'
import { Modal, Steps, Button, Input, InputNumber, Checkbox, Tag } from 'antd'
import toast from '../hooks/useToast'
import {
  Search,
  Package,
  Truck,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'
import { orders, carriers } from '../data/mockData'
import PlatformBadge from './ui/PlatformBadge'

const eligibleOrders = orders.filter((o) => o.status === 'confirmed' || o.status === 'pending')

const CarrierCard = ({ carrier, selected, onSelect }) => {
  const info = carriers[carrier]
  return (
    <div
      onClick={() => onSelect(carrier)}
      style={{
        border: `2px solid ${selected ? info.color : 'var(--color-outline-variant)'}`,
        borderRadius: 10,
        padding: '16px 20px',
        cursor: 'pointer',
        background: selected ? info.bg : 'var(--color-surface)',
        transition: 'all 0.15s',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 24 }}>{info.logo}</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: info.color }}>{info.code}</div>
            <div style={{ fontSize: 12, color: 'var(--color-outline)', marginTop: 1 }}>{info.name}</div>
          </div>
        </div>
        {selected && <CheckCircle size={18} color={info.color} />}
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 4 }}>
        <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
          <span style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>
            {info.baseFee.toLocaleString('vi-VN')}đ
          </span>
          <span style={{ marginLeft: 4 }}>phí cơ bản</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
          Giao <span style={{ fontWeight: 600, color: info.color }}>{info.estDelivery}</span>
        </div>
      </div>
    </div>
  )
}

export default function CreateShipmentModal({ open, onClose, onCreated }) {
  const [step, setStep] = useState(0)
  const [search, setSearch] = useState('')
  const [selectedOrders, setSelectedOrders] = useState([])
  const [selectedCarrier, setSelectedCarrier] = useState(null)
  const [cod, setCod] = useState(null)
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(false)

  const filtered = eligibleOrders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customer.name.toLowerCase().includes(search.toLowerCase())
  )

  const toggleOrder = (id) => {
    setSelectedOrders((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const handleNext = () => {
    if (step === 0 && selectedOrders.length === 0) {
      toast.warning('Chưa chọn đơn', 'Vui lòng chọn ít nhất 1 đơn hàng.')
      return
    }
    setStep(1)
  }

  const handleBack = () => setStep(0)

  const handleSubmit = async () => {
    if (!selectedCarrier) {
      toast.warning('Chưa chọn đơn vị', 'Vui lòng chọn đơn vị vận chuyển.')
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    toast.success('Tạo vận đơn thành công', `${selectedOrders.length} vận đơn đã được tạo qua ${selectedCarrier}.`)
    handleReset()
    onCreated?.()
  }

  const handleReset = () => {
    setStep(0)
    setSearch('')
    setSelectedOrders([])
    setSelectedCarrier(null)
    setCod(null)
    setNote('')
    onClose()
  }

  const selectedTotal = selectedOrders.reduce((sum, id) => {
    const order = eligibleOrders.find((o) => o.id === id)
    return sum + (order?.total || 0)
  }, 0)

  return (
    <Modal
      open={open}
      onCancel={handleReset}
      width={600}
      footer={null}
      title={null}
      styles={{ body: { padding: 0 } }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px 24px 16px',
          borderBottom: '1px solid var(--color-outline-variant)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Truck size={20} color="var(--color-primary)" />
          <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-on-surface)' }}>
            Tạo vận đơn
          </span>
        </div>
        <Steps
          current={step}
          size="small"
          items={[
            { title: 'Chọn đơn hàng', icon: <Package size={14} /> },
            { title: 'Chọn đơn vị vận chuyển', icon: <Truck size={14} /> },
          ]}
        />
      </div>

      {/* Body */}
      <div style={{ padding: '20px 24px', minHeight: 340, maxHeight: 480, overflowY: 'auto' }}>
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Input
              prefix={<Search size={14} />}
              placeholder="Tìm mã đơn, tên khách..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
            />
            {selectedOrders.length > 0 && (
              <div
                style={{
                  background: 'var(--color-surface-container-low)',
                  borderRadius: 8,
                  padding: '8px 14px',
                  fontSize: 13,
                  color: 'var(--color-primary)',
                  fontWeight: 600,
                }}
              >
                Đã chọn {selectedOrders.length} đơn · tổng {selectedTotal.toLocaleString('vi-VN')}đ
              </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--color-outline)', fontSize: 13 }}>
                  Không có đơn hàng phù hợp
                </div>
              )}
              {filtered.map((order) => (
                <div
                  key={order.id}
                  onClick={() => toggleOrder(order.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 14px',
                    borderRadius: 8,
                    border: `1px solid ${selectedOrders.includes(order.id) ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`,
                    background: selectedOrders.includes(order.id)
                      ? 'rgba(0,55,171,0.04)'
                      : 'var(--color-surface)',
                    cursor: 'pointer',
                    transition: 'all 0.12s',
                  }}
                >
                  <Checkbox
                    checked={selectedOrders.includes(order.id)}
                    onChange={() => {}}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        className="font-mono"
                        style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-primary)' }}
                      >
                        {order.id}
                      </span>
                      <PlatformBadge platform={order.platform} size="sm" />
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-outline)', marginTop: 2, display: 'flex', gap: 10 }}>
                      <span>{order.customer.name}</span>
                      <span>·</span>
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          maxWidth: 200,
                        }}
                      >
                        {order.product}
                      </span>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)', whiteSpace: 'nowrap' }}>
                    {order.total.toLocaleString('vi-VN')}đ
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: 10 }}>
                Đơn vị vận chuyển
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {Object.keys(carriers).map((key) => (
                  <CarrierCard
                    key={key}
                    carrier={key}
                    selected={selectedCarrier === key}
                    onSelect={setSelectedCarrier}
                  />
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)', marginBottom: 6 }}>
                  Thu hộ (COD)
                </div>
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder={`${selectedTotal.toLocaleString('vi-VN')}đ`}
                  value={cod}
                  onChange={setCod}
                  formatter={(v) => v ? `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : ''}
                  parser={(v) => v?.replace(/\./g, '')}
                  suffix="đ"
                  min={0}
                />
                <div style={{ fontSize: 11, color: 'var(--color-outline)', marginTop: 4 }}>
                  Để trống = không thu hộ
                </div>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)', marginBottom: 6 }}>
                  Ghi chú giao hàng
                </div>
                <Input
                  placeholder="VD: Gọi trước khi giao..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
            </div>

            <div
              style={{
                background: 'var(--color-surface-container-low)',
                borderRadius: 8,
                padding: '12px 16px',
                fontSize: 13,
              }}
            >
              <div style={{ fontWeight: 600, color: 'var(--color-on-surface)', marginBottom: 6 }}>
                Tóm tắt
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, color: 'var(--color-on-surface-variant)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Số vận đơn</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>
                    {selectedOrders.length} vận đơn
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Đơn vị vận chuyển</span>
                  <span style={{ fontWeight: 600, color: selectedCarrier ? carriers[selectedCarrier].color : 'var(--color-outline)' }}>
                    {selectedCarrier ? carriers[selectedCarrier].name : 'Chưa chọn'}
                  </span>
                </div>
                {selectedCarrier && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Tổng phí vận chuyển (ước tính)</span>
                    <span style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>
                      {(carriers[selectedCarrier].baseFee * selectedOrders.length).toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 24px',
          borderTop: '1px solid var(--color-outline-variant)',
          background: 'var(--color-surface-container-lowest)',
        }}
      >
        <Button onClick={step === 0 ? handleReset : handleBack} icon={step === 1 ? <ChevronLeft size={14} /> : null}>
          {step === 0 ? 'Hủy' : 'Quay lại'}
        </Button>
        <Button
          type="primary"
          onClick={step === 0 ? handleNext : handleSubmit}
          loading={loading}
          icon={step === 0 ? <ChevronRight size={14} /> : <Truck size={14} />}
          iconPosition="end"
          disabled={step === 0 ? selectedOrders.length === 0 : false}
        >
          {step === 0 ? 'Tiếp theo' : 'Tạo vận đơn'}
        </Button>
      </div>
    </Modal>
  )
}
