import { useState } from 'react'
import { RefreshCw, MoreVertical, CheckCircle, Plus, HelpCircle, ArrowRight, Clock, Unplug } from 'lucide-react'
import toast from '../../hooks/useToast'
import { connectedShops } from '../../data/mockData'

const addableShops = [
  { key: 'shopee', name: 'Shopee', desc: 'Kết nối thêm gian hàng Shopee mới', color: '#EE4D2D', available: true },
  { key: 'tiktok', name: 'TikTok Shop', desc: 'Tăng trưởng đơn hàng qua nội dung', color: '#000000', available: true },
  { key: 'lazada', name: 'Lazada', desc: 'Tính năng đang phát triển', color: '#0F146B', available: false },
  { key: 'tiki', name: 'Tiki', desc: 'Tính năng đang phát triển', color: '#1BA8FF', available: false },
]

function ShopCard({ shop }) {
  const [syncing, setSyncing] = useState(false)

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => {
      setSyncing(false)
      toast.success('Đồng bộ thành công', `${shop.name} đã được cập nhật.`)
    }, 2000)
  }

  const isShopee = shop.platform === 'shopee'
  const platformBg = isShopee ? '#EE4D2D' : '#000000'

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 12,
        padding: 20,
        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
        transition: 'box-shadow 150ms',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.06)')}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 48,
              height: 48,
              background: platformBg,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>
              {isShopee ? 'S' : 'T'}
            </span>
          </div>
          <div>
            <h4 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--color-on-surface)' }}>{shop.name}</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
              <span
                className="status-pulse"
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#16a34a', display: 'block' }}
              />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#16a34a', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Đang hoạt động
              </span>
            </div>
          </div>
        </div>
        <button
          style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, borderRadius: 4, display: 'flex', color: 'var(--color-outline)' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-container)'; e.currentTarget.style.color = 'var(--color-on-surface)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--color-outline)' }}
        >
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Sản phẩm', value: shop.products },
          { label: 'Đơn hàng (Tháng)', value: shop.ordersMonth.toLocaleString('vi-VN') },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'var(--color-surface-container-low)',
              border: '1px solid rgba(195,197,215,0.3)',
              borderRadius: 8,
              padding: '10px 12px',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-outline)', marginBottom: 4 }}>{stat.label}</div>
            <div className="font-mono" style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-on-surface)' }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          paddingTop: 16, borderTop: '1px solid var(--color-outline-variant)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--color-outline)' }}>
          <Clock size={14} />
          <span>Đồng bộ: {shop.lastSync}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            style={{ padding: '4px 12px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 700, color: '#dc2626', borderRadius: 4 }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(220,38,38,0.06)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
          >
            HỦY KẾT NỐI
          </button>
          <button
            onClick={handleSync}
            disabled={syncing}
            style={{
              padding: '4px 14px', border: 'none', background: 'var(--color-primary)', color: '#fff',
              borderRadius: 6, cursor: syncing ? 'not-allowed' : 'pointer',
              fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5,
              opacity: syncing ? 0.7 : 1,
            }}
          >
            <RefreshCw size={12} style={{ animation: syncing ? 'spin 1s linear infinite' : 'none' }} />
            {syncing ? 'ĐỒNG BỘ...' : 'ĐỒNG BỘ NGAY'}
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </button>
        </div>
      </div>
    </div>
  )
}

