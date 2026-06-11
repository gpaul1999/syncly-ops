import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Key, ShieldCheck, Eye, EyeOff, Info, CheckCircle2, Circle, RefreshCw, ArrowLeft } from 'lucide-react'
import { authApi } from '../../services/api'
import toast from '../../hooks/useToast'

const S = {
  page: {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '40px 16px', position: 'relative', overflow: 'hidden',
    background: 'var(--color-surface)',
  },
  gridBg: {
    position: 'fixed', inset: 0, pointerEvents: 'none', opacity: 0.06,
    backgroundImage: `radial-gradient(circle, var(--color-outline-variant) 1px, transparent 1px)`,
    backgroundSize: '24px 24px',
  },
  sysTag: {
    position: 'fixed', top: 32, right: 32, fontSize: 11, color: 'var(--color-outline)',
    fontFamily: "'JetBrains Mono', monospace", opacity: 0.3, pointerEvents: 'none',
  },
  card: {
    position: 'relative', zIndex: 1, width: '100%', maxWidth: 440,
    background: 'var(--color-surface-container-lowest)',
    borderRadius: 12, border: '1px solid var(--color-outline-variant)',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflow: 'hidden',
  },
  cardHeader: { padding: '32px 40px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' },
  logoRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 },
  logoIcon: {
    width: 40, height: 40, borderRadius: 8, background: 'var(--color-primary-container)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  logoText: { fontFamily: "'DM Sans', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--color-primary)' },
  heading: { fontFamily: "'DM Sans', sans-serif", fontSize: 26, fontWeight: 700, color: 'var(--color-on-surface)', margin: '0 0 8px', letterSpacing: '-0.01em' },
  sub: { fontSize: 13, color: 'var(--color-on-surface-variant)', margin: '0', maxWidth: 300, lineHeight: 1.6 },
  form: { padding: '28px 40px 8px' },
  label: { display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)', marginBottom: 6 },
  fieldWrap: { marginBottom: 20 },
  inputWrap: { position: 'relative' },
  inputBase: {
    width: '100%', height: 44, border: '1px solid var(--color-outline-variant)',
    borderRadius: 8, fontSize: 14, color: 'var(--color-on-surface)',
    background: 'var(--color-surface)', outline: 'none',
    boxSizing: 'border-box', transition: 'border-color 150ms, box-shadow 150ms', fontFamily: 'inherit',
  },
  inputIcon: { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-outline)', pointerEvents: 'none' },
  divider: { display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0 20px' },
  dividerLine: { flex: 1, height: 1, background: 'var(--color-outline-variant)', opacity: 0.5 },
  dividerLabel: { fontSize: 10, fontWeight: 700, color: 'var(--color-outline)', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' },
  hint: {
    padding: '12px 14px', borderRadius: 8, background: 'var(--color-surface-container)',
    border: '1px solid var(--color-outline-variant)', marginBottom: 20,
  },
  actions: { padding: '0 40px 28px', display: 'flex', flexDirection: 'column', gap: 8 },
  submitBtn: {
    width: '100%', height: 44, background: 'var(--color-primary-container)',
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 500,
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, transition: 'opacity 150ms', fontFamily: 'inherit',
  },
  backBtn: {
    width: '100%', height: 40, background: 'none', border: 'none',
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 6, fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)',
    borderRadius: 8, transition: 'background 150ms', textDecoration: 'none',
  },
  cardMeta: {
    borderTop: '1px solid var(--color-outline-variant)', padding: '10px 24px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    background: 'var(--color-surface-container-low)',
  },
  metaText: { fontSize: 11, color: 'var(--color-outline)', fontFamily: "'JetBrains Mono', monospace" },
  statusDot: {
    position: 'fixed', bottom: 24, right: 24,
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '6px 14px', background: 'var(--color-surface-container-highest)',
    border: '1px solid var(--color-outline-variant)', borderRadius: 999,
    boxShadow: '0 1px 4px rgba(0,0,0,0.08)', zIndex: 10,
  },
  statusDotInner: { width: 8, height: 8, borderRadius: '50%', background: '#16a34a' },
  error: {
    padding: '10px 12px', borderRadius: 6, background: '#fee2e2',
    color: '#991b1b', fontSize: 13, marginBottom: 16, border: '1px solid #fecaca',
  },
}

