(function () {
  'use strict';

  var config = window.SITE_CONFIG || { videoId: '', links: {} };
  var screens = window.SCREENS || [];

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else if (k === 'html') node.innerHTML = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }

  function iconSvg(id) {
    return '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var toggle = document.querySelector('.nav__toggle');
    var links = document.getElementById('nav-links');
    if (!toggle || !links) return;

    function setOpen(open) {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
  }

  /* ---------- Gallery tabs ---------- */
  var activeGroup = null;

  function renderPanel(panel, group) {
    activeGroup = group;
    panel.innerHTML = '';
    var grid = el('div', { class: 'shots shots--' + group.kind });
    group.items.forEach(function (item, i) {
      var img = el('img', { src: item.src, width: item.w, height: item.h, alt: item.caption, loading: 'lazy', decoding: 'async' });
      var frame;
      if (group.kind === 'mobile') {
        frame = el('div', { class: 'phone' }, [img]);
      } else {
        frame = el('div', { class: 'browser' }, [el('div', { class: 'browser__bar', html: '<i></i><i></i><i></i>' }), img]);
      }
      var btn = el('button', { class: 'shot__btn', type: 'button', 'aria-label': 'Enlarge: ' + item.caption, 'data-index': i }, [frame]);
      grid.appendChild(el('figure', { class: 'shot' }, [btn, el('figcaption', { text: item.caption })]));
    });
    panel.appendChild(grid);
  }

  function initGallery() {
    var root = document.querySelector('[data-gallery]');
    if (!root || !screens.length) return;
    var tablist = root.querySelector('.tabs');
    var panel = root.querySelector('.gallery__panel');
    panel.id = 'gallery-panel';

    var tabs = screens.map(function (group, i) {
      var tab = el('button', {
        class: 'tab', type: 'button', role: 'tab', id: 'tab-' + group.id,
        'aria-selected': 'false', 'aria-controls': 'gallery-panel', tabindex: '-1',
        html: group.label + ' <span class="tab__count">' + group.items.length + '</span>'
      });
      tab.addEventListener('click', function () { select(i, false); });
      tablist.appendChild(tab);
      return tab;
    });

    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', tabs[i].id);
      renderPanel(panel, screens[i]);
      tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focus) tabs[i].focus();
    }

    tablist.addEventListener('keydown', function (e) {
      var cur = tabs.indexOf(document.activeElement);
      if (cur < 0) return;
      var next = null;
      if (e.key === 'ArrowRight') next = (cur + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (cur - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); select(next, true); }
    });

    panel.addEventListener('click', function (e) {
      var btn = e.target.closest('.shot__btn');
      if (btn) openLightbox(Number(btn.getAttribute('data-index')), btn);
    });

    select(0, false);
  }

  /* ---------- Lightbox ---------- */
  var lb, lbImg, lbCap, lbIndex = 0, lbReturn = null;

  function showLightboxItem() {
    var item = activeGroup.items[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbImg.width = item.w;
    lbImg.height = item.h;
    lbCap.textContent = item.caption + '  (' + (lbIndex + 1) + ' / ' + activeGroup.items.length + ')';
  }
  function step(d) {
    var n = activeGroup.items.length;
    lbIndex = (lbIndex + d + n) % n;
    showLightboxItem();
  }
  function openLightbox(index, returnFocus) {
    if (!lb || typeof lb.showModal !== 'function') {
      window.open(activeGroup.items[index].src, '_blank', 'noopener');
      return;
    }
    lbIndex = index;
    lbReturn = returnFocus;
    showLightboxItem();
    lb.showModal();
    document.body.style.overflow = 'hidden';
  }

  function initLightbox() {
    lb = document.querySelector('.lightbox');
    if (!lb) return;
    lbImg = lb.querySelector('img');
    lbCap = lb.querySelector('figcaption');
    lb.querySelector('.lightbox__close').addEventListener('click', function () { lb.close(); });
    lb.querySelector('.lightbox__prev').addEventListener('click', function () { step(-1); });
    lb.querySelector('.lightbox__next').addEventListener('click', function () { step(1); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
    // click on backdrop (outside figure/buttons) closes
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lightbox__fig')) lb.close();
    });
    lb.addEventListener('close', function () {
      document.body.style.overflow = '';
      if (lbReturn) lbReturn.focus();
    });
  }

  /* ---------- Video ---------- */
  function initVideo() {
    var box = document.querySelector('[data-video]');
    var id = (config.videoId || '').trim();
    if (!box || !/^[\w-]{6,20}$/.test(id)) return;

    box.classList.add('has-video');
    box.innerHTML = '';
    var thumb = el('img', { src: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', alt: '', loading: 'lazy' });
    thumb.addEventListener('error', function () { thumb.remove(); });
    var btn = el('button', { class: 'video__play', type: 'button', 'aria-label': 'Play the Bharat Udyog walkthrough video' }, [thumb]);
    btn.appendChild(el('span', { html: iconSvg('i-play') }));
    btn.addEventListener('click', function () {
      var iframe = el('iframe', {
        src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0',
        title: 'Bharat Udyog walkthrough',
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
        allowfullscreen: ''
      });
      box.replaceChild(iframe, btn);
      iframe.focus();
    });
    box.appendChild(btn);
  }

  /* ---------- Footer links ---------- */
  function initLinks() {
    var links = config.links || {};
    document.querySelectorAll('[data-link]').forEach(function (li) {
      var url = (links[li.getAttribute('data-link')] || '').trim();
      if (/^https?:\/\//.test(url)) li.querySelector('a').href = url;
      else li.remove();
    });
    var list = document.querySelector('[data-links]');
    if (list && !list.children.length) list.remove();
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (n) { io.observe(n); });
  }

  initNav();
  initGallery();
  initLightbox();
  initVideo();
  initLinks();
  initReveal();
})();
