const platforms = {
  shopee: { label: 'Shopee', bg: 'rgba(238,77,45,0.1)', color: '#EE4D2D' },
  tiktok: { label: 'TikTok Shop', bg: 'rgba(0,0,0,0.08)', color: '#000000' },
  lazada: { label: 'Lazada', bg: 'rgba(15,20,107,0.1)', color: '#0F146B' },
}

export default function PlatformBadge({ platform }) {
  const config = platforms[platform] || { label: platform, bg: '#f3f2ff', color: '#434655' }
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 8px',
        borderRadius: 9999,
        fontSize: 11,
        fontWeight: 700,
        background: config.bg,
        color: config.color,
        whiteSpace: 'nowrap',
      }}
    >
      {config.label}
    </span>
  )
}
