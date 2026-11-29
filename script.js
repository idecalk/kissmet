(function () {
  var I18N = {
    en: {
      'meta.title': 'Kissmet · Matchmaking for the Turkish diaspora',
      'meta.desc': 'Kissmet is a psychology based matchmaking service for the Turkish diaspora. Assessments, psychologists, and AI working together to find your kısmet.',
      'nav.how': 'How it works',
      'nav.approach': 'Our approach',
      'nav.diaspora': 'For the diaspora',
      'nav.faq': 'FAQ',
      'hero.eyebrow': 'Matchmaking for the Turkish diaspora',
      'hero.title': 'Kısmet, with a little help from <em>science</em>.',
      'hero.lede': 'Kissmet matches people through psychology. We get to know you with scientific assessments and real conversations with psychologists. Then our algorithm and AI help us find the person who truly fits you.',
      'hero.cta': 'See how it works',
      'soon': 'Applications opening soon',
      'art.you': 'you',
      'art.them': 'them',
      'art.title': 'A red circle and a white circle meet and become a heart',
      'art.hint': 'Tap the heart',
      'art.replay': 'Watch again',
      'def.pos': 'noun, from Turkish',
      'def.text': 'fate, destiny; the person you were meant to meet.',
      'how.eyebrow': 'How it works',
      'how.title': 'From knowing yourself to meeting your kısmet.',
      'how.s1.t': 'Know yourself',
      'how.s1.d': 'Start with psychological assessments that look at your personality, values, attachment style and what you want from a relationship.',
      'how.s2.t': 'Meet a psychologist',
      'how.s2.d': 'A conversation with one of our psychologists adds the human depth that no test can capture on its own.',
      'how.s3.t': 'Smart matching',
      'how.s3.d': 'Our algorithm and AI compare profiles across many dimensions to find real compatibility, not just shared hobbies.',
      'how.s4.t': 'Meet your kısmet',
      'how.s4.d': 'When we find a strong match, we introduce you. The rest is up to the two of you.',
      'approach.eyebrow': 'Our approach',
      'approach.title': 'Less swiping. More understanding.',
      'approach.p1.t': 'Psychology first',
      'approach.p1.d': 'Lasting relationships are built on compatible values and personalities. That is where we start, not with a photo.',
      'approach.p2.t': 'People and technology together',
      'approach.p2.d': 'Psychologists bring empathy and judgment. Our algorithm and AI bring scale and precision. Together they see more than either could alone.',
      'approach.p3.t': 'Rooted in culture',
      'approach.p3.d': 'Family, language, traditions and the in between life abroad all matter. Kissmet understands them because we live them too.',
      'diaspora.eyebrow': 'For the diaspora',
      'diaspora.title': 'Istanbul or Illinois.<br>Ankara or Amsterdam.',
      'diaspora.p1': 'Growing up between two cultures shapes who you are and who you are looking for. Finding someone who understands both of your worlds can feel like pure luck.',
      'diaspora.p2': 'Kissmet is made for Turks living abroad and for everyone who calls both cultures home. We help you find a partner who shares your values, speaks your languages, and feels at home at your family table.',
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Questions, answered.',
      'faq.q1': 'Who is Kissmet for?',
      'faq.a1': 'Members of the Turkish diaspora who are looking for a meaningful, long term relationship and want a more thoughtful way to find it.',
      'faq.q2': 'Is Kissmet a dating app?',
      'faq.a2': 'No. There is no endless swiping. Kissmet is a matchmaking service: we get to know you first, then introduce you to people who are genuinely compatible with you.',
      'faq.q3': 'What do the assessments measure?',
      'faq.a3': 'Areas that research links to relationship success, such as personality traits, values, attachment style, communication and life goals. We work with psychologists to interpret the results.',
      'faq.q4': 'Where does AI come in?',
      'faq.a4': 'Our algorithm and AI look for patterns of compatibility across everything we learn about you, so we can suggest matches a simple filter would miss. Psychologists remain part of the process.',
      'faq.q5': 'When can I join?',
      'faq.a5': 'Applications are opening soon. Check back here for updates.',
      'closing.title': 'Your kısmet might be closer than you think.',
      'footer': '© 2026 Kissmet. Matchmaking for the Turkish diaspora.'
    },
    tr: {
      'meta.title': 'Kissmet · Türk diasporası için eşleştirme',
      'meta.desc': 'Kissmet, Türk diasporası için psikolojiye dayalı bir eşleştirme hizmeti. Testler, psikologlar ve yapay zekâ birlikte kısmetini arıyor.',
      'nav.how': 'Nasıl çalışır',
      'nav.approach': 'Yaklaşımımız',
      'nav.diaspora': 'Diaspora için',
      'nav.faq': 'SSS',
      'hero.eyebrow': 'Türk diasporası için eşleştirme',
      'hero.title': 'Kısmet, biraz da <em>bilimle</em>.',
      'hero.lede': 'Kissmet insanları psikolojiyle eşleştirir. Seni bilimsel testler ve psikologlarla yapılan gerçek görüşmelerle tanıyoruz. Ardından algoritmamız ve yapay zekâ ile sana gerçekten uyan kişiyi buluyoruz.',
      'hero.cta': 'Nasıl çalıştığını gör',
      'soon': 'Başvurular yakında açılıyor',
      'art.you': 'sen',
      'art.them': 'o',
      'art.title': 'Kırmızı ve beyaz iki daire buluşup bir kalbe dönüşüyor',
      'art.hint': 'Kalbe dokun',
      'art.replay': 'Tekrar izle',
      'def.pos': 'isim, Türkçe',
      'def.text': 'kader, nasip; karşına çıkması gereken kişi.',
      'how.eyebrow': 'Nasıl çalışır',
      'how.title': 'Kendini tanımaktan kısmetinle tanışmaya.',
      'how.s1.t': 'Kendini tanı',
      'how.s1.d': 'Kişiliğini, değerlerini, bağlanma stilini ve bir ilişkiden ne beklediğini ölçen psikolojik testlerle başla.',
      'how.s2.t': 'Bir psikologla tanış',
      'how.s2.d': 'Psikologlarımızdan biriyle yapacağın görüşme, hiçbir testin tek başına yakalayamayacağı insani derinliği ekler.',
      'how.s3.t': 'Akıllı eşleştirme',
      'how.s3.d': 'Algoritmamız ve yapay zekâ, profilleri birçok boyutta karşılaştırarak sadece ortak hobileri değil, gerçek uyumu arar.',
      'how.s4.t': 'Kısmetinle tanış',
      'how.s4.d': 'Güçlü bir eşleşme bulduğumuzda sizi tanıştırırız. Gerisi ikinize kalmış.',
      'approach.eyebrow': 'Yaklaşımımız',
      'approach.title': 'Daha az kaydırma. Daha çok anlayış.',
      'approach.p1.t': 'Önce psikoloji',
      'approach.p1.d': 'Kalıcı ilişkiler uyumlu değerler ve kişilikler üzerine kurulur. Biz de bir fotoğraftan değil, buradan başlıyoruz.',
      'approach.p2.t': 'İnsan ve teknoloji bir arada',
      'approach.p2.d': 'Psikologlar empati ve sezgi getirir. Algoritmamız ve yapay zekâ ise ölçek ve hassasiyet. Birlikte, tek başlarına göremeyeceklerini görürler.',
      'approach.p3.t': 'Kültürden beslenir',
      'approach.p3.d': 'Aile, dil, gelenekler ve yurt dışında iki kültür arasında yaşamak önemlidir. Kissmet bunları anlar, çünkü biz de bunları yaşıyoruz.',
      'diaspora.eyebrow': 'Diaspora için',
      'diaspora.title': 'İstanbul ya da Illinois.<br>Ankara ya da Amsterdam.',
      'diaspora.p1': 'İki kültür arasında büyümek, kim olduğunu ve kimi aradığını şekillendirir. İki dünyanı da anlayan birini bulmak çoğu zaman sadece şansa kalmış gibi gelir.',
      'diaspora.p2': 'Kissmet, yurt dışında yaşayan Türkler ve iki kültürü de evi bilen herkes için. Değerlerini paylaşan, iki dilini de konuşan ve aile sofranda kendini evinde hisseden bir partner bulmana yardım ediyoruz.',
      'faq.eyebrow': 'SSS',
      'faq.title': 'Merak edilenler.',
      'faq.q1': 'Kissmet kimler için?',
      'faq.a1': 'Anlamlı ve uzun soluklu bir ilişki arayan, bunu bulmanın daha özenli bir yolunu isteyen Türk diasporası üyeleri için.',
      'faq.q2': 'Kissmet bir flört uygulaması mı?',
      'faq.a2': 'Hayır. Sonsuz kaydırma yok. Kissmet bir eşleştirme hizmetidir: önce seni tanırız, sonra seninle gerçekten uyumlu kişilerle tanıştırırız.',
      'faq.q3': 'Testler neyi ölçüyor?',
      'faq.a3': 'Araştırmaların ilişki başarısıyla ilişkilendirdiği alanları: kişilik özellikleri, değerler, bağlanma stili, iletişim ve hayat hedefleri gibi. Sonuçları psikologlarla birlikte yorumluyoruz.',
      'faq.q4': 'Yapay zekâ nerede devreye giriyor?',
      'faq.a4': 'Algoritmamız ve yapay zekâ, seninle ilgili öğrendiğimiz her şeyde uyum örüntülerini arar; böylece basit bir filtrenin kaçıracağı eşleşmeleri önerebiliriz. Psikologlar da sürecin bir parçası olmaya devam eder.',
      'faq.q5': 'Ne zaman katılabilirim?',
      'faq.a5': 'Başvurular çok yakında açılıyor. Güncellemeler için bu sayfayı takip et.',
      'closing.title': 'Kısmetin sandığından yakın olabilir.',
      'footer': '© 2026 Kissmet. Türk diasporası için eşleştirme.'
    }
  };

  var STORE_KEY = 'kissmet-lang';
  var metaDesc = document.querySelector('meta[name="description"]');

  function setLang(lang) {
    var dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n')];
      if (value == null) return;
      if (el instanceof SVGElement) el.textContent = value;
      else el.innerHTML = value;
    });
    document.title = dict['meta.title'];
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  var browserTr = (navigator.language || '').toLowerCase().indexOf('tr') === 0;
  var initial = saved || (browserTr ? 'tr' : 'en');
  if (initial !== 'en') setLang(initial);

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  // Hero: a red and a white circle meet, the pink overlap grows,
  // the circles fade away and the pink shape becomes a beating heart.
  (function heroHeart() {
    var svg = document.getElementById('venn');
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    var cA = document.getElementById('cA');
    var cB = document.getElementById('cB');
    var heartPath = document.getElementById('heartPath');
    var heartLabel = document.getElementById('heartLabel');
    var heartMove = document.getElementById('heartMove');
    var sparks = document.getElementById('sparks');
    var ambientLayer = document.getElementById('ambient');
    var ripples = document.getElementById('ripples');
    var replayBtn = document.getElementById('replay');
    var art = svg.parentNode;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var canAnimate = typeof svg.animate === 'function';

    // S0: half the distance between the circle centres at the start (apart, not touching)
    var R = 115, CY = 150, S0 = 132, DURATION = 4100;
    var COLORS = ['#f4a6b4', '#c8102e', '#ef8fa3', '#e53a50', '#ffffff'];

    // When the circles have fully merged, the pink overlap is a whole circle (four cubic curves)
    var CIRCLE = [210, 35, 273.51, 35, 325, 86.49, 325, 150, 325, 213.51, 273.51, 265,
      210, 265, 146.49, 265, 95, 213.51, 95, 150, 95, 86.49, 146.49, 35, 210, 35];
    // Heart with the same structure (so one can morph into the other), scaled up 25%
    var HEART = [210, 110, 220, 72, 290, 58, 288, 122, 286, 168, 236, 200,
      210, 238, 184, 200, 134, 168, 132, 122, 130, 58, 200, 72, 210, 110].map(function (v, i) {
      return i % 2 ? 156 + (v - 156) * 1.25 : 210 + (v - 210) * 1.25;
    });

    function cubicPath(p) {
      function pt(i) { return p[i].toFixed(2) + ' ' + p[i + 1].toFixed(2); }
      var d = 'M' + pt(0);
      for (var i = 2; i < 26; i += 6) d += 'C' + pt(i) + ' ' + pt(i + 2) + ' ' + pt(i + 4);
      return d + 'Z';
    }
    function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
    // Pink overlap of two circles whose centres are 2*s apart (both arcs are always minor arcs)
    function lensAt(s) {
      if (s >= R) return 'M210 150Z';
      var h = Math.sqrt(R * R - s * s);
      var top = (CY - h).toFixed(2), bottom = (CY + h).toFixed(2);
      return 'M210 ' + top + 'A115 115 0 0 1 210 ' + bottom + 'A115 115 0 0 1 210 ' + top + 'Z';
    }
    function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function span(t, a, b) { return clamp01((t - a) / (b - a)); }
    function inOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function out(t) { return 1 - Math.pow(1 - t, 3); }

    // 0-0.4s apart, 0.4-2.6s the circles slide fully onto each other (red + white = pink),
    // 2.5-2.9s what is left of them fades, 2.95-3.95s the pink circle becomes a heart.
    function render(t) {
      var merge = inOut(span(t, 400, 2600));
      var s = S0 * (1 - merge);
      cA.style.transform = 'translate(' + (60 - s).toFixed(2) + 'px,0px)';
      cB.style.transform = 'translate(' + (s - 60).toFixed(2) + 'px,0px)';
      cA.style.opacity = cB.style.opacity = String(1 - out(span(t, 2500, 2900)));
      var morph = inOut(span(t, 2950, 3950));
      heartPath.setAttribute('d', t < 2600 ? lensAt(s) : cubicPath(mix(CIRCLE, HEART, morph)));
      heartLabel.style.opacity = String(out(span(t, 1500, 2200)));
    }
    function wobble() {
      if (!canAnimate) return;
      heartMove.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.07, 0.93)', offset: 0.35 },
        { transform: 'scale(0.97, 1.03)', offset: 0.7 },
        { transform: 'scale(1)' }
      ], { duration: 480, easing: 'ease-out' });
    }

    function remover(el) { return function () { if (el.parentNode) el.parentNode.removeChild(el); }; }
    function mini(layer, x, y, color) {
      var u = document.createElementNS(NS, 'use');
      u.setAttribute('href', '#mini');
      u.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '#mini');
      u.setAttribute('x', x);
      u.setAttribute('y', y);
      u.setAttribute('fill', color);
      if (color === '#ffffff') { u.setAttribute('stroke', '#efb3bf'); u.setAttribute('stroke-width', '1'); }
      u.setAttribute('class', 'mini');
      layer.appendChild(u);
      return u;
    }
    function ripple() {
      if (!canAnimate) return;
      for (var k = 0; k < 2; k++) {
        var c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', 210);
        c.setAttribute('cy', 158);
        c.setAttribute('r', 80);
        c.setAttribute('class', 'ripple');
        ripples.appendChild(c);
        c.animate([
          { transform: 'scale(0.7)', opacity: 0.8 },
          { transform: 'scale(2.3)', opacity: 0 }
        ], { duration: 1500, delay: k * 260, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' }).onfinish = remover(c);
      }
    }
    function burst(n) {
      if (!canAnimate || reduce) return;
      for (var i = 0; i < n; i++) {
        var ang = (Math.PI * 2 * i) / n + Math.random() * 0.6;
        var dist = 120 + Math.random() * 70;
        var s = 0.7 + Math.random() * 0.8;
        var rot = (Math.random() - 0.5) * 70;
        var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist * 0.8;
        var u = mini(sparks, 210, 160, COLORS[i % COLORS.length]);
        u.animate([
          { transform: 'translate(0px,0px) scale(0.2) rotate(0deg)', opacity: 0 },
          { transform: 'translate(' + dx * 0.55 + 'px,' + dy * 0.55 + 'px) scale(' + s + ') rotate(' + rot / 2 + 'deg)', opacity: 1, offset: 0.35 },
          { transform: 'translate(' + dx + 'px,' + (dy - 40) + 'px) scale(' + s * 0.7 + ') rotate(' + rot + 'deg)', opacity: 0 }
        ], { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards' }).onfinish = remover(u);
      }
    }
    function squeeze() {
      if (!canAnimate || reduce) return;
      var base = heartMove.style.transform || 'translate(0px,0px)';
      heartMove.animate([
        { transform: base + ' scale(1)' },
        { transform: base + ' scale(0.9, 1.08)', offset: 0.3 },
        { transform: base + ' scale(1.12)', offset: 0.6 },
        { transform: base + ' scale(1)' }
      ], { duration: 520, easing: 'ease-out' });
    }

    // Timeline
    var raf = 0, t0 = 0, popped = false, wobbled = false, playing = false;
    function frame(now) {
      if (!t0) t0 = now;
      var t = now - t0;
      render(t);
      if (!wobbled && t >= 2600) { wobbled = true; wobble(); }
      if (!popped && t >= 3850) { popped = true; ripple(); burst(12); }
      if (t < DURATION) { raf = requestAnimationFrame(frame); } else { finish(); }
    }
    function finish() {
      render(DURATION);
      playing = false;
      svg.classList.add('done');
    }
    function play() {
      if (reduce || !window.requestAnimationFrame) { finish(); return; }
      cancelAnimationFrame(raf);
      svg.classList.remove('done', 'excited');
      popped = false;
      wobbled = false;
      playing = true;
      t0 = 0;
      raf = requestAnimationFrame(frame);
    }

    // Small hearts drifting up behind the big one
    var inView = true;
    function drift() {
      if (!canAnimate || reduce || !inView || document.hidden || !svg.classList.contains('done')) return;
      var u = mini(ambientLayer, 150 + Math.random() * 120, 110 + Math.random() * 40,
        COLORS[Math.floor(Math.random() * COLORS.length)]);
      var s = 0.45 + Math.random() * 0.55, sway = (Math.random() - 0.5) * 50;
      u.animate([
        { transform: 'translate(0px,0px) scale(' + s * 0.5 + ')', opacity: 0 },
        { opacity: 0.95, offset: 0.2 },
        { transform: 'translate(' + sway + 'px,-130px) scale(' + s + ') rotate(' + sway / 2 + 'deg)', opacity: 0 }
      ], { duration: 3400 + Math.random() * 1400, easing: 'ease-out', fill: 'forwards' }).onfinish = remover(u);
    }
    setInterval(drift, 850);

    // Interaction: tilt toward the pointer, beat faster on hover, burst on tap
    if (!reduce) {
      art.addEventListener('pointermove', function (e) {
        if (!svg.classList.contains('done')) return;
        var r = svg.getBoundingClientRect();
        var px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        var py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        svg.style.transform = 'perspective(900px) rotateY(' + (px * 9).toFixed(2) + 'deg) rotateX(' + (-py * 9).toFixed(2) + 'deg)';
        heartMove.style.transform = 'translate(' + (px * 12).toFixed(1) + 'px,' + (py * 9).toFixed(1) + 'px)';
      });
      art.addEventListener('pointerleave', function () {
        svg.style.transform = '';
        heartMove.style.transform = '';
        svg.classList.remove('excited');
      });
      heartPath.addEventListener('pointerenter', function () { if (svg.classList.contains('done')) svg.classList.add('excited'); });
      heartPath.addEventListener('pointerleave', function () { svg.classList.remove('excited'); });
    }
    svg.addEventListener('click', function () {
      if (playing) return;
      squeeze();
      burst(14);
    });
    if (replayBtn) replayBtn.addEventListener('click', play);

    // Start when the artwork scrolls into view
    render(0);
    svg.classList.add('ready');
    if ('IntersectionObserver' in window) {
      var started = false;
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView && !started) { started = true; play(); }
        });
      }, { threshold: 0.35 }).observe(svg);
    } else {
      play();
    }
  })();

  // Nav border once the page scrolls
  var nav = document.querySelector('.nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
