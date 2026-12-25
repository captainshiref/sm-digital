/* SM Digital Marketing — interactions + work rendering */
(function () {
  var lang = (document.documentElement.lang === 'en') ? 'en' : 'ar';
  var T = {
    ar: {
      problem: 'المشكلة', solution: 'الحل', result: 'النتيجة', ongoing: 'شغل مستمر',
      event: 'تغطية حدث', miss: 'بيانات ناقصة', noimg: 'مكان الصورة',
      missBody: 'الاسم والمكان والتاريخ بين قوسين مستنيين تأكيد من الكابتن. مبنكتبش أسماء عملاء أو تواريخ من عندنا.',
      pendingBrand: 'براند شغالين معاه دلوقتي. الاسم والنتيجة بين قوسين مستنيين من الكابتن.',
      pendingEvent: 'الحدث ده اتغطى. الاسم والمكان والتاريخ بين قوسين لحد ما الكابتن يأكد إن الاسم ينشر.'
    },
    en: {
      problem: 'Problem', solution: 'What we did', result: 'Result', ongoing: 'Ongoing',
      event: 'Event coverage', miss: 'Missing details', noimg: 'image slot',
      missBody: 'Names, places and dates in brackets are waiting on the captain. We do not put client names or dates in ourselves.',
      pendingBrand: 'A brand we currently work with. The name and result in brackets are waiting on the captain.',
      pendingEvent: 'This event was covered. Name, place and date stay in brackets until the captain confirms they can be published.'
    }
  }[lang];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function t(o) { return o ? (o[lang] || o.ar || '') : ''; }
  function img(base, file, alt, w, h) {
    return '<img src="' + base + file + '" alt="' + esc(alt) + '" width="' + (w || 800) + '" height="' + (h || 600) +
      '" loading="lazy" decoding="async">';
  }
  function meta(w) {
    return [t(w.field), t(w.place), t(w.date)].filter(function (x) { return x; }).join(' · ');
  }

  var works = (window.SM_WORKS || []);

  // ---------- brand cards (ongoing work) ----------
  var brands = document.getElementById('works-brand');
  if (brands && works.length) {
    var bb = brands.getAttribute('data-img') || '';
    brands.innerHTML = works.filter(function (w) { return w.group === 'brand'; }).map(function (w) {
      var cover = (w.images || [])[0];
      var res = (w.result && (w.result.ar || w.result.en))
        ? '<div class="b-result"><b>' + esc(t(w.result)) + '</b><span>' + esc(t(w.resultNote)) + '</span></div>'
        : (t(w.note) ? '<p class="b-note">' + esc(t(w.note)) + '</p>' : '');
      return '<article class="b-card' + (cover ? '' : ' b-card--bare') + '" id="w-' + esc(w.id) + '">' +
        (cover ? '<div class="b-media">' + img(bb, cover, t(w.name), 800, 600) +
          '<span class="b-tag">' + T.ongoing + '</span></div>' : '') +
        '<div class="b-body">' +
        (cover ? '' : '<span class="b-tag b-tag--in">' + T.ongoing + '</span>') +
        '<h3>' + esc(t(w.name)) + '</h3>' +
        '<p class="b-meta">' + esc(meta(w)) + '</p>' +
        '<p class="b-what">' + esc(t(w.what)) + '</p>' +
        (w.pending ? '<p class="b-note">[' + T.miss + '] ' + T.pendingBrand + '</p>' : res) +
        ((w.viewsTotal) ? '<div class="b-views"><b>' + esc(t(w.viewsTotal.value)) + '</b><span>' + esc(t(w.viewsTotal.label)) +
          '</span><small>' + esc(t(w.viewsTotal.note)) + '</small></div>' : '') +
        ((w.stats || []).length ? '<div class="b-stats">' + w.stats.map(function (st) {
          return '<div class="b-stat"><span class="b-sv">' + esc(t(st.value) || st.value) + '</span><span class="b-sl">' + esc(t(st.label)) +
            '</span><span class="b-ss">' + esc(t(st.sub)) + '</span></div>';
        }).join('') + ((w.total) ? '<div class="b-total"><span>' + esc(t(w.total.label)) + '</span><b>' + esc(t(w.total.value) || w.total.value) + '</b></div>' : '') + '</div>' : '') +
        ((w.videos || []).length ? '<div class="b-vids">' + w.videos.map(function (v) {
          return '<a class="b-vid" href="' + esc(v.url) + '" target="_blank" rel="noopener">' + esc(t(v.label)) + ' ↗</a>';
        }).join('') + '</div>' : '') +
        '</div></article>';
    }).join('');
  }

  // ---------- event rows (one-off coverage) ----------
  var events = document.getElementById('works-event');
  if (events && works.length) {
    var eb = events.getAttribute('data-img') || '';
    events.innerHTML = works.filter(function (w) { return w.group === 'event'; }).map(function (w) {
      var cover = (w.images || [])[0];
      return '<article class="e-row' + (cover ? '' : ' e-row--bare') + '" id="w-' + esc(w.id) + '">' +
        (cover ? img(eb, cover, t(w.name), 400, 300) : '') +
        '<div class="e-main"><b>' + esc(t(w.name)) + '</b>' +
        (((w.events || []).length) ?
          w.events.map(function (ev) {
            return '<span class="e-ev">' + esc(t(ev.name)) + ' — ' + esc(t(ev.place)) + '</span>';
          }).join('')
          : (function () { var m = [t(w.place), t(w.date)].filter(function (x) { return x; }).join(' · '); return m ? '<span>' + esc(m) + '</span>' : ''; })()) +
        ((w.pending || w.detailsPending) ? '<em>[' + T.miss + ']</em>' : '') + '</div>' +
        '<div class="e-what">' + esc(t(w.what)) + '</div>' +
        ((w.images || []).length > 1 ? '<div class="e-gal">' + w.images.map(function (f) { return img(eb, f, t(w.name), 400, 300); }).join('') + '</div>' : '') +
        '</article>';
    }).join('');
  }

  // ---------- small cards (home samples) ----------
  var samples = document.getElementById('samples');
  if (samples && works.length) {
    var sb = samples.getAttribute('data-img') || '';
    samples.innerHTML = works.filter(function (w) { return w.group === 'brand'; }).slice(0, 3).map(function (w) {
      var cover = (w.images || [])[0];
      return '<a class="work-card" href="' + (samples.getAttribute('data-link') || 'work/') + '">' +
        (cover ? img(sb, cover, t(w.name)) : '') +
        '<div class="body"><span class="tagline">' + esc(t(w.field)) + '</span>' +
        '<h3>' + esc(t(w.name)) + '</h3><p>' + esc(t(w.what)) + '</p></div></a>';
    }).join('');
  }

  // ---------- log rows (home) ----------
  var log = document.getElementById('worklog');
  if (log && works.length) {
    var lb = log.getAttribute('data-img') || '';
    var logLimit = log.getAttribute('data-limit');
    var logList = logLimit === 'all' ? works : works.slice(0, 5);
    log.innerHTML = logList.map(function (w) {
      var cover = (w.images || [])[0];
      var bits = '';
      if (w.viewsTotal && w.viewsTotal.value) {
        bits += '<b class="num" data-final="' + esc(t(w.viewsTotal.value)) + '">' + esc(t(w.viewsTotal.value)) + '</b>' +
          '<span>' + esc(t(w.viewsTotal.label)) + '</span>';
      }
      if (w.total && w.total.value) {
        bits += '<b class="num num2" data-final="' + esc(t(w.total.value) || w.total.value) + '">' + esc(t(w.total.value) || w.total.value) + '</b>' +
          '<span>' + esc(t(w.total.label)) + '</span>';
      }
      return '<div class="log-row' + (cover ? '' : ' log-row--bare') + (bits ? ' log-row--num' : '') + '">' +
        (cover ? img(lb, cover, t(w.name), 160, 120) : '') +
        '<div class="log-main"><b>' + esc(t(w.name)) + '</b><span>' + esc(meta(w)) + '</span>' +
        ((w.statsLine && (w.stats || []).length) ? '<span class="log-plat">' + w.stats.map(function (st) {
          return esc(t(st.label)) + ' ' + esc(t(st.value) || st.value);
        }).join(' · ') + '</span>' : '') + '</div>' +
        '<div class="log-what">' + esc(t(w.what)) + '</div>' +
        (bits ? '<div class="log-num">' + bits + '</div>' : '') + '</div>';
    }).join('');
  }

  // ---------- number count-up ----------
  (function () {
    var nums = document.querySelectorAll('.num[data-final]');
    if (!nums.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window) || !window.requestAnimationFrame) return;

    function run(el) {
      var final = el.getAttribute('data-final');
      var m = final.match(/[0-9][0-9,\.]*/);
      if (!m) return;
      var core = m[0];
      var at = final.indexOf(core);
      var prefix = final.slice(0, at), suffix = final.slice(at + core.length);
      var dec = (core.split('.')[1] || '').length;
      var grouping = core.indexOf(',') > -1;
      var target = parseFloat(core.replace(/,/g, ''));
      if (!isFinite(target)) return;

      function fmt(v) {
        var out = dec ? v.toFixed(dec) : String(Math.round(v));
        if (grouping) {
          var parts = out.split('.');
          parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          out = parts.join('.');
        }
        return prefix + out + suffix;
      }

      var dur = target > 1000 ? 1500 : 1100, t0 = null;
      el.textContent = fmt(0);
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = p < 1 ? fmt(target * e) : final;
        if (p < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { io.unobserve(en.target); run(en.target); }
      });
    }, { threshold: 0.5 });
    Array.prototype.forEach.call(nums, function (n) { io.observe(n); });
  })();

  // ---------- mobile nav ----------
  var burger = document.getElementById('burger');
  var mnav = document.getElementById('mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') mnav.classList.remove('open');
    });
  }

  // ---------- contact form -> WhatsApp ----------
  var form = document.getElementById('reqForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = get('f-name'), biz = get('f-biz'), service = get('f-service'), details = get('f-details');
      var lines = [], text;
      if (lang === 'en') {
        if (name) lines.push('Name: ' + name);
        if (biz) lines.push('Business: ' + biz);
        if (service) lines.push('Service: ' + service);
        if (details) lines.push('Details: ' + details);
        text = 'Hello SM Digital Marketing, I would like to request a service.\n' + lines.join('\n');
      } else {
        if (name) lines.push('الاسم: ' + name);
        if (biz) lines.push('النشاط: ' + biz);
        if (service) lines.push('الخدمة: ' + service);
        if (details) lines.push('التفاصيل: ' + details);
        text = 'السلام عليكم، عايز أطلب خدمة من SM Digital Marketing.\n' + lines.join('\n');
      }
      window.open('https://wa.me/201118939325?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
