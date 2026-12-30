/* ═════════ DATA — edit this part ═════════
   PROJECTS: each project page   CARDS: the numbered grid (image: null = big text card)
   STATEMENT: the big sentence ({0},{1}… show INLINE pictures)   w/h = picture size in pixels */

var STATEMENT = "Cairo-based photographer shooting concerts, portraits and street moments, then grading every frame in Photoshop and";

var INLINE = [
  {
    "src": "img/photography/01.jpeg",
    "w": 888,
    "h": 1600,
    "alt": "Photograph 1"
  },
  {
    "src": "img/photography/02.jpeg",
    "w": 720,
    "h": 1280,
    "alt": "Photograph 2"
  },
  {
    "src": "img/photography/03.jpeg",
    "w": 900,
    "h": 1600,
    "alt": "Photograph 3"
  },
  {
    "src": "img/photography/04.jpeg",
    "w": 960,
    "h": 1280,
    "alt": "Photograph 4"
  },
  {
    "src": "img/photography/05.jpeg",
    "w": 960,
    "h": 1280,
    "alt": "Photograph 5"
  },
  {
    "src": "img/photography/06.jpeg",
    "w": 854,
    "h": 1280,
    "alt": "Photograph 6"
  },
];

var SERVICES = [
  [
    "Concert photography",
    "Shooting live shows and the moments around the stage."
  ],
  [
    "Portraits",
    "Portraits of people and artists."
  ],
  [
    "Street",
    "Street moments as they happen."
  ],
  [
    "Editing + colour grading",
    "Post-processing and colour grading in Adobe Photoshop."
  ]
];

var CLIENTS = [];

var EXPERIENCE = [];

var CARDS = [
  {
    "project": "concerts",
    "tags": [
      "Concert"
    ],
    "title": "Frame 01",
    "sub": "Shot and graded",
    "year": "",
    "image": {
      "src": "img/photography/01.jpeg",
      "w": 888,
      "h": 1600,
      "alt": "Photograph 1"
    }
  },
  {
    "project": "concerts",
    "tags": [
      "Concert"
    ],
    "title": "Frame 02",
    "sub": "Shot and graded",
    "year": "",
    "image": {
      "src": "img/photography/02.jpeg",
      "w": 720,
      "h": 1280,
      "alt": "Photograph 2"
    }
  },
  {
    "project": "concerts",
    "tags": [
      "Concert"
    ],
    "title": "Frame 03",
    "sub": "Shot and graded",
    "year": "",
    "image": {
      "src": "img/photography/03.jpeg",
      "w": 900,
      "h": 1600,
      "alt": "Photograph 3"
    }
  },
  {
    "project": "landscapes",
    "tags": [
      "Landscape"
    ],
    "title": "Frame 04",
    "sub": "Shot and graded",
    "year": "",
    "image": {
      "src": "img/photography/04.jpeg",
      "w": 960,
      "h": 1280,
      "alt": "Photograph 4"
    }
  },
  {
    "project": "landscapes",
    "tags": [
      "Landscape"
    ],
    "title": "Frame 05",
    "sub": "Shot and graded",
    "year": "",
    "image": {
      "src": "img/photography/05.jpeg",
      "w": 960,
      "h": 1280,
      "alt": "Photograph 5"
    }
  },
  {
    "project": "Portraits",
    "tags": [
      "Portrait"
    ],
    "title": "Frame 06",
    "sub": "Shot and graded",
    "year": "",
    "image": {
      "src": "img/photography/06.jpeg",
      "w": 854,
      "h": 1280,
      "alt": "Photograph 6"
    }
  },
    {
    "project": "Portraits",
    "tags": [
      "Portrait"
    ],
    "title": "Frame 07",
    "sub": "Shot and graded",
    "year": "",
    "image": {
      "src": "assets/photography/09.jpg",
      "w": 854,
      "h": 1280,
      "alt": "Photograph 6"
    }
  },
      {
    "project": "Color Grading",
    "tags": [
      "coloring"
    ],
    "title": "",
    "sub": "image graded",
    "year": "",
    "image": {
      "src": "assets/photography/edit4.jpg",
      "w": 854,
      "h": 1280,
      "alt": "Photograph 6"
    }
  },
        {
    "project": "Color Grading",
    "tags": [
      "coloring"
    ],
    "title": "",
    "sub": "image graded and editing",
    "year": "",
    "image": {
      "src": "assets/photography/edit5.jpeg",
      "w": 854,
      "h": 1280,
      "alt": "Photograph 6"
    }
  },
          {
    "project": "BTS Sessions",
    "tags": [
      "BTS", "DIGI CAM"
    ],
    "title": "",
    "sub": "frames from behind the scenes",
    "year": "",
    "image": {
      "src": "assets/photography/bts2.jpeg",
      "w": 854,
      "h": 1280,
      "alt": "Photograph 6"
    }
  }
 
];

