type Props = {
  title: string
  url: string
}

export default function ShareButtons({ title, url }: Props) {
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`
  const emailHref = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`

  const canWebShare = typeof navigator !== 'undefined' && 'share' in navigator

  const handleWebShare = async () => {
    try {
      // navigator.share is available when canWebShare is true
      await (navigator as any).share({ title, text: title, url })
    } catch (e) {
      // no-op if cancelled
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      alert('Link copied to clipboard!')
    } catch {
      // ignore
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <a href={whatsappHref} target="_blank" rel="noreferrer">
        <button style={{ padding: '8px 12px' }}>Share on WhatsApp</button>
      </a>
      <a href={emailHref}>
        <button style={{ padding: '8px 12px' }}>Share via Email</button>
      </a>
      {canWebShare && (
        <button onClick={handleWebShare} style={{ padding: '8px 12px' }}>Share</button>
      )}
      <button onClick={handleCopy} style={{ padding: '8px 12px' }}>Copy Link</button>
    </div>
  )
}
