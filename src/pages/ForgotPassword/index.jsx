import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KeyRound, ArrowLeft, Info, CheckCircle2, Circle, Mail } from 'lucide-react'
import { authApi } from '../../services/api'

const S = {
  page: {
    minHeight: '100vh', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    background: 'var(--color-surface)', padding: '40px 16px',
    position: 'relative',
  },
  gridBg: {
    position: 'fixed', inset: 0, pointerEvents: 'none', opacity: 0.04,
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 40 0 L 0 0 0 40' fill='none' stroke='%23191b24' stroke-width='1'/%3E%3C/svg%3E")`,
  },
  logo: { fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 32 },
  card: {
    position: 'relative', zIndex: 1, width: '100%', maxWidth: 440,
    background: 'var(--color-surface-container-lowest)',
    borderRadius: 12, border: '1px solid var(--color-outline-variant)',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden',
  },
  cardBody: { padding: '40px 40px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' },
  iconWrap: {
    width: 52, height: 52, borderRadius: '50%',
    background: 'var(--color-surface-container)', display: 'flex',
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  heading: { fontFamily: "'DM Sans', sans-serif", fontSize: 28, fontWeight: 700, color: 'var(--color-on-surface)', margin: '0 0 8px', letterSpacing: '-0.01em' },
  sub: { fontSize: 14, color: 'var(--color-on-surface-variant)', margin: '0 0 32px', maxWidth: 320, lineHeight: 1.6 },
  form: { width: '100%' },
  label: { display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)', marginBottom: 6, textAlign: 'left' },
  inputWrap: { position: 'relative', marginBottom: 20 },
  input: {
    width: '100%', height: 44, paddingLeft: 14, paddingRight: 14,
    border: '1px solid var(--color-outline-variant)', borderRadius: 8,
    fontSize: 14, color: 'var(--color-on-surface)',
    background: 'var(--color-surface-container-lowest)', outline: 'none',
    boxSizing: 'border-box', transition: 'border-color 150ms, box-shadow 150ms', fontFamily: 'inherit',
  },
  btn: {
    width: '100%', height: 44, background: 'var(--color-primary)',
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 500,
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, transition: 'opacity 150ms', fontFamily: 'inherit', marginBottom: 16,
  },
  hint: {
    padding: '12px 14px', borderRadius: 8, background: 'var(--color-surface-container)',
    border: '1px solid var(--color-outline-variant)', textAlign: 'left',
  },
  cardFooter: {
    borderTop: '1px solid var(--color-outline-variant)',
    padding: '16px 24px', textAlign: 'center',
    background: 'var(--color-surface-container-low)',
  },
  success: {
    width: '100%', padding: '14px 16px', borderRadius: 8,
    background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.2)',
    display: 'flex', alignItems: 'flex-start', gap: 10, textAlign: 'left',
  },
  footer: {
    marginTop: 32, textAlign: 'center', fontSize: 12, color: 'var(--color-outline)',
    lineHeight: 1.6, position: 'relative', zIndex: 1,
  },
  footerLink: { color: 'var(--color-on-surface-variant)', textDecoration: 'underline' },
}

export default function ForgotPassword() {
  const [email, setEmail]       = useState('')
  const [focused, setFocused]   = useState(false)
  const [loading, setLoading]   = useState(false)
  const [sent, setSent]         = useState(false)
  const [error, setError]       = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return
    setLoading(true); setError('')
    try {
      await authApi.forgotPassword({ email })
    } catch {
      // Always show success (don't leak whether email exists)
    } finally {
      setLoading(false)
      setSent(true)
    }
  }

  return (
    <div style={S.page}>
      <div style={S.gridBg} />

      <span style={S.logo}>Syncly Ops</span>

      <div style={S.card}>
        <div style={S.cardBody}>
          <div style={S.iconWrap}>
            <KeyRound size={26} color="var(--color-primary)" />
          </div>
          <h1 style={S.heading}>Quên mật khẩu?</h1>
          <p style={S.sub}>
            Nhập email của bạn và chúng tôi sẽ gửi hướng dẫn đặt lại mật khẩu
          </p>

          {!sent ? (
            <form style={S.form} onSubmit={handleSubmit}>
              <label htmlFor="email" style={S.label}>Email</label>
              <div style={S.inputWrap}>
                <input
                  id="email" type="email" placeholder="name@company.com"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                  required autoFocus
                  style={{
                    ...S.input,
                    borderColor: focused ? 'var(--color-primary)' : 'var(--color-outline-variant)',
                    boxShadow: focused ? '0 0 0 2px rgba(0,55,171,0.15)' : 'none',
                  }}
                />
              </div>

              <button type="submit" disabled={loading} style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Đang gửi...' : 'Gửi link khôi phục'}
              </button>

              <div style={S.hint}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <Info size={14} color="var(--color-primary)" />
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>Yêu cầu mật khẩu mới:</span>
                </div>
                {[
                  { text: 'Ít nhất 8 ký tự' },
                  { text: 'Bao gồm chữ cái, chữ số và ký tự đặc biệt' },
                ].map(({ text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <Circle size={13} color="var(--color-outline)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: 11, color: 'var(--color-on-surface-variant)' }}>{text}</span>
                  </div>
                ))}
              </div>
            </form>
          ) : (
            <div style={S.success}>
              <CheckCircle2 size={18} color="#16a34a" style={{ flexShrink: 0, marginTop: 1 }} />
              <p style={{ fontSize: 13, color: '#15803d', margin: 0, lineHeight: 1.5 }}>
                Email khôi phục đã được gửi thành công. Vui lòng kiểm tra hộp thư của bạn.
              </p>
            </div>
          )}
        </div>

        <div style={S.cardFooter}>
          <Link
            to="/login"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: 'var(--color-primary)', textDecoration: 'none' }}
          >
            <ArrowLeft size={16} />
            Quay lại Đăng nhập
          </Link>
        </div>
      </div>

      <p style={S.footer}>
        Bạn cần hỗ trợ thêm?{' '}
        <a href="#" style={S.footerLink}>Liên hệ trung tâm trợ giúp</a>
      </p>
    </div>
  )
}