var PROJECTS = [
  {
    "id": "concerts",
    "title": "Concerts",
    "short": "Live shows and performers.",
    "about": "Live moments from concerts, shot on a Digi Cam, iPhone and rented professional cameras, then edited and colour graded in Photoshop.",
    "images": [
      {
        "src": "img/photography/01.jpeg",
        "w": 888,
        "h": 1600,
        "alt": "Photograph 1"
      },
      {
        "src": "img/photography/02.jpeg",
        "w": 720,
        "h": 1280,
        "alt": "Photograph 2"
      },
      {
        "src": "img/photography/03.jpeg",
        "w": 900,
        "h": 1600,
        "alt": "Photograph 3"
      }
    ]
  },
  {
    "id": "landscapes",
    "title": "Landscapes",
    "short": "Open places and light.",
    "about": "Open landscapes and light, edited and colour graded in Adobe Photoshop.",
    "images": [
      {
        "src": "img/photography/04.jpeg",
        "w": 960,
        "h": 1280,
        "alt": "Photograph 4"
      },
      {
        "src": "img/photography/05.jpeg",
        "w": 960,
        "h": 1280,
        "alt": "Photograph 5"
      },
      {
        "src": "img/photography/08.png",
        "w": 854,
        "h": 1280,
        "alt": "Photograph 6"
      }
    ]
  },
    {
    "id": "Portraits",
    "title": "Portraits",
    "short": "Close-up shots and human interest.",
    "about": "Intimate portraits capturing emotions and stories, edited and colour graded in Photoshop.",
    "images": [
      {
        "src": "img/photography/06.jpeg",
        "w": 888,
        "h": 1600,
        "alt": "Photograph 1"
      },
      {
        "src": "assets/photography/10.jpg",
        "w": 600,
        "h": 1000,
        "alt": "Photograph 2"
      },
      {
        "src": "assets/photography/09.jpg",
        "w": 900,
        "h": 1600,
        "alt": "Photograph 3"
      }
    ]
  },
   {
    "id": "BTS Sessions",
    "title": "BTS Sessions",
    "short": "Behind-the-scenes moments.",
    "about": "capturing the essence of behind-the-scenes moments,documenting the creative process and the people involved",
    "images": [
      {
        "src": "assets/photography/bts2.jpeg",
        "w": 888,
        "h": 1600,
        "alt": "Photograph 1"
      },
      {
        "src": "assets/photography/bts3.jpeg",
        "w": 600,
        "h": 1000,
        "alt": "Photograph 2"
      },
      {
        "src": "assets/photography/bts5.jpeg",
        "w": 900,
        "h": 1600,
        "alt": "Photograph 3"
      }
    ]
  },
     {
    "id": "Color Grading",
    "title": "Color Grading",
    "short": "Enhancing images with color correction.",
    "about": "Fine-tuning colors and tones to create a cohesive visual style, edited in Adobe Photoshop.",
    "images": [
      {
        "src": "assets/photography/edit4.jpg",
        "w": 888,
        "h": 1600,
        "alt": "Photograph 1"
      },
      {
        "src": "assets/photography/edit5.jpeg",
        "w": 600,
        "h": 1000,
        "alt": "Photograph 2"
      },
      {
        "src": "assets/photography/edit6.jpeg  ",
        "w": 900,
        "h": 1600,
        "alt": "Photograph 3"
      }
    ]
  },
];

var WALL = [
  {
    "src": "img/photography/01.jpeg",
    "w": 888,
    "h": 1600,
    "alt": "Photograph 1"
  },
  {
    "src": "img/photography/02.jpeg",
    "w": 720,
    "h": 1280,
    "alt": "Photograph 2"
  },
  {
    "src": "img/photography/03.jpeg",
    "w": 900,
    "h": 1600,
    "alt": "Photograph 3"
  },
  {
    "src": "img/photography/04.jpeg",
    "w": 960,
    "h": 1280,
    "alt": "Photograph 4"
  },
  {
    "src": "img/photography/05.jpeg",
    "w": 960,
    "h": 1280,
    "alt": "Photograph 5"
  },
  {
    "src": "img/photography/06.jpeg",
    "w": 854,
    "h": 1280,
    "alt": "Photograph 6"
  }
];

