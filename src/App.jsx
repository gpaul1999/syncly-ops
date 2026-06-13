import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, theme as antdTheme } from 'antd'
import viVN from 'antd/locale/vi_VN'
import { synclyTheme } from './theme'
import { AppProvider, useApp } from './store'
import AppShell from './components/layout/AppShell'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import ChangePassword from './pages/ChangePassword'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Inventory from './pages/Inventory'
import Connections from './pages/Connections'
import Reports from './pages/Reports'
import Shipping from './pages/Shipping'
import Products from './pages/Products'

function Placeholder({ name }) {
  return (
    <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-outline)', fontSize: 14 }}>
      {name} — đang phát triển
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

function ThemedApp() {
  const { isDark } = useApp()

  const darkOverrides = isDark
    ? {
        colorBgLayout: '#0d1117',
        colorBgContainer: '#1c2128',
        colorBgElevated: '#22272e',
        colorBorder: '#30363d',
        colorBorderSecondary: '#30363d',
        colorSplit: '#30363d',
        colorText: '#e6edf3',
        colorTextSecondary: '#8b949e',
        colorTextTertiary: '#6e7681',
        colorFillAlter: '#161b22',
        colorFillSecondary: '#1c2128',
      }
    : {}

  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: { ...synclyTheme.token, ...darkOverrides },
        components: synclyTheme.components,
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/login"            element={<Login />} />
          <Route path="/register"         element={<Register />} />
          <Route path="/forgot-password"  element={<ForgotPassword />} />
          <Route path="/reset-password"   element={<ResetPassword />} />
          <Route path="/change-password"  element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard"     element={<Dashboard />} />
            <Route path="orders"        element={<Orders />} />
            <Route path="inventory"     element={<Inventory />} />
            <Route path="products"      element={<Products />} />
            <Route path="shipping"      element={<Shipping />} />
            <Route path="reports"       element={<Reports />} />
            <Route path="connections"   element={<Connections />} />
            <Route path="notifications" element={<Placeholder name="Thông báo" />} />
            <Route path="settings"      element={<Placeholder name="Cài đặt" />} />
            <Route path="support"       element={<Placeholder name="Hỗ trợ" />} />
            <Route path="account"       element={<Placeholder name="Tài khoản" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default function App() {
  return (
    <AppProvider>
      <ThemedApp />
    </AppProvider>
  )
}
