import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { KeyRound, Lock, Eye, EyeOff, Info, CheckCircle2, Circle, ArrowLeft, ShieldX } from 'lucide-react'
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
    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
  },
  heading: { fontFamily: "'DM Sans', sans-serif", fontSize: 28, fontWeight: 700, color: 'var(--color-on-surface)', margin: '0 0 8px', letterSpacing: '-0.01em' },
  sub: { fontSize: 14, color: 'var(--color-on-surface-variant)', margin: '0 0 28px', maxWidth: 320, lineHeight: 1.6 },
  form: { width: '100%', textAlign: 'left' },
  label: { display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--color-on-surface-variant)', marginBottom: 6 },
  fieldWrap: { marginBottom: 16 },
  inputWrap: { position: 'relative' },
  inputBase: {
    width: '100%', height: 44, border: '1px solid var(--color-outline-variant)',
    borderRadius: 8, fontSize: 14, color: 'var(--color-on-surface)',
    background: 'var(--color-surface-container-lowest)', outline: 'none',
    boxSizing: 'border-box', transition: 'border-color 150ms, box-shadow 150ms', fontFamily: 'inherit',
    paddingLeft: 40, paddingRight: 44,
  },
  inputIcon: { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-outline)', pointerEvents: 'none' },
  btn: {
    width: '100%', height: 44, background: 'var(--color-primary)',
    color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 500,
    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 8, transition: 'opacity 150ms', fontFamily: 'inherit', marginTop: 8, marginBottom: 8,
  },
  hint: {
    padding: '12px 14px', borderRadius: 8, background: 'var(--color-surface-container)',
    border: '1px solid var(--color-outline-variant)', marginBottom: 16, textAlign: 'left',
  },
  error: {
    padding: '10px 12px', borderRadius: 6, background: '#fee2e2',
    color: '#991b1b', fontSize: 13, marginBottom: 16, border: '1px solid #fecaca', width: '100%', textAlign: 'left',
  },
  success: {
    width: '100%', padding: '14px 16px', borderRadius: 8,
    background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.2)',
    display: 'flex', alignItems: 'flex-start', gap: 10, textAlign: 'left',
  },
  cardFooter: {
    borderTop: '1px solid var(--color-outline-variant)',
    padding: '16px 24px', textAlign: 'center',
    background: 'var(--color-surface-container-low)',
  },
}

function PasswordInput({ id, label, value, onChange, placeholder }) {
  const [show, setShow]       = useState(false)
  const [focused, setFocused] = useState(false)
  return (
    <div style={S.fieldWrap}>
      <label htmlFor={id} style={S.label}>{label}</label>
      <div style={S.inputWrap}>
        <Lock size={18} style={S.inputIcon} />
        <input
          id={id}
          type={show ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete="new-password"
          style={{
            ...S.inputBase,
            borderColor: focused ? 'var(--color-primary)' : 'var(--color-outline-variant)',
            boxShadow: focused ? '0 0 0 2px rgba(0,55,171,0.15)' : 'none',
          }}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-outline)', padding: 0, display: 'flex' }}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  )
}

function StrengthHint({ password }) {
  const hasLength  = password.length >= 8
  const hasComplex = /[a-zA-Z]/.test(password) && /\d/.test(password) && /[^a-zA-Z\d]/.test(password)
  if (!password) return null
  return (
    <div style={{ ...S.hint, marginBottom: 16 }}>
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

export default function ResetPassword() {
  const [searchParams]        = useSearchParams()
  const token                 = searchParams.get('token')
  const navigate              = useNavigate()

  const [newPw, setNewPw]     = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState(false)

  // No token in URL — show invalid state immediately
  if (!token) {
    return (
      <div style={S.page}>
        <div style={S.gridBg} />
        <span style={S.logo}>Syncly Ops</span>
        <div style={S.card}>
          <div style={S.cardBody}>
            <div style={{ ...S.iconWrap, background: 'rgba(220,38,38,0.08)' }}>
              <ShieldX size={26} color="#dc2626" />
            </div>
            <h1 style={S.heading}>Link không hợp lệ</h1>
            <p style={S.sub}>
              Link đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.
              Vui lòng yêu cầu link mới.
            </p>
            <Link
              to="/forgot-password"
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: '100%', height: 44, background: 'var(--color-primary)',
                color: '#fff', borderRadius: 8, fontSize: 14, fontWeight: 500,
                textDecoration: 'none', gap: 8,
              }}
            >
              Yêu cầu link mới
            </Link>
          </div>
          <div style={S.cardFooter}>
            <Link
              to="/login"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: 'var(--color-primary)', textDecoration: 'none' }}
            >
              <ArrowLeft size={16} /> Quay lại Đăng nhập
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (newPw !== confirm) { setError('Mật khẩu xác nhận không khớp.'); return }
    if (newPw.length < 8)  { setError('Mật khẩu phải có ít nhất 8 ký tự.'); return }
    setLoading(true); setError('')
    try {
      await authApi.resetPassword({ token, newPassword: newPw })
      setSuccess(true)
    } catch (err) {
      const code = err.response?.data?.error?.code
      setError(
        code === 'AUTH_RESET_TOKEN_INVALID'
          ? 'Link đã hết hạn hoặc không hợp lệ. Vui lòng yêu cầu link mới.'
          : code === 'VALIDATION_ERROR'
          ? 'Mật khẩu mới phải có ít nhất 8 ký tự.'
          : 'Đặt lại mật khẩu thất bại, vui lòng thử lại.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={S.page}>
      <div style={S.gridBg} />
      <span style={S.logo}>Syncly Ops</span>

      <div style={S.card}>
        <div style={S.cardBody}>
          <div style={{ ...S.iconWrap, background: success ? 'rgba(22,163,74,0.08)' : 'var(--color-surface-container)' }}>
            {success
              ? <CheckCircle2 size={26} color="#16a34a" />
              : <KeyRound size={26} color="var(--color-primary)" />
            }
          </div>

          {success ? (
            <>
              <h1 style={S.heading}>Đặt lại thành công!</h1>
              <p style={S.sub}>
                Mật khẩu của bạn đã được cập nhật. Vui lòng đăng nhập lại với mật khẩu mới.
              </p>
              <button
                onClick={() => navigate('/login', { replace: true, state: { passwordReset: true } })}
                style={{ ...S.btn, marginTop: 0 }}
              >
                Đăng nhập ngay
              </button>
            </>
          ) : (
            <>
              <h1 style={S.heading}>Đặt lại mật khẩu</h1>
              <p style={S.sub}>
                Nhập mật khẩu mới cho tài khoản của bạn. Link này có hiệu lực trong 15 phút.
              </p>

              {error && <div style={S.error}>{error}</div>}

              <form style={S.form} onSubmit={handleSubmit}>
                <PasswordInput
                  id="newpw"
                  label="Mật khẩu mới"
                  placeholder="Tối thiểu 8 ký tự"
                  value={newPw}
                  onChange={setNewPw}
                />
                <StrengthHint password={newPw} />
                <PasswordInput
                  id="confirm"
                  label="Xác nhận mật khẩu mới"
                  placeholder="••••••••"
                  value={confirm}
                  onChange={setConfirm}
                />
                <button type="submit" disabled={loading} style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Đang xử lý...' : 'Xác nhận đặt lại mật khẩu'}
                </button>
              </form>
            </>
          )}
        </div>

        <div style={S.cardFooter}>
          <Link
            to="/login"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, color: 'var(--color-primary)', textDecoration: 'none' }}
          >
            <ArrowLeft size={16} /> Quay lại Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  )
}
