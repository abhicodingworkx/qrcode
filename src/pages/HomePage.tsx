import { useMemo, useRef, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import ShareButtons from '../components/ShareButtons'

const ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.roche.mobileverification.roche'
const IOS_URL = 'https://apps.apple.com/in/app/mobile-verification-roche/id1248444488'

export default function HomePage() {
  const [title, setTitle] = useState('Roche Mobile Verification')
  const [androidUrl, setAndroidUrl] = useState(ANDROID_URL)
  const [iosUrl, setIosUrl] = useState(IOS_URL)

  const canvasId = 'qr-canvas'

  // Single QR that handles both platforms via /redirect
  const redirectUrl = useMemo(() => {
    const origin = window.location.origin
    const url = new URL('/redirect', origin)
    url.searchParams.set('android', androidUrl)
    url.searchParams.set('ios', iosUrl)
    return url.toString()
  }, [androidUrl, iosUrl])

  const handleDownload = () => {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null
    if (!canvas) return
    const pngUrl = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = pngUrl
    link.download = 'qr-code.png'
    link.click()
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 16 }}>
      <h1>{title}</h1>
      <p>Scan the QR to be redirected to the correct app store based on the device.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
        <label>
          Title
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="QR Title"
            style={{ width: '100%', padding: 8 }}
          />
        </label>
        <label>
          Android (Google Play) URL
          <input
            value={androidUrl}
            onChange={(e) => setAndroidUrl(e.target.value)}
            placeholder="https://play.google.com/..."
            style={{ width: '100%', padding: 8 }}
          />
        </label>
        <label>
          iOS (App Store) URL
          <input
            value={iosUrl}
            onChange={(e) => setIosUrl(e.target.value)}
            placeholder="https://apps.apple.com/..."
            style={{ width: '100%', padding: 8 }}
          />
        </label>
      </div>

      <div style={{ display: 'flex', gap: 24, alignItems: 'center', marginTop: 16 }}>
        <div style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
          <QRCodeCanvas id={canvasId} value={redirectUrl} size={256} includeMargin />
          <div style={{ marginTop: 8, textAlign: 'center' }}>
            <button onClick={handleDownload} style={{ padding: '8px 12px' }}>Download PNG</button>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <h3>Share</h3>
          <ShareButtons title={title} url={redirectUrl} />
          <div style={{ marginTop: 12 }}>
            <small>Direct URL: <a href={redirectUrl} target="_blank" rel="noreferrer">{redirectUrl}</a></small>
          </div>
        </div>
      </div>
    </div>
  )
}
