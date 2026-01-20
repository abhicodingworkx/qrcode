import { useEffect } from 'react'

function isAndroid(ua: string) {
  return /Android/i.test(ua)
}

function isIOS(ua: string) {
  return /(iPhone|iPad|iPod)/i.test(ua)
}

export default function RedirectPage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const android = params.get('android')
    const ios = params.get('ios')
    const ua = navigator.userAgent

    // Only auto-redirect on mobile devices; show fallback links on desktop
    let target = ''
    if (isIOS(ua)) {
      target = ios || ''
    } else if (isAndroid(ua)) {
      target = android || ''
    }

    if (target) {
      window.location.replace(target)
    }
  }, [])

  return (
    <div style={{ padding: 24 }}>
      <h2>Redirecting…</h2>
      <p>If redirection does not start, choose a link below:</p>
      <ul>
        <li>
          <a href={new URLSearchParams(window.location.search).get('android') || '#'}>
            Open Google Play
          </a>
        </li>
        <li>
          <a href={new URLSearchParams(window.location.search).get('ios') || '#'}>
            Open Apple App Store
          </a>
        </li>
      </ul>
    </div>
  )
}
