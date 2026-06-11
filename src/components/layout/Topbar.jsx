import { useState } from 'react'
import { Input, Badge, Dropdown } from 'antd'
import {
  Search, Bell, HelpCircle, Settings, LogOut,
  User, Moon, Sun, Menu, ChevronDown,
} from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useApp } from '../../store'

const pageTitles = {
  '/dashboard':   'Tổng quan',
  '/orders':      'Đơn hàng',
  '/inventory':   'Tồn kho',
  '/products':    'Sản phẩm',
  '/shipping':    'Vận chuyển',
  '/reports':     'Báo cáo',
  '/connections': 'Kết nối sàn',
  '/notifications': 'Thông báo',
  '/settings':    'Cài đặt',
}

function IconBtn({ onClick, children, active }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 36, height: 36, border: 'none', cursor: 'pointer', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--color-on-surface-variant)',
        background: active ? 'var(--color-surface-container)' : 'none',
        transition: 'background 150ms',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-surface-container-low)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = active ? 'var(--color-surface-container)' : 'none')}
    >
      {children}
    </button>
  )
}

function MenuItem({ icon: Icon, label, danger, onClick }) {
  const [hover, setHover] = useState(false)
  const fg = danger ? '#dc2626' : 'var(--color-on-surface)'
  const hoverBg = danger ? '#fef2f2' : 'var(--color-surface-container-low)'
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 10,
        padding: '9px 14px', border: 'none', textAlign: 'left',
        background: hover ? hoverBg : 'none',
        cursor: 'pointer', fontSize: 13, color: fg,
        transition: 'background 100ms',
      }}
    >
      <Icon size={15} color={danger ? '#dc2626' : 'var(--color-outline)'} />
      {label}
    </button>
  )
}

function AvatarDropdown({ user, onLogout }) {
  const [open, setOpen] = useState(false)

  const panel = (
    <div style={{
      background: 'var(--color-surface-container-lowest)',
      border: '1px solid var(--color-outline-variant)',
      borderRadius: 8,
      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
      minWidth: 210,
      overflow: 'hidden',
    }}>
      {/* User info */}
      <div style={{
        padding: '12px 14px',
        borderBottom: '1px solid var(--color-outline-variant)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
          background: 'var(--color-primary-fixed)',
          color: 'var(--color-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700,
          border: '1.5px solid var(--color-outline-variant)',
        }}>
          {user.initials}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-on-surface)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-outline)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user.email}
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div style={{ padding: '4px 0' }}>
        <MenuItem icon={User}     label="Hồ sơ"    onClick={() => setOpen(false)} />
        <MenuItem icon={Settings} label="Cài đặt"  onClick={() => setOpen(false)} />
      </div>

      <div style={{ height: 1, background: 'var(--color-outline-variant)' }} />

      <div style={{ padding: '4px 0' }}>
        <MenuItem icon={LogOut} label="Đăng xuất" danger onClick={() => { setOpen(false); onLogout?.() }} />
      </div>
    </div>
  )

  return (
    <Dropdown
      open={open}
      onOpenChange={setOpen}
      dropdownRender={() => panel}
      trigger={['click']}
      placement="bottomRight"
    >
      {/* Trigger: avatar + chevron */}
      <button
        style={{
          display: 'flex', alignItems: 'center', gap: 4,
          border: 'none', background: 'none', cursor: 'pointer',
          padding: '3px 4px 3px 6px', borderRadius: 20,
          transition: 'background 150ms', marginLeft: 2,
          outline: open ? '2px solid var(--color-primary)' : 'none',
          outlineOffset: 1,
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-surface-container-low)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'none' }}
      >
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'var(--color-primary-fixed)',
          color: 'var(--color-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 700,
          border: '1.5px solid var(--color-outline-variant)',
          flexShrink: 0,
        }}>
          {user.initials}
        </div>
        <ChevronDown
          size={13}
          color="var(--color-outline)"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 200ms' }}
        />
      </button>
    </Dropdown>
  )
}

export default function Topbar({ onMenuClick, isMobile, isTablet }) {
  const [search, setSearch] = useState('')
  const location = useLocation()
  const pageTitle = pageTitles[location.pathname] || 'Syncly Ops'
  const { isDark, toggleDark, user, logout } = useApp()

  return (
    <header
      style={{
        height: 'var(--topbar-height)',
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-outline-variant)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 var(--container-padding)',
        position: 'sticky', top: 0, zIndex: 50,
      }}
    >
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {isMobile && (
          <button
            onClick={onMenuClick}
            style={{
              width: 36, height: 36, border: 'none', background: 'none',
              cursor: 'pointer', borderRadius: 8, display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: 'var(--color-on-surface-variant)', marginLeft: -4,
            }}
          >
            <Menu size={20} />
          </button>
        )}

        <h2 style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: isMobile ? 16 : 18,
          fontWeight: 700,
          color: 'var(--color-primary)',
          margin: 0, whiteSpace: 'nowrap',
        }}>
          {pageTitle}
        </h2>

        {!isMobile && (
          <Input
            prefix={<Search size={15} color="var(--color-outline)" />}
            placeholder="Tìm đơn hàng, SKU, khách hàng..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: isTablet ? 200 : 280,
              background: 'var(--color-surface-container-lowest)',
              borderColor: 'var(--color-outline-variant)',
              fontSize: 13,
            }}
            size="small"
          />
        )}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        {!isMobile && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '4px 10px', background: '#dcfce7',
            borderRadius: 9999, marginRight: 6,
          }}>
            <span className="status-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#16a34a', display: 'block' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#166534' }}>Đã kết nối</span>
          </div>
        )}

        <IconBtn>
          <Badge count={3} size="small" offset={[-2, 2]}>
            <Bell size={18} />
          </Badge>
        </IconBtn>

        {!isMobile && (
          <>
            <IconBtn><HelpCircle size={18} /></IconBtn>
            <IconBtn><Settings size={18} /></IconBtn>
          </>
        )}

        <IconBtn onClick={toggleDark} active={isDark}>
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </IconBtn>

        <AvatarDropdown user={user} onLogout={logout} />
      </div>
    </header>
  )
}
