// MarwanaOS Community — lesgalerij (WP-SHARE-26).
//
// Haalt de publieke community-listing op via de same-origin
// /les-api-proxy (functions/les-api → backend /public/share/gallery)
// en rendert kaarten in #gallery-grid. Items linken naar /les/<ref> —
// de gallery_ref ís de bearer-ref, resolve_link accepteert 'm net als
// een gewoon token (password/revocation applies server-side).
//
// Volledig client-side, geen secrets, geen externe requests buiten
// de eigen API-proxy. Faalde/laad-statussen zijn nette tekst — de
// sectie verdwijnt nooit hard.

(function () {
  'use strict'

  var grid = document.getElementById('gallery-grid')
  if (!grid) return

  var lang = (document.documentElement.lang || 'en').slice(0, 2)
  var NL = lang === 'nl'
  var T = NL ? {
    loading: 'Lessen laden…',
    empty: 'Nog geen lessen in de community-galerij. Lesmakers kunnen een gedeelde les.opt-in via “Zet in Community” in de MarwanaOS-app.',
    error: 'De galerij is tijdelijk niet beschikbaar. Probeer het later opnieuw.',
    by: 'door',
    editable: 'Bewerkbaar',
    protected: 'Wachtwoord',
    open: 'Les openen',
    more: 'Alles bekijken',
  } : {
    loading: 'Loading lessons…',
    empty: 'No lessons in the community gallery yet. Lesson authors can opt in via “Add to Community” in the MarwanaOS app.',
    error: 'The gallery is temporarily unavailable. Please try again later.',
    by: 'by',
    editable: 'Editable',
    protected: 'Password',
    open: 'Open lesson',
    more: 'View all',
  }

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    })
  }

  function status(text) {
    grid.innerHTML = '<p class="gallery-status">' + esc(text) + '</p>'
  }

  function card(item) {
    var ref = encodeURIComponent(String(item.ref || ''))
    var pills = []
    if (item.permission === 'editor') {
      pills.push('<span class="status-pill status-beta gallery-pill-edit">' + esc(T.editable) + '</span>')
    }
    if (item.has_password) {
      pills.push('<span class="status-pill gallery-pill-lock">' + esc(T.protected) + '</span>')
    }
    var type = item.doc_type ? '<span class="gallery-type">' + esc(item.doc_type) + '</span>' : ''
    return '<a class="community-card gallery-card" href="/les/' + ref + '">' +
      '<span class="gallery-card-top"><span class="community-icon">✎</span>' + type + '</span>' +
      '<h3>' + esc(item.title || T.open) + '</h3>' +
      '<p class="gallery-author">' + esc(T.by) + ' ' + esc(item.author || '—') + '</p>' +
      '<span class="gallery-foot"><span class="gallery-pills">' + pills.join('') + '</span>' +
      '<span class="text-link gallery-open">' + esc(T.open) + ' <span>→</span></span></span>' +
      '</a>'
  }

  fetch('/les-api/public/share/gallery?limit=24', {
    headers: { 'Accept': 'application/json' },
    credentials: 'omit',
    cache: 'no-store',
  })
    .then(function (r) {
      if (!r.ok) throw new Error('http_' + r.status)
      return r.json()
    })
    .then(function (data) {
      var items = (data && Array.isArray(data.items)) ? data.items : []
      if (!items.length) { status(T.empty); return }
      grid.innerHTML = items.map(card).join('')
      var total = Number(data.total) || items.length
      if (total > items.length) {
        grid.insertAdjacentHTML('beforeend',
          '<p class="gallery-status gallery-more">' + esc(T.more) + ': ' + total + '</p>')
      }
    })
    .catch(function () { status(T.error) })
})()
