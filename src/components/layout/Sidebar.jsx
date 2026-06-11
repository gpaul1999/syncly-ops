import { NavLink } from 'react-router-dom'
import { Tooltip } from 'antd'
import {
  LayoutDashboard, ShoppingCart, Package, Tag, Truck, BarChart2,
  Plug, Bell, Settings, HeadphonesIcon, User, RefreshCw, X,
  ChevronLeft, ChevronRight,
} from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Tổng quan' },
  { to: '/orders', icon: ShoppingCart, label: 'Đơn hàng', badge: 23 },
  { to: '/inventory', icon: Package, label: 'Tồn kho', badgeWarn: true },
  { to: '/products', icon: Tag, label: 'Sản phẩm' },
  { to: '/shipping', icon: Truck, label: 'Vận chuyển' },
  { to: '/reports', icon: BarChart2, label: 'Báo cáo' },
]

const bottomItems = [
  { to: '/connections', icon: Plug, label: 'Kết nối sàn' },
  { to: '/notifications', icon: Bell, label: 'Thông báo' },
  { to: '/settings', icon: Settings, label: 'Cài đặt' },
]

function NavItem({ to, icon: Icon, label, badge, badgeWarn, collapsed }) {
  const inner = (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-item${isActive ? ' active' : ''}${collapsed ? ' nav-item--collapsed' : ''}`
      }
    >
      <span style={{ position: 'relative', display: 'flex', flexShrink: 0 }}>
        <Icon size={18} strokeWidth={1.8} />
        {/* Dot badge in collapsed mode */}
        {collapsed && badge && (
          <span
            style={{
              position: 'absolute',
              top: -3,
              right: -3,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#dc2626',
              border: '1.5px solid var(--color-surface)',
            }}
          />
        )}
        {collapsed && badgeWarn && (
          <span
            style={{
              position: 'absolute',
              top: -3,
              right: -3,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#d97706',
              border: '1.5px solid var(--color-surface)',
            }}
          />
        )}
      </span>

      {/* Labels and text badges — hidden when collapsed */}
      {!collapsed && (
        <>
          <span style={{ flex: 1 }}>{label}</span>
          {badge && (
            <span
              style={{
                background: '#dc2626', color: '#fff', borderRadius: 9999,
                fontSize: 10, fontWeight: 700, padding: '1px 6px',
                minWidth: 20, textAlign: 'center',
              }}
            >
              {badge}
            </span>
          )}
          {badgeWarn && (
            <span
              style={{
                background: '#FEF3C7', color: '#92400E', borderRadius: 9999,
                fontSize: 10, fontWeight: 700, padding: '1px 6px',
              }}
            >
              12
            </span>
          )}
        </>
      )}
    </NavLink>
  )

  if (collapsed) {
    return (
      <Tooltip title={label} placement="right" mouseEnterDelay={0.1}>
        {inner}
      </Tooltip>
    )
  }
  return inner
}

export default function Sidebar({ collapsed, isMobile, mobileOpen, onMobileClose, onToggle, showToggle }) {
  const width = collapsed ? 56 : 240

  // Mobile: full-width slide-in drawer
  const mobileStyle = isMobile
    ? {
        width: 240,
        transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 220ms cubic-bezier(.4,0,.2,1)',
        zIndex: 100,
        boxShadow: mobileOpen ? '4px 0 24px rgba(0,0,0,.18)' : 'none',
      }
    : {
        width,
        transform: 'none',
        transition: 'width 200ms ease',
        zIndex: 100,
      }

  return (
    <aside
      style={{
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        background: 'var(--color-surface)',
        borderRight: '1px solid var(--color-outline-variant)',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: 16,
        paddingBottom: 16,
        overflow: 'hidden',
        ...mobileStyle,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: collapsed ? '0 0 0 0' : '0 24px',
          marginBottom: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'flex-start',
          gap: 10,
          position: 'relative',
        }}
      >
        <div
          style={{
            width: 32, height: 32, background: 'var(--color-primary)',
            borderRadius: 8, display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexShrink: 0,
          }}
        >
          <RefreshCw size={18} color="#fff" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, fontWeight: 700, color: 'var(--color-on-surface)', lineHeight: 1.2 }}>
              Syncly Ops
            </div>
            <div style={{ fontSize: 10, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
              Enterprise Tier
            </div>
          </div>
        )}

        {/* Close button on mobile */}
        {isMobile && !collapsed && (
          <button
            onClick={onMobileClose}
            style={{
              position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
              border: 'none', background: 'none', cursor: 'pointer', padding: 4,
              borderRadius: '50%', display: 'flex', color: 'var(--color-on-surface-variant)',
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Main nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {navItems.map((item) => (
          <NavItem key={item.to} {...item} collapsed={collapsed} />
        ))}

        <div style={{ margin: '12px 12px 12px 0', borderTop: '1px solid var(--color-outline-variant)' }} />

        {!collapsed && (
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 16px 8px' }}>
            Quản lý
          </div>
        )}
        {collapsed && <div style={{ height: 8 }} />}

        {bottomItems.map((item) => (
          <NavItem key={item.to} {...item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Desktop toggle button */}
      {showToggle && (
        <div style={{ padding: collapsed ? '4px 6px' : '4px 12px 4px 0' }}>
          <button
            onClick={onToggle}
            title={collapsed ? 'Mở rộng' : 'Thu gọn'}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              width: '100%', border: 'none', background: 'none', cursor: 'pointer',
              padding: collapsed ? '7px 0' : '7px 12px',
              borderRadius: collapsed ? 8 : '0 6px 6px 0',
              color: 'var(--color-outline)',
              justifyContent: collapsed ? 'center' : 'flex-start',
              transition: 'background 120ms, color 120ms',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-surface-container)'
              e.currentTarget.style.color = 'var(--color-on-surface-variant)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none'
              e.currentTarget.style.color = 'var(--color-outline)'
            }}
          >
            {collapsed
              ? <ChevronRight size={16} strokeWidth={2} />
              : (
                <>
                  <ChevronLeft size={16} strokeWidth={2} />
                  <span style={{ fontSize: 13, fontWeight: 500 }}>Thu gọn</span>
                </>
              )
            }
          </button>
        </div>
      )}

      {/* User area */}
      <div style={{ borderTop: '1px solid var(--color-outline-variant)', paddingTop: 12, marginTop: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <NavItem to="/support" icon={HeadphonesIcon} label="Hỗ trợ" collapsed={collapsed} />
        <NavItem to="/account" icon={User} label="Tài khoản" collapsed={collapsed} />
      </div>
    </aside>
  )
}