/* ═════════ below here is the page machinery — edit the DATA above ═════════ */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* pictures: lazy, then fade in */
  function img(item, eager) {
    var i = el('img', 'fade');
    i.alt = item.alt || ''; i.width = item.w; i.height = item.h; i.decoding = 'async';
    if (!eager) i.loading = 'lazy';
    i.onload = i.onerror = function () { i.classList.add('on'); };
    i.src = item.src;
    return i;
  }

  /* theme + menu */
  $('#theme').onclick = function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  };
  $('.menu').onclick = function () {
    var open = $('.nav').classList.toggle('open');
    $('.menu').setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  $('.nav').addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      $('.nav').classList.remove('open');
      $('.menu').setAttribute('aria-expanded', 'false');
    }
  });

  /* typed title */
  var h = $('#page-title'), text = h.textContent, n = 0;
  if (!reduce) {
    h.setAttribute('aria-label', text);
    var done = el('span', 'done'), rest = el('span', 'rest');
    h.textContent = ''; h.appendChild(done); h.appendChild(rest);
    (function tick() { done.textContent = text.slice(0, n); rest.textContent = text.slice(n); if (n++ < text.length) setTimeout(tick, 80); })();
  }
  Array.prototype.forEach.call(document.querySelectorAll('.wave'), function (w) {
    for (var k = 0; k < 9; k++) { var d = el('i'); d.style.animationDelay = (k % 5) * -.23 + 's'; w.appendChild(d); }
  });

  /* Cairo time */
  function clock() {
    var t = $('#clock');
    if (t) t.textContent = 'Cairo — ' + new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit' });
  }
  clock(); setInterval(clock, 30000);

  /* full-screen viewer */
  var viewer = $('.viewer'), big = $('img', viewer), list = [], at = 0;
  function show(items, k) { list = items; at = (k + items.length) % items.length; big.src = list[at].src; big.alt = list[at].alt || ''; viewer.hidden = false; }
  $('.x', viewer).onclick = function () { viewer.hidden = true; };
  $('.prev', viewer).onclick = function () { show(list, at - 1); };
  $('.nxt', viewer).onclick = function () { show(list, at + 1); };
  viewer.onclick = function (e) { if (e.target === viewer) viewer.hidden = true; };
  var x0 = null;
  viewer.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(list, at + (d < 0 ? 1 : -1)); });

  /* featured slider */
  var f = 0;
  function feature() {
    var p = PROJECTS.filter(function (q) { return q.images.length >= 3; });
    if (!p.length) return;
    var cur = p[f % p.length], nxt = p[(f + 1) % p.length];
    $('#f-name').textContent = cur.title;
    $('#f-about').textContent = cur.short;
    $('#f-count').textContent = pad(f % p.length + 1) + ' / ' + pad(p.length) + ' next';
    $('#f-next').textContent = nxt.title;
    var strip = $('.strip'); strip.textContent = ''; strip.scrollLeft = 0;
    cur.images.slice(0, 3).forEach(function (im, k) {
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Open ' + cur.title + ' image ' + (k + 1));
      b.appendChild(img(im, true)); b.onclick = function () { show(cur.images, k); };
      strip.appendChild(b);
    });
  }
  $('.next').onclick = function () { f++; feature(); };
  feature();

  /* statement pictures: each {0} {1}… in STATEMENT becomes one */
  STATEMENT.split(/(\{\d+\})/).forEach(function (part) {
    var m = part.match(/^\{(\d+)\}$/);
    if (m && INLINE[m[1]]) $('.statement').appendChild(img(INLINE[m[1]]));
    else $('.statement').appendChild(document.createTextNode(part));
  });

  /* numbered grid (fills the shortest column) */
  var grid = $('.grid'), lastCols = 0;
  function build() {
    var count = innerWidth > 1300 ? 5 : innerWidth > 950 ? 4 : innerWidth > 720 ? 3 : innerWidth > 520 ? 2 : 1;
    if (count === lastCols) return;
    lastCols = count; grid.textContent = '';
    var cols = [], tall = [];
    for (var c = 0; c < count; c++) { cols.push(grid.appendChild(el('div', 'col'))); tall.push(0); }
    CARDS.forEach(function (card, k) {
      var p = PROJECTS.filter(function (q) { return q.id === card.project; })[0];
      var a = el('a', 'card'); a.href = '#p/' + p.id;
      var tags = el('div', 'tags'); tags.appendChild(el('b', '', pad(k + 1)));
      card.tags.forEach(function (t) { tags.appendChild(el('span', '', t)); });
      a.appendChild(tags);
      var height;
      if (card.image) {
        var im = card.image, ratio = Math.min(1.5, Math.max(.6, im.h / im.w));
        var ph = el('span', 'ph'); ph.style.aspectRatio = '1 / ' + ratio; ph.appendChild(img(im));
        a.appendChild(ph);
        var meta = el('p', 'mono'); meta.style.color = 'inherit';
        [card.title, card.sub, card.year].forEach(function (t) { if (t) { meta.appendChild(document.createTextNode(t)); meta.appendChild(el('br')); } });
        a.appendChild(meta); height = ratio + .5;
      } else {
        a.appendChild(el('h3', '', card.title));
        a.appendChild(el('p', 'mono', [card.sub, card.year].filter(Boolean).join(' — ')));
        height = .55;
      }
      var s = tall.indexOf(Math.min.apply(null, tall));
      cols[s].appendChild(a); tall[s] += height;
    });
  }

  /* archive wall */
  var wall = $('.wall'), wallCols = 0;
  function buildWall() {
    var count = innerWidth > 1100 ? 7 : innerWidth > 700 ? 4 : 3;
    if (count === wallCols) return;
    wallCols = count; wall.textContent = '';
    var cols = [];
    for (var c = 0; c < count; c++) cols.push(wall.appendChild(el('div', 'col')));
    var need = count * 6;
    for (var k = 0; k < Math.max(need, WALL.length); k++) {
      (function (j) {
        var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Open image');
        b.appendChild(img(WALL[j])); b.onclick = function () { show(WALL, j); };
        cols[k % count].appendChild(b);
      })(k % WALL.length);
    }
    drift();
  }
  function drift() {   // columns slide at different speeds while you scroll
    if (reduce) return;
    var r = wall.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    var t = (innerHeight - r.top) / (innerHeight + r.height);
    Array.prototype.forEach.call(wall.children, function (c, k) {
      var room = Math.max(0, c.offsetHeight - wall.offsetHeight);
      c.style.transform = 'translateY(' + -room * (k % 2 ? 1 - t * .8 : t * .8) + 'px)';
    });
  }
  addEventListener('scroll', function () { requestAnimationFrame(drift); }, { passive: true });
  addEventListener('resize', function () { build(); buildWall(); });
  build(); buildWall();

  /* services, clients, experience */
  SERVICES.forEach(function (s, k) {
    var row = el('div', 'service');
    row.appendChild(el('span', 'mono', pad(k + 1))); row.appendChild(el('h3', '', s[0])); row.appendChild(el('p', '', s[1]));
    $('#service-list').appendChild(row);
  });
  CLIENTS.forEach(function (c) {
    var box = el('div', 'client');
    if (c.logo) { var i = el('img'); i.src = c.logo; i.alt = ''; i.loading = 'lazy'; box.appendChild(i); }
    box.appendChild(el('span', '', c.name));
    $('#client-list').appendChild(box);
  });
  EXPERIENCE.forEach(function (j, k) {
    var row = el('div', 'job');
    row.appendChild(el('span', 'mono', pad(k + 1)));
    var logo = el('span', 'logo'); var i = el('img'); i.src = j.logo; i.alt = j.name + ' logo'; i.loading = 'lazy'; logo.appendChild(i);
    row.appendChild(logo); row.appendChild(el('h3', '', j.name)); row.appendChild(el('span', 'mono', j.years));
    $('#job-list').appendChild(row);
  });

  /* project view (#p/name) */
  var project = $('.project'), back = 0;
  function route() {
    var m = location.hash.match(/^#p\/([\w-]+)/);
    var k = m ? PROJECTS.map(function (p) { return p.id; }).indexOf(m[1]) : -1;
    viewer.hidden = true;
    if (k < 0) {
      if (!project.hidden) { project.hidden = true; document.body.style.overflow = ''; scrollTo({ top: back, behavior: 'instant' }); }
      return;
    }
    if (project.hidden) back = scrollY;
    var p = PROJECTS[k], nxt = PROJECTS[(k + 1) % PROJECTS.length];
    $('#p-title').textContent = p.title + '.';
    $('#p-about').textContent = p.about;
    $('#p-count').textContent = pad(k + 1) + ' / ' + pad(PROJECTS.length) + ' next';
    $('#p-next').textContent = nxt.title;
    $('#p-link').href = '#p/' + nxt.id;
    var shots = $('.shots'); shots.textContent = '';
    p.images.forEach(function (im, i) {
      var fig = el('figure'), b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Enlarge ' + (im.alt || 'image'));
      b.appendChild(img(im, i < 3)); b.onclick = function () { show(p.images, i); }; fig.appendChild(b);
      if (im.cap) fig.appendChild(el('figcaption', 'mono', im.cap));
      if (im.video) { var a = el('a', 'mono', '▶ watch the video'); a.href = im.video; a.target = '_blank'; a.rel = 'noopener'; fig.appendChild(a); }
      shots.appendChild(fig);
    });
    project.hidden = false; project.scrollTop = 0; document.body.style.overflow = 'hidden';
  }
  addEventListener('hashchange', route);
  addEventListener('keydown', function (e) {
    if (!viewer.hidden) {
      if (e.key === 'Escape') viewer.hidden = true;
      if (e.key === 'ArrowLeft') show(list, at - 1);
      if (e.key === 'ArrowRight') show(list, at + 1);
    } else if (e.key === 'Escape' && !project.hidden) location.hash = 'index';
  });
  route();
})();
