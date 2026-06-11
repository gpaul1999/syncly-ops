import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ShoppingCart, Truck, BarChart2, MoreHorizontal } from 'lucide-react'

const items = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Tổng quan' },
  { to: '/orders', icon: ShoppingCart, label: 'Đơn hàng' },
  { to: '/shipping', icon: Truck, label: 'Vận chuyển' },
  { to: '/reports', icon: BarChart2, label: 'Báo cáo' },
  { to: '/connections', icon: MoreHorizontal, label: 'Thêm' },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {items.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}
        >
          <Icon size={20} strokeWidth={1.8} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
