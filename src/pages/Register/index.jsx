import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2, Circle, Info } from 'lucide-react'
import { authApi } from '../../services/api'
import { useApp } from '../../store'

const S = {
  page: {
    minHeight: '100vh', display: 'flex', flexDirection: 'column',
    background: 'var(--color-surface)', padding: '40px 16px',
  },
  main: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: {
    width: '100%', maxWidth: 440, background: 'var(--color-surface-container-lowest)',
    borderRadius: 12, border: '1px solid var(--color-outline-variant)', padding: '40px 40px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
  },
  label: { display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)', marginBottom: 6 },
  inputWrap: { position: 'relative', marginBottom: 20 },
  inputBase: {
    width: '100%', height: 44, border: '1px solid var(--color-outline-variant)',
    borderRadius: 8, fontSize: 14, color: 'var(--color-on-surface)',
    background: 'var(--color-surface-container-lowest)', outline: 'none',
    boxSizing: 'border-box', transition: 'border-color 150ms, box-shadow 150ms', fontFamily: 'inherit',
  },
  icon: { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-outline)', pointerEvents: 'none' },
  btn: {
    width: '100%', height: 44, background: 'var(--color-primary-container)',
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 500,
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, transition: 'opacity 150ms', fontFamily: 'inherit', marginTop: 8,
  },
  hint: {
    padding: '12px 14px', borderRadius: 8, background: 'var(--color-surface-container)',
    border: '1px solid var(--color-outline-variant)', marginTop: 8, marginBottom: 0,
  },
  error: {
    padding: '10px 12px', borderRadius: 6, background: '#fee2e2',
    color: '#991b1b', fontSize: 13, marginBottom: 16, border: '1px solid #fecaca',
  },
  footer: {
    borderTop: '1px solid var(--color-outline-variant)', padding: '16px 24px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    flexWrap: 'wrap', gap: 8, marginTop: 'auto',
  },
  footerText: { fontSize: 11, color: 'var(--color-outline)' },
  footerLink: { fontSize: 11, color: 'var(--color-on-surface-variant)', textDecoration: 'none' },
}

function TextInput({ id, label, type = 'text', placeholder, value, onChange, icon: Icon, autoFocus, autoComplete, rightEl }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      {label && <label htmlFor={id} style={S.label}>{label}</label>}
      <div style={S.inputWrap}>
        {Icon && <Icon size={18} style={S.icon} />}
        <input
          id={id} type={type} placeholder={placeholder} value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          autoFocus={autoFocus} autoComplete={autoComplete}
          style={{
            ...S.inputBase,
            paddingLeft: Icon ? 40 : 14,
            paddingRight: rightEl ? 44 : 14,
            borderColor: focused ? 'var(--color-primary)' : 'var(--color-outline-variant)',
            boxShadow: focused ? '0 0 0 2px rgba(0,55,171,0.15)' : 'none',
          }}
        />
        {rightEl && (
          <div style={{ position: 'absolute', right: 0, top: 0, height: '100%', display: 'flex', alignItems: 'center', paddingRight: 12 }}>
            {rightEl}
          </div>
        )}
      </div>
    </div>
  )
}

function StrengthHint({ password }) {
  const hasLength  = password.length >= 8
  const hasComplex = /[a-zA-Z]/.test(password) && /\d/.test(password) && /[^a-zA-Z\d]/.test(password)
  if (!password) return null
  return (
    <div style={S.hint}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        <Info size={14} color="var(--color-primary)" />
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>Yêu cầu bảo mật:</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {[
          { ok: hasLength,  text: 'Ít nhất 8 ký tự' },
          { ok: hasComplex, text: 'Bao gồm chữ cái, chữ số và ký tự đặc biệt' },
        ].map(({ ok, text }) => (
          <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {ok
              ? <CheckCircle2 size={14} color="#16a34a" style={{ flexShrink: 0 }} />
              : <Circle size={14} color="var(--color-outline)" style={{ flexShrink: 0 }} />
            }
            <span style={{ fontSize: 11, color: ok ? '#16a34a' : 'var(--color-on-surface-variant)' }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Register() {
  const [fullName, setFullName]   = useState('')
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [confirm, setConfirm]     = useState('')
  const [showPw, setShowPw]       = useState(false)
  const [agreed, setAgreed]       = useState(false)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')
  const { login } = useApp()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirm) { setError('Mật khẩu xác nhận không khớp.'); return }
    if (!agreed) { setError('Vui lòng đồng ý với điều khoản dịch vụ.'); return }
    setLoading(true); setError('')
    try {
      const res = await authApi.register({ email, password })
      login(res.data.accessToken, res.data.refreshToken, email, fullName)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      const code = err.response?.data?.error?.code
      setError(
        code === 'AUTH_EMAIL_ALREADY_EXISTS' ? 'Email này đã được đăng ký. Vui lòng đăng nhập.' :
        code === 'VALIDATION_ERROR'           ? 'Email không hợp lệ hoặc mật khẩu phải có ít nhất 8 ký tự.' :
        'Đăng ký thất bại, vui lòng thử lại.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={S.page}>
      <main style={S.main}>
        <div style={S.card}>
          {/* Brand */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 12 }}>
              Syncly Ops
            </div>
            <h1 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 28, fontWeight: 700, color: 'var(--color-on-surface)', margin: '0 0 6px', letterSpacing: '-0.01em' }}>
              Bắt đầu với Syncly
            </h1>
            <p style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', margin: 0 }}>
              Nền tảng vận hành đa sàn cho doanh nghiệp
            </p>
          </div>

          {error && <div style={S.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <TextInput id="fullname" label="Họ và tên" placeholder="Nguyễn Văn A"
              value={fullName} onChange={setFullName} icon={User} autoFocus autoComplete="name" />

            <TextInput id="email" label="Email công việc" type="email" placeholder="name@company.com"
              value={email} onChange={setEmail} icon={Mail} autoComplete="email" />

            <div style={{ marginBottom: 8 }}>
              <TextInput id="password" label="Mật khẩu" type={showPw ? 'text' : 'password'}
                placeholder="Tối thiểu 8 ký tự" value={password} onChange={setPassword}
                icon={Lock} autoComplete="new-password"
                rightEl={
                  <button type="button" onClick={() => setShowPw((v) => !v)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-outline)', padding: 0, display: 'flex' }}>
                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />
              <StrengthHint password={password} />
            </div>

            <TextInput id="confirm" label="Xác nhận mật khẩu" type="password" placeholder="••••••••"
              value={confirm} onChange={setConfirm} icon={Lock} autoComplete="new-password" />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 0', marginBottom: 4 }}>
              <input id="terms" type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
                style={{ width: 16, height: 16, marginTop: 2, cursor: 'pointer', flexShrink: 0, accentColor: 'var(--color-primary)' }} />
              <label htmlFor="terms" style={{ fontSize: 12, color: 'var(--color-on-surface-variant)', lineHeight: 1.5, cursor: 'pointer' }}>
                Tôi đồng ý với{' '}
                <a href="#" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Điều khoản dịch vụ</a>
                {' '}và{' '}
                <a href="#" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Chính sách bảo mật</a>
                {' '}của Syncly.
              </label>
            </div>

            <button type="submit" disabled={loading} style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Đang xử lý...' : <><span>Tạo tài khoản</span><ArrowRight size={18} /></>}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 28, paddingTop: 24, borderTop: '1px solid var(--color-outline-variant)' }}>
            <span style={{ fontSize: 14, color: 'var(--color-on-surface-variant)' }}>
              Đã có tài khoản?{' '}
              <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>
                Đăng nhập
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
