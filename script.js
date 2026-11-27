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

const carpets = [
  {
    size: "5 × 7 ft",
    desc: "Traditional Pakistani hand-knotted carpet featuring a rich red base, intricate floral motifs and elegant golden detailing. A beautiful choice for living rooms and traditional interiors."
  },
  {
    size: "4 × 6 ft",
    desc: "Hand-knotted carpet with a deep red and navy colour combination, detailed geometric patterns and a traditional Balochi-inspired design."
  },
  {
    size: "6 × 9 ft",
    desc: "Elegant hand-knotted carpet featuring a soft beige base, intricate central medallion and delicate traditional floral patterns."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet with a warm beige background, rich red borders and a detailed central floral medallion. Ideal for adding a traditional touch to your interior."
  },
  {
    size: "4 × 6 ft",
    desc: "Beautiful hand-knotted carpet featuring an ivory base, intricate floral detailing and a classic traditional design."
  },
  {
    size: "3 × 5 ft",
    desc: "Hand-knotted carpet with vibrant red, blue and orange geometric patterns, inspired by traditional Pakistani Balochi designs."
  },
  {
    size: "2 × 3 ft",
    desc: "Compact hand-knotted carpet featuring a bold central medallion and traditional red and blue detailing."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet with a rich turquoise base, detailed geometric motifs and an elegant traditional border."
  },
  {
    size: "4 × 6 ft",
    desc: "Traditional hand-knotted carpet featuring a deep red base, a decorative central medallion and intricate border detailing."
  },
  {
    size: "6 × 9 ft",
    desc: "Elegant hand-knotted carpet with a cream base, delicate floral patterns and a beautifully detailed central medallion."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet featuring a dark base with intricate traditional motifs and a rich combination of red, beige and golden tones."
  },
  {
    size: "4 × 6 ft",
    desc: "Beautiful hand-knotted carpet with a rich red base, intricate floral motifs and a decorative traditional border."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet featuring a warm red and brown colour palette, detailed traditional patterns and an elegant central design."
  },
  {
    size: "6 × 9 ft",
    desc: "Traditional hand-knotted carpet with an ivory base, intricate geometric detailing and a beautiful decorative border."
  },
  {
    size: "4 × 6 ft",
    desc: "Hand-knotted carpet featuring a warm terracotta base, traditional geometric motifs and an elegant rustic appearance."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet with a rich red base, intricate traditional motifs and a detailed decorative border."
  },
  {
    size: "6 × 9 ft",
    desc: "Elegant hand-knotted carpet featuring a rich red base, a decorative central medallion and intricate traditional floral detailing."
  },
  {
    size: "4 × 6 ft",
    desc: "Soft pink hand-knotted carpet with a minimal design and a delicate border, ideal for bedrooms and contemporary interiors."
  },
  {
    size: "3 × 5 ft",
    desc: "Traditional oval hand-knotted carpet featuring a cream base, rich red detailing and a decorative central medallion."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet featuring a warm beige base, intricate floral motifs and an elegant traditional border."
  },
  {
    size: "6 × 9 ft",
    desc: "Traditional hand-knotted carpet with a rich red central medallion, intricate floral detailing and a beautifully patterned border."
  },
  {
    size: "4 × 6 ft",
    desc: "Hand-knotted carpet featuring a vibrant red and cream colour combination, intricate floral motifs and a traditional decorative border."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet with a blue and orange colour combination, detailed geometric patterns and a traditional Pakistani-inspired design."
  },
  {
    size: "4 × 6 ft",
    desc: "Traditional hand-knotted carpet featuring a warm brown base, intricate geometric motifs and an elegant decorative border."
  },
  {
    size: "6 × 9 ft",
    desc: "Elegant hand-knotted carpet with a cream and golden colour palette, detailed floral motifs and a beautiful central medallion."
  },
  {
    size: "5 × 7 ft",
    desc: "Hand-knotted carpet featuring a rich red base, intricate traditional motifs and an elegant decorative border."
  }
];

const gallery = document.getElementById("gallery");

carpets.forEach((carpet, index) => {
  const number = String(index + 1).padStart(2, "0");

  const tile = document.createElement("div");
  tile.className = "carpet-card";

  tile.innerHTML = `
    <button class="tile" type="button"
      aria-label="View carpet ${index + 1} full screen">
      <img src="images/carpet-${number}.webp"
        alt="Hand-knotted carpet ${index + 1}"
        loading="lazy">
    </button>

    <div class="carpet-info">
      <h3>Carpet ${index + 1}</h3>
      <p>${carpet.desc}</p>
      <p class="carpet-size">
        <strong>Size:</strong> ${carpet.size}
      </p>
      <p class="carpet-work">
        <strong>Work:</strong> Hand Knotted
      </p>
    </div>
  `;

  gallery.appendChild(tile);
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
