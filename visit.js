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