function PasswordInput({ id, label, value, onChange, icon: Icon, showToggle }) {
  const [show, setShow]       = useState(false)
  const [focused, setFocused] = useState(false)
  return (
    <div style={S.fieldWrap}>
      {label && <label htmlFor={id} style={S.label}>{label}</label>}
      <div style={S.inputWrap}>
        {Icon && <Icon size={18} style={S.inputIcon} />}
        <input
          id={id} type={show ? 'text' : 'password'} value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          autoComplete="current-password"
          style={{
            ...S.inputBase,
            paddingLeft: Icon ? 40 : 14,
            paddingRight: showToggle ? 44 : 14,
            borderColor: focused ? 'var(--color-primary)' : 'var(--color-outline-variant)',
            boxShadow: focused ? '0 0 0 2px rgba(0,55,171,0.15)' : 'none',
          }}
        />
        {showToggle && (
          <button type="button" onClick={() => setShow((v) => !v)}
            style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-outline)', padding: 0, display: 'flex' }}>
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  )
}

function RequirementsBox({ password }) {
  const hasLength  = password.length >= 8
  const hasComplex = /[a-zA-Z]/.test(password) && /\d/.test(password) && /[^a-zA-Z\d]/.test(password)
  return (
    <div style={S.hint}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        <Info size={14} color="var(--color-primary)" />
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface)' }}>Yêu cầu bảo mật:</span>
      </div>
      {[
        { ok: hasLength,  text: 'Ít nhất 8 ký tự' },
        { ok: hasComplex, text: 'Bao gồm chữ cái, chữ số và ký tự đặc biệt' },
      ].map(({ ok, text }) => (
        <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          {ok
            ? <CheckCircle2 size={13} color="#16a34a" style={{ flexShrink: 0 }} />
            : <Circle size={13} color="var(--color-outline)" style={{ flexShrink: 0 }} />
          }
          <span style={{ fontSize: 11, color: ok ? '#16a34a' : 'var(--color-on-surface-variant)' }}>{text}</span>
        </div>
      ))}
    </div>
  )
}

export default function ChangePassword() {
  const [current, setCurrent]   = useState('')
  const [newPw, setNewPw]       = useState('')
  const [confirm, setConfirm]   = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (newPw !== confirm) { setError('Mật khẩu xác nhận không khớp.'); return }
    if (newPw.length < 8)  { setError('Mật khẩu mới phải có ít nhất 8 ký tự.'); return }
    setLoading(true); setError('')
    try {
      await authApi.changePassword({ currentPassword: current, newPassword: newPw })
      toast.success('Đổi mật khẩu thành công', 'Mật khẩu của bạn đã được cập nhật.')
      navigate('/settings')
    } catch (err) {
      const code = err.response?.data?.error?.code
      setError(
        code === 'AUTH_WRONG_CURRENT_PASSWORD' ? 'Mật khẩu hiện tại không đúng.' :
        code === 'AUTH_SAME_PASSWORD'           ? 'Mật khẩu mới không được trùng với mật khẩu cũ.' :
        code === 'VALIDATION_ERROR'             ? 'Mật khẩu mới phải có ít nhất 8 ký tự.' :
        'Đổi mật khẩu thất bại, vui lòng thử lại.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={S.page}>
      <div style={S.gridBg} />
      <span style={S.sysTag}>SYSTEM_AUTH_V2</span>

      <div style={S.card}>
        <div style={S.cardHeader}>
          <div style={S.logoRow}>
            <div style={S.logoIcon}>
              <RefreshCw size={20} color="#fff" />
            </div>
            <span style={S.logoText}>Syncly Ops</span>
          </div>
          <h1 style={S.heading}>Đổi mật khẩu</h1>
          <p style={S.sub}>
            Vui lòng nhập mật khẩu hiện tại và mật khẩu mới để cập nhật bảo mật tài khoản.
          </p>
        </div>

        <form style={S.form} onSubmit={handleSubmit}>
          {error && <div style={S.error}>{error}</div>}

          <PasswordInput id="current" label="Mật khẩu hiện tại" value={current} onChange={setCurrent} icon={Lock} />

          <div style={S.divider}>
            <div style={S.dividerLine} />
            <span style={S.dividerLabel}>Thông tin mới</span>
            <div style={S.dividerLine} />
          </div>

          <PasswordInput id="newpw" label="Mật khẩu mới" value={newPw} onChange={setNewPw} icon={Key} showToggle />
          <RequirementsBox password={newPw} />
          <PasswordInput id="confirm" label="Xác nhận mật khẩu mới" value={confirm} onChange={setConfirm} icon={ShieldCheck} />
        </form>

        <div style={S.actions}>
          <button type="submit" onClick={handleSubmit} disabled={loading}
            style={{ ...S.submitBtn, opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
          </button>
          <Link to="/settings" style={S.backBtn}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-surface-container)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}>
            <ArrowLeft size={16} />
            Quay lại Cài đặt
          </Link>
        </div>

        <div style={S.cardMeta}>
          <span style={S.metaText}>SSL / TLS Encrypted</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#16a34a' }} />
            <span style={S.metaText}>Secure Session</span>
          </div>
        </div>
      </div>

      {/* Status badge bottom-right */}
      <div style={S.statusDot}>
        <div style={{ ...S.statusDotInner, animation: 'pulse 2s infinite' }} />
        <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-on-surface)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Syncly Server: Online
        </span>
      </div>
    </div>
  )
}
