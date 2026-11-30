(function () {
  'use strict';

  /* ---------- Copy (EN / TR) ---------- */
  var I18N = {
    en: {
      'meta.title': 'Kissmet · Matchmaking for the Turkish diaspora',
      'meta.desc': 'Psychology based matchmaking for the Turkish diaspora, with psychologists, algorithm and AI.',
      'nav.how': 'How it works',
      'nav.faq': 'FAQ',
      'nav.cta': 'Join the waitlist',
      'nav.ctaShort': 'Join',
      'hero.quiz': 'Or take the quiz',
      'join.label': 'Email address',
      'join.ph': 'Your email',
      'join.cta': 'Join the waitlist',
      'join.note': 'One email when we open. Nothing else.',
      'join.done': 'You\u2019re on the list. We\u2019ll write when we open.',
      'join.invalid': 'Please enter a valid email.',
      'join.error': 'Something went wrong. Please try again.',
      'join.activate': 'Almost ready: activate the form from the email FormSubmit sent.',
      'hero.eyebrow': 'Matchmaking for the Turkish diaspora',
      'hero.title': 'Kısmet, with a little help from <em>science</em>.',
      'hero.lede': 'Understood by psychologists. Matched by algorithm and AI.',
      'art.title': 'A red circle and a white circle meet, and a small pink heart forms where they overlap',
      'def.pos': 'noun, Turkish',
      'def.text': 'fate; the one you were meant to meet.',
      'pause.pause': 'Pause animation',
      'pause.play': 'Play animation',
      'how.title': 'Less swiping. More <em>understanding</em>.',
      'how.s1.t': 'Know yourself',
      'how.s1.d': 'Assessments of your personality and values.',
      'how.s2.t': 'Meet a psychologist',
      'how.s2.d': 'A real conversation, beyond any test.',
      'how.s3.t': 'Get matched',
      'how.s3.d': 'Our algorithm and AI look for deep compatibility.',
      'how.s4.t': 'Meet your kısmet',
      'how.s4.d': 'When you both say yes, we introduce you.',
      'match.example': 'Example',
      'match.pa': '29, loves long breakfasts',
      'match.pb': '31, calls home daily',
      'match.d1': 'Values',
      'match.t1': 'Family first',
      'match.d2': 'Conflict',
      'match.t2': 'Talks it through',
      'match.d3': 'Languages',
      'match.t3a': 'Turkish, German',
      'match.t3b': 'Turkish, English',
      'match.d4': 'Weekends',
      'match.t4a': 'Hiking',
      'match.t4b': 'Museums',
      'match.verdict': 'Strong match where it matters',
      'match.diff': 'Different, and that’s fine.',
      'quiz.title': 'How do you <em>love</em>?',
      'quiz.note': 'Just for fun. The real assessment goes much deeper.',
      'quiz.q1': 'Your perfect Sunday?',
      'quiz.q1a': 'A long family breakfast',
      'quiz.q1b': 'A lazy morning for two',
      'quiz.q2': 'When something bothers you',
      'quiz.q2a': 'I say it right away',
      'quiz.q2b': 'I take time, then talk',
      'quiz.q3': 'Home is',
      'quiz.q3a': 'Both cultures at once',
      'quiz.q3b': 'Something new we build',
      'quiz.result': 'Your style',
      'quiz.again': 'Try again',
      'quiz.next': 'Join the waitlist',
      'quiz.r3t': 'The Warm Connector',
      'quiz.r3d': 'You love a full table and say what you feel.',
      'quiz.r2t': 'The Bridge Builder',
      'quiz.r2d': 'You bring people and worlds together.',
      'quiz.r1t': 'The Thoughtful Anchor',
      'quiz.r1d': 'You think first and guard your calm.',
      'quiz.r0t': 'The Independent Romantic',
      'quiz.r0d': 'Closeness, on your own terms.',
      'faq.title': 'Questions, <em>answered</em>.',
      'faq.q1': 'Is this a dating app?',
      'faq.a1': 'No. We get to know you first, then introduce you.',
      'faq.q2': 'Who is it for?',
      'faq.a2': 'Turks abroad, and anyone at home in both cultures, looking for something lasting.',
      'faq.q3': 'Is it private?',
      'faq.a3': 'Yes. Your profile is never public.',
      'faq.q4': 'When can I join?',
      'faq.a4': 'Soon. Join the waitlist and we will email you when we open.',
      'closing.cities': 'Istanbul or Illinois. Ankara or Amsterdam.',
      'closing.title': 'Your kısmet might be <em>closer</em> than you think.'
    },
    tr: {
      'meta.title': 'Kissmet · Yurt dışındaki Türkler için eşleştirme',
      'meta.desc': 'Yurt dışındaki Türkler için psikolojiye dayalı eşleştirme. Psikologlar, algoritma ve yapay zekâ bir arada.',
      'nav.how': 'Nasıl çalışır',
      'nav.faq': 'SSS',
      'nav.cta': 'Listeye katıl',
      'nav.ctaShort': 'Katıl',
      'hero.quiz': 'Ya da testi çöz',
      'join.label': 'E-posta adresin',
      'join.ph': 'E-posta adresin',
      'join.cta': 'Listeye katıl',
      'join.note': 'Açıldığımızda tek bir e-posta. Başka hiçbir şey.',
      'join.done': 'Listedesin. Açıldığımızda yazacağız.',
      'join.invalid': 'Lütfen geçerli bir e-posta yaz.',
      'join.error': 'Bir sorun oldu. Lütfen tekrar dene.',
      'join.activate': 'Neredeyse hazır: FormSubmit\u2019in gönderdiği e-postadan formu etkinleştir.',
      'hero.eyebrow': 'Yurt dışındaki Türkler için eşleştirme',
      'hero.title': 'Kısmet, biraz da <em>bilimle</em>.',
      'hero.lede': 'Psikologlar seni tanır, algoritma ve yapay zekâ sana uyanı bulur.',
      'art.title': 'Kırmızı ve beyaz iki daire buluşuyor, kesiştikleri yerde küçük pembe bir kalp oluşuyor',
      'def.pos': 'isim',
      'def.text': 'nasip; karşına çıkması gereken o kişi.',
      'pause.pause': 'Animasyonu durdur',
      'pause.play': 'Animasyonu oynat',
      'how.title': 'Kaydırmak yok. <em>Anlamak</em> var.',
      'how.s1.t': 'Kendini tanı',
      'how.s1.d': 'Kişiliğini ve değerlerini ölçen testler.',
      'how.s2.t': 'Bir psikologla tanış',
      'how.s2.d': 'Testlerin ötesinde, gerçek bir sohbet.',
      'how.s3.t': 'Eşleş',
      'how.s3.d': 'Algoritmamız ve yapay zekâ derin uyumu arar.',
      'how.s4.t': 'Kısmetinle tanış',
      'how.s4.d': 'İkiniz de evet derseniz, sizi tanıştırırız.',
      'match.example': 'Örnek',
      'match.pa': '29, uzun kahvaltılara bayılır',
      'match.pb': '31, evi her gün arar',
      'match.d1': 'Değerler',
      'match.t1': 'Önce aile',
      'match.d2': 'Anlaşmazlıkta',
      'match.t2': 'Konuşarak çözer',
      'match.d3': 'Diller',
      'match.t3a': 'Türkçe, Almanca',
      'match.t3b': 'Türkçe, İngilizce',
      'match.d4': 'Hafta sonu',
      'match.t4a': 'Doğa yürüyüşü',
      'match.t4b': 'Müzeler',
      'match.verdict': 'Önemli olanda güçlü uyum',
      'match.diff': 'Farklı, o da güzel.',
      'quiz.title': 'Sen nasıl <em>seversin</em>?',
      'quiz.note': 'Sadece eğlencesine. Asıl değerlendirme çok daha derin.',
      'quiz.q1': 'Mükemmel bir pazar?',
      'quiz.q1a': 'Ailece uzun bir kahvaltı',
      'quiz.q1b': 'Baş başa tembel bir sabah',
      'quiz.q2': 'Bir şey canını sıkınca',
      'quiz.q2a': 'Hemen söylerim',
      'quiz.q2b': 'Önce düşünür, sonra konuşurum',
      'quiz.q3': 'Ev dediğin',
      'quiz.q3a': 'İki kültür bir arada',
      'quiz.q3b': 'Birlikte kurduğumuz yeni bir şey',
      'quiz.result': 'Senin tarzın',
      'quiz.again': 'Tekrar dene',
      'quiz.next': 'Listeye katıl',
      'quiz.r3t': 'Sıcak Yürek',
      'quiz.r3d': 'Kalabalık sofraları sever, hissettiğini söylersin.',
      'quiz.r2t': 'Köprü Kuran',
      'quiz.r2d': 'İnsanları ve dünyaları buluşturursun.',
      'quiz.r1t': 'Sakin Liman',
      'quiz.r1d': 'Önce düşünür, huzurunu korursun.',
      'quiz.r0t': 'Özgür Romantik',
      'quiz.r0d': 'Yakınlığı kendi ritminde seversin.',
      'faq.title': 'Aklındaki <em>sorular</em>.',
      'faq.q1': 'Bu bir flört uygulaması mı?',
      'faq.a1': 'Hayır. Önce seni tanırız, sonra tanıştırırız.',
      'faq.q2': 'Kimler için?',
      'faq.a2': 'Kalıcı bir ilişki arayan, yurt dışındaki Türkler ve iki kültürü de evi bilen herkes için.',
      'faq.q3': 'Bilgilerim gizli mi?',
      'faq.a3': 'Evet. Profilin asla herkese açık olmaz.',
      'faq.q4': 'Ne zaman katılabilirim?',
      'faq.a4': 'Çok yakında. Listeye katıl, açıldığımızda sana e-posta gönderelim.',
      'closing.cities': 'İstanbul ya da Illinois. Ankara ya da Amsterdam.',
      'closing.title': 'Kısmetin sandığından <em>yakın</em> olabilir.'
    }
  };

  var root = document.documentElement;
  var STORE_KEY = 'kissmet-lang';
  var metaDesc = document.querySelector('meta[name="description"]');
  var langHooks = [];
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var finePointer = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  function t(key) {
    var dict = I18N[root.lang] || I18N.en;
    return dict[key] != null ? dict[key] : (I18N.en[key] || '');
  }
  function setLang(lang) {
    var dict = I18N[lang] || I18N.en;
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n')];
      if (value == null) return;
      if (el instanceof SVGElement) el.textContent = value;
      else el.innerHTML = value;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n-ph')];
      if (value != null) el.setAttribute('placeholder', value);
    });
    document.title = dict['meta.title'];
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    langHooks.forEach(function (fn) { fn(lang); });
  }
  var saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
  var initial = saved || ((navigator.language || '').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');
  if (initial !== 'en') setLang(initial);
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* ---------- Hero: two circles, one small heart ----------
     A red and a white circle (the Turkish colours) glide together. Where they overlap
     the colour turns pink, and a small pink heart appears there. Plays once; then only
     the little heart beats. It leans toward the pointer and beats once more on tap. */
  (function heart() {
    var $ = function (id) { return document.getElementById(id); };
    var svg = $('km');
    if (!svg) return;
    var figure = svg.closest('.hero-art');
    var R = 105, CX = 200, CY = 140, S_START = 122, S_END = 67.5, END = 3000;
    var f = function (n) { return (+n).toFixed(2); };

    function lens(s) {
      if (s >= R) return 'M0 0';
      var h = Math.sqrt(R * R - s * s), a = 'A' + R + ' ' + R + ' 0 0 1 ' + CX + ' ';
      return 'M' + CX + ' ' + f(CY - h) + a + f(CY + h) + a + f(CY - h) + 'Z';
    }
    function bez(x1, y1, x2, y2) {
      return function (x) {
        var u = x;
        for (var i = 0; i < 6; i++) {
          var e = 3 * x1 * u * (1 - u) * (1 - u) + 3 * x2 * u * u * (1 - u) + u * u * u - x;
          var d = 3 * x1 * (1 - u) * (1 - 3 * u) + 3 * x2 * u * (2 - 3 * u) + 3 * u * u;
          u = Math.min(1, Math.max(0, u - e / (d || 1e-6)));
        }
        return 3 * y1 * u * (1 - u) * (1 - u) + 3 * y2 * u * u * (1 - u) + u * u * u;
      };
    }
    var easeOut = bez(0.2, 0, 0, 1), glide = bez(0.55, 0, 0.1, 1);
    function popOut(x) { var c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
    function seg(x, a, b) { return Math.min(1, Math.max(0, (x - a) / (b - a))); }

    var red = $('kmR'), white = $('kmW'), lensEl = $('kmLens'), heartG = $('kmHeartG');
    var glow = $('kmGlow'), shadow = $('kmShadow'), def = $('kmDef');
    function render(x) {
      var appear = easeOut(seg(x, 0, 600));
      var s = S_START + (S_END - S_START) * glide(seg(x, 250, 2050));
      var k = 0.94 + 0.06 * appear;
      red.setAttribute('transform', 'translate(' + f(CX - s) + ' ' + f(CY * (1 - k)) + ') scale(' + f(k) + ')');
      white.setAttribute('transform', 'translate(' + f(CX + s) + ' ' + f(CY * (1 - k)) + ') scale(' + f(k) + ')');
      red.style.opacity = white.style.opacity = appear;
      lensEl.setAttribute('d', lens(s));
      shadow.setAttribute('opacity', f(appear));
      var hp = seg(x, 1900, 2700);
      heartG.style.transform = 'scale(' + f(hp > 0 ? Math.max(0, popOut(hp)) : 0) + ')';
      glow.setAttribute('opacity', f(easeOut(seg(x, 1950, 2900))));
    }

    var raf = 0, state = 'waiting';
    function finish() {
      cancelAnimationFrame(raf);
      render(END);
      heartG.style.transform = '';
      def.classList.add('on');
      state = 'idle';
      figure.classList.add('settled');
      svg.classList.add('is-idle');
    }
    function play() {
      state = 'intro';
      var t0 = 0;
      raf = requestAnimationFrame(function frame(now) {
        t0 = t0 || now;
        var x = now - t0;
        render(x);
        if (x > 2400) def.classList.add('on');
        if (x < END) raf = requestAnimationFrame(frame); else finish();
      });
    }

    render(0);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          svg.classList.toggle('offscreen', !entry.isIntersecting);
          if (entry.isIntersecting && state === 'waiting') { if (reduce.matches) finish(); else play(); }
        });
      }, { threshold: 0.35 }).observe(svg);
    } else {
      finish();
    }
    if (reduce.addEventListener) {
      reduce.addEventListener('change', function () { if (reduce.matches && state === 'intro') finish(); });
    }

    // Pointer: the whole picture leans up to 6px toward the cursor (mouse only)
    var follow = $('kmFollow');
    if (finePointer) {
      svg.addEventListener('pointermove', function (e) {
        if (state !== 'idle' || reduce.matches || root.classList.contains('paused')) return;
        var r = svg.getBoundingClientRect();
        var px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        var py = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        follow.style.transform = 'translate(' + f(px * 6) + 'px,' + f(py * 6) + 'px)';
      });
      svg.addEventListener('pointerleave', function () { follow.style.transform = ''; });
    }

    // Tap: the little heart beats once more (or, during the intro, settle at once)
    var beating = null;
    svg.addEventListener('click', function () {
      if (state === 'intro') { finish(); return; }
      if (reduce.matches || beating || !heartG.animate) return;
      beating = heartG.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.25)', offset: 0.18 },
        { transform: 'scale(1)', offset: 0.38 },
        { transform: 'scale(1.12)', offset: 0.56 },
        { transform: 'scale(1)' }
      ], { duration: 900, easing: 'cubic-bezier(.2,0,0,1)' });
      beating.onfinish = beating.oncancel = function () { beating = null; };
    });

    // Pause the heartbeat (it repeats, so it needs a pause control)
    var pauseBtn = $('pauseBtn');
    function syncPause() {
      var p = root.classList.contains('paused');
      pauseBtn.setAttribute('aria-pressed', String(p));
      pauseBtn.setAttribute('aria-label', t(p ? 'pause.play' : 'pause.pause'));
    }
    if (pauseBtn) {
      if (reduce.matches) pauseBtn.hidden = true;
      pauseBtn.addEventListener('click', function () { root.classList.toggle('paused'); syncPause(); });
      langHooks.push(syncPause);
      syncPause();
    }
  })();

  /* ---------- Magnetic primary buttons (mouse only) ---------- */
  if (finePointer && !reduce.matches) {
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        btn.classList.add('pulling');
        btn.style.setProperty('--tx', (Math.max(-10, Math.min(10, dx * 0.3))).toFixed(1) + 'px');
        btn.style.setProperty('--ty', (Math.max(-8, Math.min(8, dy * 0.3))).toFixed(1) + 'px');
      });
      btn.addEventListener('pointerleave', function () {
        btn.classList.remove('pulling');
        btn.style.setProperty('--tx', '0px');
        btn.style.setProperty('--ty', '0px');
      });
    });
  }

  /* ---------- Light that follows the pointer on cards ---------- */
  if (finePointer) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.spot');
      if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--x', (e.clientX - r.left).toFixed(0) + 'px');
      el.style.setProperty('--y', (e.clientY - r.top).toFixed(0) + 'px');
    }, { passive: true });
  }

  /* ---------- Nav border once the page scrolls ---------- */
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Waitlist: sign-ups are emailed to the team through FormSubmit ---------- */
  (function waitlist() {
    var forms = Array.prototype.slice.call(document.querySelectorAll('form.join'));
    if (!forms.length) return;
    var ENDPOINT = 'https://formsubmit.co/ajax/' + ['idecalk', 'gmail.com'].join('@');
    var JOINED = 'kissmet-joined-2';   // new key after the inbox changed, so the form shows again
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function setMsg(form, key) {
      var m = form.querySelector('.join-msg');
      m.setAttribute('data-key', key || '');
      m.textContent = key ? t(key) : '';
    }
    function markDone(form) {
      form.classList.remove('sending', 'invalid');
      form.classList.add('done');
      setMsg(form, 'join.done');
    }
    var joined = false;
    try { joined = localStorage.getItem(JOINED) === '1'; } catch (e) {}
    if (joined) forms.forEach(markDone);
    langHooks.push(function () {
      forms.forEach(function (f) {
        var m = f.querySelector('.join-msg'), k = m.getAttribute('data-key');
        if (k) m.textContent = t(k);
      });
    });
    forms.forEach(function (form) {
      var input = form.querySelector('input[type="email"]');
      input.addEventListener('input', function () {
        if (form.classList.contains('invalid')) { form.classList.remove('invalid'); setMsg(form, ''); }
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (form.classList.contains('sending')) return;
        var email = input.value.trim();
        if (!EMAIL_RE.test(email)) {
          form.classList.remove('invalid');
          void form.offsetWidth;
          form.classList.add('invalid');
          setMsg(form, 'join.invalid');
          input.focus();
          return;
        }
        if (form.querySelector('.hp').value) { markDone(form); return; }   // a bot filled the hidden field
        form.classList.add('sending');
        setMsg(form, '');
        fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            email: email,
            language: root.lang === 'tr' ? 'Türkçe' : 'English',
            _subject: 'Kissmet waitlist: new sign-up',
            _template: 'table',
            _honey: ''
          })
        })
          .then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (data) {
            if (data && String(data.success) === 'true') {
              try { localStorage.setItem(JOINED, '1'); } catch (e) {}
              forms.forEach(markDone);
            } else {
              form.classList.remove('sending');
              setMsg(form, /activat/i.test((data && data.message) || '') ? 'join.activate' : 'join.error');
            }
          })
          .catch(function () { form.classList.remove('sending'); setMsg(form, 'join.error'); });
      });
    });
    // "Join the waitlist" links: if the hero form is on screen, focus it instead of scrolling away
    document.querySelectorAll('[data-join-link]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var heroInput = document.getElementById('joinEmail1');
        if (!heroInput || forms[0].classList.contains('done')) return;
        var r = heroInput.getBoundingClientRect();
        if (r.top > 70 && r.bottom < window.innerHeight) { e.preventDefault(); heroInput.focus(); }
      });
    });
  })();

  /* ---------- Quiz ---------- */
  (function quiz() {
    var box = document.getElementById('quizBox');
    if (!box) return;
    var qs = Array.prototype.slice.call(box.querySelectorAll('.q'));
    var bars = Array.prototype.slice.call(box.querySelectorAll('.quiz-bar span'));
    var title = document.getElementById('rTitle'), text = document.getElementById('rText');
    var answers = [], step = 0, key = null, busy = false;
    function show(next) {
      var cur = qs[step];
      cur.classList.add('leaving');
      cur.classList.remove('active');
      setTimeout(function () { cur.classList.remove('leaving'); }, 300);
      step = next;
      qs[step].classList.add('active');
      bars.forEach(function (b, k) { b.classList.toggle('done', k < step); });
      var h = qs[step].querySelector('h3');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    function fill() {
      if (!key) return;
      title.textContent = t('quiz.' + key + 't');
      text.textContent = t('quiz.' + key + 'd');
    }
    box.addEventListener('click', function (e) {
      var opt = e.target.closest('.opt');
      if (!opt || busy) return;
      busy = true;
      opt.classList.add('picked');
      answers[step] = opt.getAttribute('data-v');
      setTimeout(function () {
        if (step < 2) {
          show(step + 1);
        } else {
          key = 'r' + answers.filter(function (v) { return v === 'a'; }).length;
          fill();
          show(3);
        }
        busy = false;
      }, 240);
    });
    document.getElementById('quizAgain').addEventListener('click', function () {
      answers = [];
      key = null;
      box.querySelectorAll('.opt.picked').forEach(function (o) { o.classList.remove('picked'); });
      show(0);
    });
    langHooks.push(fill);
  })();

  /* ---------- FAQ: smooth open and close ---------- */
  document.querySelectorAll('.faq details').forEach(function (d) {
    var summary = d.querySelector('summary'), body = d.querySelector('.faq-body');
    summary.addEventListener('click', function (e) {
      if (reduce.matches || !body.animate) return;
      e.preventDefault();
      if (d.open) {
        body.animate([{ height: body.scrollHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
          { duration: 220, easing: 'cubic-bezier(.2,0,0,1)' }).onfinish = function () { d.open = false; };
      } else {
        d.open = true;
        body.animate([{ height: '0px', opacity: 0 }, { height: body.scrollHeight + 'px', opacity: 1 }],
          { duration: 300, easing: 'cubic-bezier(.23,1,.32,1)' });
      }
    });
  });

  /* ---------- Reveal on scroll, once ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();
