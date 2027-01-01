// Says once that this page was opened: which page, the site that linked here, and the ?from= tag. No cookie. What is kept is said in Privacy.
(() => {
  const go = () => setTimeout(() => {
    try {
      const n = navigator; if (n.doNotTrack === '1' || n.globalPrivacyControl || n.webdriver) return
      let from = ''; try { const h = new URL(document.referrer).hostname; if (h !== location.hostname) from = h } catch { /* typed the address */ }
      const at = location.pathname.replace(/\.html$/, '').replace(/^\/index$/, '/').replace(/(.)\/$/, '$1')
      fetch('https://app.heysprig.com/api/visit', { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, body: JSON.stringify({ at, from: from.slice(0, 80), tag: (new URLSearchParams(location.search).get('from') || '').slice(0, 40) }) }).catch(() => {})
    } catch { /* never in the way */ }
  }, 0)
  const loaded = () => (document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }))
  if (document.prerendering) document.addEventListener('prerenderingchange', loaded, { once: true }); else loaded()
})()
// From a Google or Meta ad: keeps the code in its link for 90 days, for sign-up. Only Sprig's own server reads it. Nothing from an ad company runs here. Said in Privacy.
;(() => {
  try {
    const n = navigator; if (n.doNotTrack === '1' || n.globalPrivacyControl) return
    const q = new URLSearchParams(location.search), got = ['gclid', 'gbraid', 'wbraid', 'fbclid'].map(k => [k, q.get(k) || '']).filter(([, v]) => /^[A-Za-z0-9][\w.-]{0,499}$/.test(v)); if (!got.length) return
    document.cookie = `sprig-ad=${new URLSearchParams([...got, ['at', String(Date.now())]])}; Domain=heysprig.com; Path=/; Max-Age=7776000; Secure; SameSite=Lax`
  } catch { /* never in the way */ }
})()
