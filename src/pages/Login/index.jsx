import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { authApi } from '../../services/api'
import { useApp } from '../../store'

const S = {
  page: {
    minHeight: '100vh', display: 'flex', flexDirection: 'column',
    background: 'var(--color-surface)',
  },
  header: {
    height: 'var(--topbar-height)', display: 'flex', alignItems: 'center',
    justifyContent: 'center', borderBottom: '1px solid var(--color-outline-variant)',
    background: 'var(--color-surface)',
  },
  brand: {
    fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 700,
    color: 'var(--color-primary)', letterSpacing: '-0.3px',
  },
  main: {
    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '48px 16px', position: 'relative', overflow: 'hidden',
  },
  blob1: {
    position: 'absolute', top: -192, right: -192, width: 384, height: 384,
    background: '#dce1ff', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.25,
    pointerEvents: 'none',
  },
  blob2: {
    position: 'absolute', bottom: -192, left: -192, width: 384, height: 384,
    background: '#ffdbce', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.25,
    pointerEvents: 'none',
  },
  card: {
    position: 'relative', zIndex: 1, width: '100%', maxWidth: 440,
    background: 'var(--color-surface-container-lowest)',
    borderRadius: 12, border: '1px solid var(--color-outline-variant)',
    padding: '40px 40px', boxShadow: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
  },
  heading: {
    fontFamily: "'DM Sans', sans-serif", fontSize: 28, fontWeight: 700,
    color: 'var(--color-on-surface)', margin: '0 0 6px', letterSpacing: '-0.01em',
  },
  sub: { fontSize: 14, color: 'var(--color-on-surface-variant)', margin: '0 0 32px' },
  label: { display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)', marginBottom: 6 },
  input: {
    width: '100%', height: 44, padding: '0 14px', border: '1px solid var(--color-outline-variant)',
    borderRadius: 8, fontSize: 14, color: 'var(--color-on-surface)',
    background: 'var(--color-surface)', outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 150ms, box-shadow 150ms',
    fontFamily: 'inherit',
  },
  btn: {
    width: '100%', height: 44, background: 'var(--color-primary-container)',
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 500,
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, transition: 'opacity 150ms', fontFamily: 'inherit',
  },
  dividerRow: { display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' },
  dividerLine: { flex: 1, height: 1, background: 'var(--color-outline-variant)' },
  dividerText: { fontSize: 11, fontWeight: 500, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.08em', whiteSpace: 'nowrap' },
  googleBtn: {
    width: '100%', height: 44, background: 'var(--color-surface-container-lowest)',
    color: 'var(--color-on-surface)', border: '1px solid var(--color-outline-variant)',
    borderRadius: 8, fontSize: 15, fontWeight: 500, cursor: 'not-allowed',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 10, opacity: 0.6, fontFamily: 'inherit',
  },
  footer: {
    borderTop: '1px solid var(--color-outline-variant)', padding: '16px 24px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    flexWrap: 'wrap', gap: 8,
  },
  footerText: { fontSize: 11, color: 'var(--color-outline)' },
  footerLink: { fontSize: 11, color: 'var(--color-on-surface-variant)', textDecoration: 'none' },
  error: {
    padding: '10px 12px', borderRadius: 6, background: '#fee2e2',
    color: '#991b1b', fontSize: 13, marginBottom: 16,
    border: '1px solid #fecaca',
  },
}

function InputField({ id, type = 'text', placeholder, value, onChange, label, right, autoFocus, autoComplete }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ marginBottom: 20 }}>
      {label && <label htmlFor={id} style={S.label}>{label}</label>}
      <div style={{ position: 'relative' }}>
        <input
          id={id} type={type} placeholder={placeholder} value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoFocus={autoFocus} autoComplete={autoComplete}
          style={{
            ...S.input,
            borderColor: focused ? 'var(--color-primary)' : 'var(--color-outline-variant)',
            boxShadow: focused ? '0 0 0 2px rgba(0,55,171,0.15)' : 'none',
            paddingRight: right ? 44 : 14,
          }}
        />
        {right && (
          <div style={{ position: 'absolute', right: 0, top: 0, height: '100%', display: 'flex', alignItems: 'center', paddingRight: 12 }}>
            {right}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Login() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const { login } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const justRegistered   = location.state?.registered === true
  const passwordReset    = location.state?.passwordReset === true

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) return
    setLoading(true); setError('')
    try {
      const res = await authApi.login({ email, password })
      login(res.data.accessToken, res.data.refreshToken, email)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      const code = err.response?.data?.error?.code
      setError(
        code === 'AUTH_INVALID_CREDENTIALS'
          ? 'Email hoặc mật khẩu không đúng.'
          : 'Đăng nhập thất bại, vui lòng thử lại.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={S.page}>
      {/* Top brand bar */}
      <header style={S.header}>
        <span style={S.brand}>Syncly Ops</span>
      </header>

      <main style={S.main}>
        <div style={S.blob1} />
        <div style={S.blob2} />

        <div style={S.card}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h1 style={S.heading}>Chào mừng trở lại</h1>
            <p style={S.sub}>Đăng nhập vào hệ thống vận hành của bạn</p>
          </div>

          {justRegistered && (
            <div style={{ padding: '10px 12px', borderRadius: 6, background: '#dcfce7', color: '#166534', fontSize: 13, marginBottom: 16, border: '1px solid #bbf7d0' }}>
              Đăng ký thành công! Vui lòng đăng nhập để tiếp tục.
            </div>
          )}
          {passwordReset && (
            <div style={{ padding: '10px 12px', borderRadius: 6, background: '#dcfce7', color: '#166534', fontSize: 13, marginBottom: 16, border: '1px solid #bbf7d0' }}>
              Đặt lại mật khẩu thành công! Vui lòng đăng nhập với mật khẩu mới.
            </div>
          )}
          {error && <div style={S.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <InputField
              id="email" label="Email" type="email" placeholder="name@company.com"
              value={email} onChange={setEmail} autoFocus autoComplete="email"
            />

            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <label htmlFor="password" style={S.label}>Mật khẩu</label>
                <Link to="/forgot-password" style={{ fontSize: 13, color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 500 }}>
                  Quên mật khẩu?
                </Link>
              </div>
              <InputField
                id="password" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                value={password} onChange={setPassword} autoComplete="current-password"
                right={
                  <button type="button" onClick={() => setShowPw((v) => !v)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-outline)', padding: 0, display: 'flex', alignItems: 'center' }}>
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
              <input id="remember" type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
                style={{ width: 16, height: 16, cursor: 'pointer', accentColor: 'var(--color-primary)' }} />
              <label htmlFor="remember" style={{ fontSize: 13, color: 'var(--color-on-surface-variant)', cursor: 'pointer' }}>
                Ghi nhớ đăng nhập
              </label>
            </div>

            <button type="submit" disabled={loading} style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Đang xử lý...' : <><span>Đăng nhập</span><ArrowRight size={18} /></>}
            </button>
          </form>

          {/* Divider */}
          <div style={S.dividerRow}>
            <div style={S.dividerLine} />
            <span style={S.dividerText}>Hoặc đăng nhập bằng</span>
            <div style={S.dividerLine} />
          </div>

          {/* Google (visual only) */}
          <button type="button" disabled style={S.googleBtn} title="Tính năng đang phát triển">
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path d="M17.64 9.20455C17.64 8.56636 17.5827 7.95273 17.4764 7.36364H9V10.845H13.8436C13.635 11.97 13.0009 12.9232 12.0477 13.5614V15.8195H14.9564C16.6582 14.2527 17.64 11.9455 17.64 9.20455Z" fill="#4285F4"/>
              <path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5614C11.2418 14.1014 10.2109 14.4205 9 14.4205C6.65591 14.4205 4.67182 12.8373 3.96409 10.71H0.957275V13.0418C2.43818 15.9832 5.48182 18 9 18Z" fill="#34A853"/>
              <path d="M3.96409 10.71C3.78409 10.17 3.68182 9.59318 3.68182 9C3.68182 8.40682 3.78409 7.83 3.96409 7.29V4.95818H0.957275C0.347727 6.17318 0 7.54773 0 9C0 10.4523 0.347727 11.8268 0.957275 13.0418L3.96409 10.71Z" fill="#FBBC05"/>
              <path d="M9 3.57955C10.3214 3.57955 11.5077 4.03364 12.4405 4.92545L15.0218 2.34409C13.4632 0.891818 11.4259 0 9 0C5.48182 0 2.43818 2.01682 0.957275 4.95818L3.96409 7.29C4.67182 5.16273 6.65591 3.57955 9 3.57955Z" fill="#EA4335"/>
            </svg>
            Google
          </button>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <span style={{ fontSize: 14, color: 'var(--color-on-surface-variant)' }}>
              Chưa có tài khoản?{' '}
              <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
                Đăng ký ngay
              </Link>
            </span>
          </div>
        </div>
      </main>

      <footer style={S.footer}>
        <span style={S.footerText}>© 2024 Syncly Operations System. All rights reserved.</span>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy Policy', 'Terms of Service', 'Security', 'Status'].map((t) => (
            <a key={t} href="#" style={S.footerLink}>{t}</a>
          ))}
        </div>
      </footer>
    </div>
  )
}
