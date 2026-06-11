import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import BottomNav from './BottomNav'
import useBreakpoint from '../../hooks/useBreakpoint'

export default function AppShell() {
  const { isMobile, isTablet } = useBreakpoint()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopCollapsed, setDesktopCollapsed] = useState(
    () => localStorage.getItem('syncly-sidebar') === 'collapsed'
  )

  // Tablet always collapses; desktop respects manual toggle
  const collapsed = isMobile ? false : isTablet ? true : desktopCollapsed
  const sidebarWidth = isMobile ? 0 : collapsed ? 56 : 240

  const handleToggle = () => {
    const next = !desktopCollapsed
    setDesktopCollapsed(next)
    localStorage.setItem('syncly-sidebar', next ? 'collapsed' : 'expanded')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        collapsed={collapsed}
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        onToggle={handleToggle}
        showToggle={!isMobile && !isTablet}
      />

      {/* Mobile backdrop */}
      {isMobile && mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.45)', zIndex: 99,
            backdropFilter: 'blur(2px)',
          }}
        />
      )}

      <div
        style={{
          marginLeft: sidebarWidth,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          transition: 'margin-left 200ms ease',
          minWidth: 0,
        }}
      >
        <Topbar onMenuClick={() => setMobileOpen(true)} isMobile={isMobile} isTablet={isTablet} />
        <main
          style={{
            flex: 1,
            background: 'var(--color-surface)',
            paddingBottom: isMobile ? 68 : 0,
          }}
        >
          <Outlet />
        </main>
      </div>

      {isMobile && <BottomNav />}
    </div>
  )
}