function AddShopCard({ shop }) {
  if (!shop.available) {
    return (
      <div
        style={{
          background: 'var(--color-surface-container-low)',
          border: '1px dashed var(--color-outline-variant)',
          borderRadius: 12,
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          opacity: 0.7,
        }}
      >
        <div style={{ width: 56, height: 56, background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12, filter: 'grayscale(100%)' }}>
          <span style={{ color: shop.color, fontWeight: 800, fontSize: 22 }}>{shop.name[0]}</span>
        </div>
        <h4 style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 600 }}>{shop.name}</h4>
        <div style={{ background: 'var(--color-surface-container-highest)', borderRadius: 4, padding: '2px 8px', fontSize: 10, fontWeight: 700, color: 'var(--color-outline)', marginBottom: 8 }}>
          SẮP RA MẮT
        </div>
        <p style={{ fontSize: 12, color: 'var(--color-outline)', margin: 0, fontStyle: 'italic' }}>{shop.desc}</p>
      </div>
    )
  }

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid var(--color-outline-variant)',
        borderRadius: 12,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 200ms',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,55,171,0.12)' }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-outline-variant)'; e.currentTarget.style.boxShadow = 'none' }}
      role="button"
      onClick={() => message.info(`Chức năng kết nối ${shop.name} đang được phát triển`)}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: `${shop.color}14`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 12,
          transition: 'transform 200ms',
        }}
      >
        <span style={{ color: shop.color, fontWeight: 800, fontSize: 22 }}>{shop.name[0]}</span>
      </div>
      <h4 style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 700 }}>{shop.name}</h4>
      <p style={{ fontSize: 12, color: 'var(--color-outline)', margin: '0 0 14px' }}>{shop.desc}</p>
      <button
        style={{
          width: '100%', padding: '7px 0',
          background: 'var(--color-surface-container)',
          border: 'none', borderRadius: 8, cursor: 'pointer',
          fontSize: 11, fontWeight: 700, color: 'var(--color-on-surface-variant)',
          transition: 'background 150ms, color 150ms',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-primary)'; e.currentTarget.style.color = '#fff' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-surface-container)'; e.currentTarget.style.color = 'var(--color-on-surface-variant)' }}
      >
        KẾT NỐI NGAY
      </button>
    </div>
  )
}

export default function Connections() {
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      {/* Page header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
        <div>
          <nav style={{ display: 'flex', gap: 6, fontSize: 12, color: 'var(--color-outline)', marginBottom: 6 }}>
            <span>Platform</span>
            <span>/</span>
            <span style={{ color: 'var(--color-primary)', fontWeight: 500 }}>Kết nối sàn</span>
          </nav>
          <h1 className="font-heading" style={{ fontSize: 26, fontWeight: 700, margin: '0 0 4px', color: 'var(--color-on-surface)' }}>
            Kết nối sàn
          </h1>
          <p style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', margin: 0 }}>
            Quản lý và đồng bộ hóa dữ liệu từ các sàn thương mại điện tử của bạn.
          </p>
        </div>
        <button
          style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px',
            background: '#fff', border: '1px solid var(--color-outline-variant)',
            borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500,
            color: 'var(--color-on-surface)', boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
            transition: 'background 150ms',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-surface-container-low)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = '#fff')}
        >
          <RefreshCw size={15} /> Đồng bộ tất cả
        </button>
      </div>

      {/* Connected shops */}
      <section style={{ marginBottom: 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <CheckCircle size={20} color="#16a34a" />
          <h3 className="font-heading" style={{ fontSize: 17, fontWeight: 600, margin: 0, color: 'var(--color-on-surface)' }}>
            Cửa hàng đã kết nối
          </h3>
          <span
            style={{
              background: 'var(--color-surface-container-highest)',
              borderRadius: 4, padding: '1px 8px',
              fontSize: 11, fontWeight: 700, color: 'var(--color-on-surface-variant)',
            }}
          >
            {connectedShops.length} CỬA HÀNG
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
          {connectedShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      </section>

      {/* Add new shop */}
      <section style={{ marginBottom: 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Plus size={20} color="var(--color-primary)" />
            <h3 className="font-heading" style={{ fontSize: 17, fontWeight: 600, margin: 0, color: 'var(--color-on-surface)' }}>
              Thêm shop mới
            </h3>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {addableShops.map((shop) => (
            <AddShopCard key={shop.key} shop={shop} />
          ))}
        </div>
      </section>

      {/* Help banner */}
      <div
        style={{
          background: 'rgba(15,76,219,0.06)',
          border: '1px solid rgba(15,76,219,0.15)',
          borderRadius: 12,
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(15,76,219,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <HelpCircle size={22} color="var(--color-primary)" />
          </div>
          <div>
            <h5 style={{ margin: '0 0 2px', fontSize: 14, fontWeight: 700, color: 'var(--color-primary)' }}>
              Bạn gặp khó khăn khi kết nối?
            </h5>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--color-on-surface-variant)' }}>
              Xem hướng dẫn chi tiết cách tích hợp API cho từng sàn thương mại điện tử.
            </p>
          </div>
        </div>
        <button
          style={{
            border: 'none', background: 'none', cursor: 'pointer',
            color: 'var(--color-primary)', fontWeight: 700, fontSize: 14,
            display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap',
          }}
        >
          Xem tài liệu <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
