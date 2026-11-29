/* =========================================================
   Card popup  (popup.js)
   Add  data-popup  to any card -> clicking it opens a focused box
   (instead of going to another page).

   The box reads from the card itself:
     image   -> first <img>        (or data-popup-img="path/to/bigger.jpg")
     title   -> first <h4>/<h3>/<h2>
     price   -> .price
     date    -> .date  (month text + <span>day</span>)
     details -> a hidden  <div class="popup-more"> ... </div>  inside the card
   ========================================================= */
(function () {
  'use strict';

  var overlay, els = {}, lastFocus = null;

  function build() {
    if (overlay) return;
    overlay = document.createElement('div');
    overlay.className = 'popup-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-labelledby', 'popup-title');
    overlay.innerHTML =
      '<div class="popup-card">' +
        '<button type="button" class="popup-close" aria-label="Close">&times;</button>' +
        '<div class="popup-scroll">' +
          '<div class="popup-media">' +
            '<img class="popup-img" alt="">' +
            '<span class="popup-price"></span>' +
            '<div class="popup-date"><small></small><strong></strong></div>' +
          '</div>' +
          '<div class="popup-body">' +
            '<h3 class="popup-title" id="popup-title"></h3>' +
            '<div class="popup-extra"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    els.scroll = overlay.querySelector('.popup-scroll');
    els.img    = overlay.querySelector('.popup-img');
    els.price  = overlay.querySelector('.popup-price');
    els.date   = overlay.querySelector('.popup-date');
    els.month  = els.date.querySelector('small');
    els.day    = els.date.querySelector('strong');
    els.title  = overlay.querySelector('.popup-title');
    els.extra  = overlay.querySelector('.popup-extra');
    els.close  = overlay.querySelector('.popup-close');

    els.close.addEventListener('click', close);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });  // click outside
    els.extra.addEventListener('click', function (e) {                                       // dummy links (#) shouldn't jump
      var a = e.target.closest('a');
      if (a && a.getAttribute('href') === '#') e.preventDefault();
    });
  }

  function open(card) {
    build();

    var img   = card.querySelector('img');
    var title = card.querySelector('h4, h3, h2');
    var price = card.querySelector('.price');
    var dateEl = card.querySelector('.date h6') || card.querySelector('.date');
    var more  = card.querySelector('.popup-more');

    /* image */
    var src = card.getAttribute('data-popup-img') || (img && (img.currentSrc || img.src)) || '';
    els.img.src = src;
    els.img.alt = (img && img.alt) || (title ? title.textContent.trim() : '');
    els.media = els.img.parentNode;
    els.img.style.display = src ? '' : 'none';

    /* title */
    els.title.textContent = title ? title.textContent.trim() : '';

    /* price badge */
    var priceText = price ? price.textContent.trim() : '';
    els.price.textContent = priceText;
    els.price.style.display = priceText ? '' : 'none';

    /* date badge: "Nov <span>12</span>" -> NOV / 12 */
    var month = '', day = '';
    if (dateEl) {
      var span = dateEl.querySelector('span');
      day = span ? span.textContent.trim() : '';
      month = Array.prototype.filter.call(dateEl.childNodes, function (n) { return n.nodeType === 3; })
        .map(function (n) { return n.textContent; }).join(' ').trim();
    }
    els.month.textContent = month;
    els.day.textContent = day;
    els.date.style.display = (month || day) ? '' : 'none';

    /* details: the hidden .popup-more block, or the card's own paragraph as a fallback */
    els.extra.innerHTML = '';
    if (more) {
      els.extra.innerHTML = more.innerHTML;
    } else {
      var p = card.querySelector('p');
      if (p) {
        var d = document.createElement('p');
        d.className = 'popup-desc';
        d.textContent = p.textContent.trim();
        els.extra.appendChild(d);
      }
    }

    /* show */
    lastFocus = document.activeElement;
    els.scroll.scrollTop = 0;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('popup-open');
    els.close.focus({ preventScroll: true });
  }

  function close() {
    if (!overlay || !overlay.classList.contains('is-open')) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('popup-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* click on any [data-popup] card (image, title link, anywhere on it) */
  document.addEventListener('click', function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;  // let "open in new tab" work
    var card = e.target.closest('[data-popup]');
    if (!card) return;
    e.preventDefault();
    open(card);
  });

  document.addEventListener('keydown', function (e) {
    if (!overlay || !overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {                                   // keep keyboard focus inside the box
      var f = overlay.querySelectorAll('button, a[href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();