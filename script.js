(function () {
  'use strict';

  // Current year in footer
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  // Smooth scroll for the hero button
  document.querySelectorAll('[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ===== Lightbox =====
  var tiles = Array.prototype.slice.call(document.querySelectorAll('#gallery .tile'));
  var box = document.getElementById('lightbox');
  var img = document.getElementById('lbImg');
  var count = document.getElementById('lbCount');
  var btnClose = box.querySelector('.lb-close');
  var btnPrev = box.querySelector('.lb-prev');
  var btnNext = box.querySelector('.lb-next');
  var index = 0, lastFocus = null, startX = null;

  function show(i, animate) {
    index = (i + tiles.length) % tiles.length;
    var src = tiles[index].querySelector('img');
    function apply() {
      img.src = src.currentSrc || src.src;
      img.alt = src.alt;
      count.textContent = (index + 1) + ' / ' + tiles.length;
      img.classList.remove('swap');
    }
    if (animate) { img.classList.add('swap'); setTimeout(apply, 180); } else { apply(); }
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i, false);
    box.hidden = false;
    requestAnimationFrame(function () { box.classList.add('open'); });
    document.body.classList.add('lb-open');
    btnClose.focus();
  }

  function close() {
    box.classList.remove('open');
    document.body.classList.remove('lb-open');
    setTimeout(function () { box.hidden = true; img.src = ''; }, 350);
    if (lastFocus) lastFocus.focus();
  }

  tiles.forEach(function (t, i) { t.addEventListener('click', function () { open(i); }); });
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function (e) { e.stopPropagation(); show(index - 1, true); });
  btnNext.addEventListener('click', function (e) { e.stopPropagation(); show(index + 1, true); });

  // Click outside the image closes
  box.addEventListener('click', function (e) {
    if (e.target === box) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1, true);
    else if (e.key === 'ArrowRight') show(index + 1, true);
    else if (e.key === 'Tab') {
      var f = [btnClose, btnPrev, btnNext];
      var pos = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(pos + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  // Swipe on touch screens
  box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1), true);
    startX = null;
  }, { passive: true });
})();
