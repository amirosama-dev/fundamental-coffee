/* Fundamental Coffee Supply Co. - site logic (vanilla JS + GSAP 3 + ScrollTrigger). */

/* Keeps the page in step with the state: data-text, data-bind, data-if and data-on attributes in index.html. */
class View {
  mount(el) {
    this.root(el);
    const all = (s) => [...(el.matches(s) ? [el] : []), ...el.querySelectorAll(s)];
    const get = (v, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), v);
    const jobs = [];
    all('[data-text]').forEach((n) => jobs.push((v) => { const x = String(get(v, n.dataset.text)); if (n.textContent !== x) n.textContent = x; }));
    all('[data-if]').forEach((n) => jobs.push((v) => { n.hidden = !get(v, n.dataset.if); }));
    all('[data-bind]').forEach((n) => n.dataset.bind.split(';').forEach((pair) => {
      const [name, path] = pair.split(':');
      jobs.push((v) => {
        const x = get(v, path);
        if (name === 'value') { if (n.value !== String(x)) n.value = x; }
        else if (name === 'width') n.style.width = x;
        else if (n.getAttribute(name) !== String(x)) n.setAttribute(name, x);
      });
    }));
    all('[data-on]').forEach((n) => n.dataset.on.split(';').forEach((pair) => {
      const [type, path] = pair.split(':');
      n.addEventListener(type, (e) => get(this.vals, path)(e));
    }));
    this.jobs = jobs;
    this.render();
    this.componentDidMount();
  }
  render() {
    this.vals = this.renderVals();
    this.jobs.forEach((job) => job(this.vals));
    document.documentElement.lang = this.state.lang;
    document.documentElement.dir = this.state.lang === 'ar' ? 'rtl' : 'ltr';
  }
  setState(next, done) {
    const prev = this.state;
    this.state = { ...prev, ...(typeof next === 'function' ? next(prev) : next) };
    this.render();
    this.componentDidUpdate(null, prev);
    if (done) done();
  }
}

class Site extends View {
  state = { lang: 'ar', menu: false, cart: false, esp: 0, blo: 0, bag: 'esp', grind: 'ground', machine: 'dedica', cups: 2, pay: 'cod', name: '', phone: '', area: '', err: false, toast: false, orderNo: 'FND-0000' };

  root = (el) => { this.el = el; };
  $ = (s) => this.el.querySelector(s);
  $$ = (s) => Array.from(this.el.querySelectorAll(s));

  /* ---------- lifecycle ---------- */
  componentDidMount() {
    this.alive = true;
    this.mouse = { x: 0, y: 0, px: -999, py: -999 };
    this.boot(0);
    this.settle(0);
  }
  componentWillUnmount() {
    this.alive = false;
    this.teardown();
    document.body.classList.remove('no-scroll');
    clearTimeout(this.rt); clearTimeout(this.tt); clearTimeout(this.bt);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointermove', this.onMove);
  }
  componentDidUpdate(_, prev) {
    if (prev && prev.cart !== this.state.cart) document.body.classList.toggle('no-scroll', !!this.state.cart);
    if (prev && prev.lang !== this.state.lang && window.ScrollTrigger) requestAnimationFrame(() => { window.ScrollTrigger.sort(); window.ScrollTrigger.refresh(); });
  }
  boot(n) {
    if (!this.alive) return;
    if (!this.el || ((!window.gsap || !window.ScrollTrigger) && n < 80)) { this.bt = setTimeout(() => this.boot(n + 1), 50); return; }
    window.addEventListener('resize', this.onResize, { passive: true });
    if (!this.isMobile() && window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', this.onMove, { passive: true });
    this.first = true; this.fly = { k: 1 }; /* 0 = bags off-stage, 1 = landed */
    this.build();
  }
  /* the roast pins late, so once it is in, everything below it is measured again in page order */
  settle(n) {
    const ST = window.ScrollTrigger; if (!this.alive || n > 120) return;
    if (ST && ST.getAll().some((t) => t.pin && t.pin.id === 'roast')) { ST.sort(); ST.refresh(); ST.sort(); ST.refresh(); return; }
    setTimeout(() => this.settle(n + 1), 100);
  }
  isMobile() {
    return window.innerWidth <= 860 || (window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 1024);
  }
  isStatic() {
    return !window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  onResize = () => {
    const w = window.innerWidth;
    if (Math.abs(w - this.w) <= 2) return; /* ignore address bar & mobile keyboard height changes */
    clearTimeout(this.rt);
    this.rt = setTimeout(() => { if (!this.alive) return; this.build(); }, 220);
  };
  onMove = (e) => {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = (e.clientY / Math.min(window.innerHeight, 1000)) * 2 - 1;
    this.mouse.px = e.clientX; this.mouse.py = e.clientY;
    if (this.ringTo && e.pointerType !== 'touch') {
      this.ringTo.x(e.clientX); this.ringTo.y(e.clientY);
      const hot = e.target.closest && e.target.closest('a,button,input,select');
      if (hot !== this.hot) { this.hot = hot; window.gsap.to(this.ringEl, { scale: hot ? 1.7 : 1, opacity: 1, duration: .35 }); }
    }
  };
  teardown() {
    if (this.tick && window.gsap) window.gsap.ticker.remove(this.tick);
    if (this.ctx) this.ctx.revert();
    if (this.heroIO) { this.heroIO.disconnect(); this.heroIO = null; }
    if (this.uspIO) { this.uspIO.disconnect(); this.uspIO = null; }
    this.ctx = this.tick = this.ringTo = null;
  }

  /* ---------- motion ---------- */
  build() {
    const el = this.el; if (!el) return;
    this.teardown();
    this.w = window.innerWidth; this.h = window.innerHeight;
    const still = this.isStatic();
    const mobile = this.isMobile();
    el.classList.toggle('is-static', still);
    el.classList.toggle('is-mobile', mobile);
    el.style.setProperty('--vh', Math.max(this.h, 520) + 'px');
    const oldPre = this.$('.pre');
    const gsap = window.gsap, ST = window.ScrollTrigger;
    if (!gsap || !ST) { if (oldPre) oldPre.remove(); return; }
    gsap.registerPlugin(ST);
    ST.config({ ignoreMobileResize: true });
    this.embersTick = this.heroTick = this.grindTick = null;
    this.ctx = gsap.context(() => {
      this.embers(gsap, still, mobile);
      this.envelope(gsap, ST, still, mobile);
      this.grind(gsap, ST, still);
      if (still) { if (oldPre) oldPre.remove(); this.hero(gsap, ST, true, mobile); return; }
      if (mobile) {
        if (oldPre) oldPre.remove();
        if (this.first) {
          this.fly.k = .72;
          gsap.fromTo(this.fly, { k: .72 }, { k: 1, duration: .7, ease: 'power3.out' });
          gsap.from(this.$$('.hero-copy > *'), { y: 18, opacity: 0, duration: .48, stagger: .05, ease: 'power3.out' });
        } else {
          this.fly.k = 1;
        }
      } else {
        if (this.first) this.curtain(gsap);
        else if (oldPre) oldPre.remove();
      }
      this.hero(gsap, ST, false, mobile);
      this.story(gsap);
      this.reveals(gsap, mobile);
      gsap.to(this.$('.bar i'), { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .25 } });
      if (!mobile && this.w > 1024 && window.matchMedia('(hover: hover)').matches) {
        this.ringEl = this.$('.ring');
        this.ringTo = { x: gsap.quickTo(this.ringEl, 'x', { duration: .35, ease: 'power3' }), y: gsap.quickTo(this.ringEl, 'y', { duration: .35, ease: 'power3' }) };
      }
    }, el);
    this.first = false;
    const a = this.embersTick, b = this.heroTick, g = this.grindTick;
    if (a || b || g) {
      let lastMob = 0;
      this.tick = (t, dt) => {
        if (mobile) { if (t - lastMob < 0.02) return; lastMob = t; }
        a && a(t, dt); b && b(t, dt); g && g(t, dt);
      };
      gsap.ticker.add(this.tick);
    }
    ST.sort(); ST.refresh();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.alive && ST.refresh());
  }

  curtain(gsap) {
    const pre = this.$('.pre'), n = this.$('.pre-n'), o = { v: 0 };
    if (!pre) return;
    pre.style.animation = 'none';
    pre.style.pointerEvents = 'none';
    gsap.timeline()
      .to(o, { v: 100, duration: .25, ease: 'power2.out', onUpdate: () => { n.textContent = String(Math.round(o.v)).padStart(2, '0'); } })
      .to(pre, { opacity: 0, duration: .3, ease: 'power2.out' })
      .call(() => { pre.style.display = 'none'; pre.remove(); })
      .from(this.$$('.hero-copy > *'), { y: 20, opacity: 0, duration: .5, stagger: .05, ease: 'power3.out' }, '-=.2')
      .fromTo(this.fly, { k: .65 }, { k: 1, duration: .75, ease: 'power3.out' }, '<-.1');
    this.fly.k = .65;
  }

  embers(gsap, still, mobile) {
    const cv = this.$('#embers'), g = cv.getContext('2d');
    const W = this.w, H = this.h, d = 1;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const sp = document.createElement('canvas'); sp.width = sp.height = 64;
    const s = sp.getContext('2d'), gr = s.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,236,202,1)'); gr.addColorStop(.18, 'rgba(229,207,169,.75)'); gr.addColorStop(.5, 'rgba(198,167,123,.16)'); gr.addColorStop(1, 'rgba(198,167,123,0)');
    s.fillStyle = gr; s.fillRect(0, 0, 64, 64);
    const R = Math.random, n = mobile ? 22 : 28;
    const P = Array.from({ length: n }, () => { const z = R(); return { x: R() * W, y: R() * H, z, r: 1.6 + z * z * 9 + (R() > .95 ? 12 : 0), v: 7 + z * 24, p: R() * 6.3, w: .4 + R() * .9, a: .18 + R() * .5, dx: 0, dy: 0 }; });
    if (still) {
      g.clearRect(0, 0, W, H);
      for (const q of P) { g.globalAlpha = q.a * .65 * (q.r > 12 ? .35 : 1); g.drawImage(sp, q.x - q.r, q.y - q.r, q.r * 2, q.r * 2); }
      g.globalAlpha = 1; this.embersTick = null; return;
    }
    let ls = window.scrollY || 0, lastE = 0;
    this.embersTick = (t, dt) => {
      if (t - lastE < 0.04) return; lastE = t;
      const k = Math.min(dt, 50) / 1000, sy = window.scrollY || 0, ds = Math.max(-60, Math.min(60, sy - ls)); ls = sy;
      const m = this.mouse;
      g.clearRect(0, 0, W, H);
      for (const q of P) {
        q.y -= q.v * k + ds * (.05 + q.z * .22);
        q.x += Math.sin(t * q.w + q.p) * 9 * k + m.x * q.z * 5 * k;
        const ax = q.x - m.px, ay = q.y - m.py, dd = ax * ax + ay * ay;
        if (dd < 26000 && dd > 1) { const f = (1 - dd / 26000) * 70 * k, l = Math.sqrt(dd); q.dx += ax / l * f; q.dy += ay / l * f; }
        q.x += q.dx * k * 14; q.y += q.dy * k * 14; q.dx *= .93; q.dy *= .93;
        if (q.y < -24) { q.y = H + 20; q.x = R() * W; } else if (q.y > H + 26) q.y = -20;
        if (q.x < -24) q.x = W + 20; else if (q.x > W + 24) q.x = -20;
        g.globalAlpha = q.a * (.6 + .4 * Math.sin(t * 1.3 * q.w + q.p)) * (q.r > 12 ? .35 : 1);
        g.drawImage(sp, q.x - q.r, q.y - q.r, q.r * 2, q.r * 2);
      }
    };
  }

  hero(gsap, ST, still, mobile) {
    const tilt = this.$('.duo-tilt'), duo = this.$$('.duo .b3'), faces = duo.map((b) => b.querySelector('.face')), stage = this.$('.stage3d'), hero = this.$('#hero'), ghost = this.$('.ghost');
    /* phase, x-radius, y-offset, size, speed, blur, spin */
    const B = [[.4, .60, .30, .30, .16, 0, 1], [2.1, .56, -.34, .20, -.13, 1.2, -1], [3.5, .56, -.36, .17, .19, 0, 1], [5.0, .50, -.12, .13, -.21, 2.6, 1], [1.2, .78, .44, .40, .10, 7, -1]];
    const els = this.$$('.hb'), st = { k: 0 }, cur = { x: 0, y: 0 };
    const W = stage.offsetWidth || (mobile ? this.w - 32 : 520);
    const H = stage.offsetHeight || (mobile ? 260 : 540);
    const S = Math.min(W, H * 1.05);
    const sizes = B.map((row) => Math.round(S * row[3] * (mobile ? .78 : 1)));
    let on = true, uspOn = false;
    els.forEach((e, i) => {
      e.style.width = sizes[i] + 'px';
      e.style.filter = 'none';
      if (mobile && i >= 3) e.style.display = 'none';
    });
    if (mobile && 'IntersectionObserver' in window) {
      if (this.heroIO) this.heroIO.disconnect();
      const io = new IntersectionObserver((ents) => { on = ents[0].isIntersecting; }, { rootMargin: '80px' });
      io.observe(hero);
      this.heroIO = io;
    }
    if (!still) {
      gsap.to(st, { k: 1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65, onToggle: (s) => { on = s.isActive || s.progress < 1; } } });
      gsap.to(ghost, { xPercent: -8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65 } });
      this.$$('.pbag').forEach((b, i) => gsap.fromTo(b, { scale: .78, rotation: i ? 10 : -10 }, { scale: 1.02, rotation: 0, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top 92%', end: 'center 52%', scrub: .55 } }));
      gsap.fromTo(this.$('.kimg'), { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.look', start: 'top bottom', end: 'bottom top', scrub: .55 } });
    }
    const env = this.$('.env-tilt'), uspSec = this.$('#usp');
    if (uspSec && 'IntersectionObserver' in window) {
      this.uspIO = new IntersectionObserver((ents) => { uspOn = ents[0].isIntersecting; }, { rootMargin: '120px' });
      this.uspIO.observe(uspSec);
    }
    if (mobile && env) env.style.transform = `translate3d(0,${this.envY || 0}px,0) rotateX(6deg)`;
    let t0 = null;
    const activeCount = mobile ? 3 : els.length;
    const renderHero = (t) => {
      if (!mobile) {
        cur.x += (this.mouse.x - cur.x) * .07; cur.y += (this.mouse.y - cur.y) * .07;
        if (uspOn && env) env.style.transform = `translate3d(0,${this.envY || 0}px,0) rotateY(${(cur.x * 9).toFixed(1)}deg) rotateX(${(6 - cur.y * 5).toFixed(1)}deg)`;
        if (!on) return;
        tilt.style.transform = `rotateY(${cur.x * 14}deg) rotateX(${-cur.y * 10}deg)`;
      } else {
        if (uspOn && env) env.style.transform = `translate3d(0,${this.envY || 0}px,0) rotateX(6deg)`;
        if (!on) return;
      }
      const k = st.k, e = k * k * (3 - 2 * k);
      const T = 6.4, n = Math.floor(t / T), u = Math.max(0, (t / T - n - .52) / .48), turn = n + u * u * u * (u * (6 * u - 15) + 10), miss = 1 - this.fly.k;
      const spreadX = Math.min(S * (mobile ? .33 : .27), W * (mobile ? .24 : .25));
      duo.forEach((b, i) => {
        const a = .56 + Math.PI * (turn + i), c = Math.cos(a), z = Math.sin(a), side = i ? -1 : 1;
        const bx = c * spreadX * (1 + e * 1.3) + side * miss * W * .9;
        const by = Math.sin(t * .8 + i * 2.4) * (mobile ? 6 : 11) - z * 5 + miss * H * .35 + e * H * .16;
        const ry = -c * (mobile ? 12 : 20) + Math.sin(t * .55 + i * 1.9) * (mobile ? 4 : 9) + side * (miss * 400 + e * 80);
        const tz = mobile ? z * 60 : z * 170 - e * 160;
        b.style.transform = `translate3d(${bx.toFixed(1)}px,${by.toFixed(1)}px,${tz.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) rotateZ(${(c * 2.4).toFixed(1)}deg)`;
        faces[i].style.opacity = (.86 + z * .22).toFixed(2);
      });
      for (let i = 0; i < activeCount; i++) {
        const el = els[i], [ph, rx, oy, sz, sp, , spin] = B[i], a = ph + t * sp * 2;
        const depth = Math.sin(a), size = sizes[i], out = 1 + e * 2.4;
        const x = Math.cos(a) * rx * S * .94 * out + (mobile ? 0 : cur.x * (14 + sz * 90));
        const y = (oy + depth * .13) * H * out + (mobile ? 0 : cur.y * (10 + sz * 60)) + e * H * .12;
        el.style.zIndex = i === 4 || (i === 0 && depth > 0) ? 4 : 2;
        el.style.opacity = (Math.max(0, 1 - Math.max(0, k - .45) * 2.2) * (i === 4 ? .8 : .78 + depth * .22)).toFixed(2);
        el.style.transform = `translate3d(${(x - size / 2).toFixed(1)}px,${(y - size / 2).toFixed(1)}px,0) rotate(${(spin * (t * 11 + i * 70 + e * 320)).toFixed(1)}deg) scale(${(1 + depth * .14 + e * .5).toFixed(3)})`;
      }
    };
    if (still) { renderHero(0); return; }
    renderHero(0);
    this.heroTick = (t) => { if (t0 === null) t0 = t; renderHero(t - t0); };
  }

  story(gsap) {
    this.$$('.story-text').forEach((p) => {
      gsap.fromTo(p.querySelectorAll('.story-word'), { opacity: .34 }, { opacity: 1, stagger: .5, duration: 1, ease: 'none', scrollTrigger: { trigger: this.$('.story-box'), start: 'top 82%', end: 'bottom 58%', scrub: .35 } });
    });
  }

  reveals(gsap, mobile) {
    const dy = mobile ? 24 : 44, dur = mobile ? .52 : .88, stg = mobile ? .05 : .08, st = mobile ? 'top 95%' : 'top 84%';
    const up = (els, trg) => {
      if (!trg || !els || !els.length) return;
      gsap.from(els, { y: dy, opacity: 0, duration: dur, stagger: stg, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: trg, start: st, once: true, fastScrollEnd: true } });
    };
    this.$$('.rv-g').forEach((g) => up(g.children, g));
    up(this.$$('.facts > div'), this.$('.facts'));
    up(this.$$('.gh'), this.$('.gh'));
    up(this.$$('.utext h2'), this.$('.utext'));
    gsap.from(this.$('.mono'), { scale: .86, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.mono', start: 'top 100%', end: 'top 68%', scrub: .45 } });
  }

  /* Section 4: the envelope opens, the card rises out, then everything seals again. */
  envelope(gsap, ST, still, mobile) {
    const env = this.$('.env'), flap = this.$('.e-flap'), card = this.$('.e-card'), seal = this.$('#usp .seal'), lines = this.$$('.uline');
    const s = { f: 0, y: 0, z: 0, r: 0, up: 0, ry: 0, k: 1, sh: -60 };
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, paused: still });
    const draw = () => {
      const h = env.offsetHeight || 300;
      flap.style.transform = `translateZ(${20 - s.f * 19}px) rotateX(${s.f * 180}deg)`;
      card.style.transform = `translate3d(0,${s.y * h}px,${7 + s.z}px) rotateY(${s.ry}deg) rotateZ(${s.r}deg) scale(${1 + s.z / 900})`;
      this.envY = s.up * h;
      if (mobile) { const et = this.$('.env-tilt'); if (et) et.style.transform = `translate3d(0,${this.envY.toFixed(1)}px,0) rotateX(6deg)`; }
      seal.style.transform = `translateZ(5px) scale(${s.k})`;
    };
    if (!still) gsap.set(lines, { opacity: .28 });
    tl.to(s, { k: 1.14, duration: .35, ease: 'power2.out' }, .3).to(s, { k: 1, duration: .35 }, .65)
      .to(s, { f: 1, duration: 1.9 }, .8).to(s, { up: .5, duration: 2.2 }, .9)
      .to(lines[0], { opacity: 1, duration: .7 }, .8)
      .to(s, { y: -1.1, duration: 1.9 }, 2.4).to(s, { r: -2.5, duration: 1 }, 2.6)
      .to(lines[1], { opacity: 1, duration: .7 }, 2.7)
      .to(s, { z: 150, y: -.62, r: 0, duration: 1.2, ease: 'power3.out' }, 4.3).to(s, { ry: -13, duration: .8 }, 4.3).to(s, { ry: 9, duration: 1.5, ease: 'sine.inOut' }, 5.1).to(s, { ry: 0, duration: .7 }, 6.6)
      .fromTo(this.$('.sheen i'), { left: '-60%' }, { left: '130%', duration: 1.3 }, 5)
      .to(lines[2], { opacity: 1, duration: .7 }, 5)
      .to(s, { z: 0, y: -1.1, duration: .9 }, 7.2)
      .to(s, { y: 0, duration: 1.5 }, 8.1)
      .to(s, { f: 0, duration: 1.5 }, 9.5).to(s, { up: 0, duration: 1.7 }, 9.2)
      .to(s, { k: 1.32, duration: .25, ease: 'power2.out' }, 10.75).to(s, { k: 1, duration: .35, ease: 'power4.in' }, 11)
      .to({}, { duration: .9 }, 11.35);
    if (still) tl.time(6.6);
    else {
      tl.eventCallback('onUpdate', draw);
      ST.create({ trigger: '.ustage', start: 'top top', end: mobile ? '+=1300' : '+=1900', pin: true, scrub: mobile ? .35 : .45, animation: tl, anticipatePin: 1, fastScrollEnd: true, refreshPriority: 2 });
    }
    draw();
  }

  /* Section 5: whole beans fall on one side; on the other they cross the burr and turn to grounds. */
  grind(gsap, ST, still) {
    const sec = this.$('#grind'), cv = this.$('.gfx'), g = cv.getContext('2d'), cols = this.$$('.gcol'), pics = this.$$('.gpic');
    const hb = this.$$('.hb img'), imgs = [hb[1], hb[0], hb[3]], d = Math.min(window.devicePixelRatio || 1, 1.5);
    const R = Math.random, small = this.w < 861;
    let geo = null, sprites = null, on = still, next = [0, .4], beans = [], dust = [], flash = 0;
    const measure = () => {
      const o = sec.getBoundingClientRect(), z = o.width / (sec.offsetWidth || 1) || 1;
      const w = sec.offsetWidth, h = sec.offsetHeight;
      if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = w * d; cv.height = h * d; }
      geo = { w, h, p: cols.map((c, i) => { const b = pics[i].getBoundingClientRect(); return { x: (b.left + b.width / 2 - o.left) / z, w: b.width / z, y: (b.top - o.top) / z, h: b.height / z }; }) };
    };
    const raster = () => {
      if (!imgs.every((m) => m.complete && m.naturalWidth)) return false;
      sprites = imgs.map((m) => { const c = document.createElement('canvas'); c.width = c.height = 110; c.getContext('2d').drawImage(m, 0, 0, 110, 110); return c; });
      return true;
    };
    const tones = ['#5A2E14', '#7A431F', '#3A1C0C', '#96592C', '#2A1409'];
    const step = (k, t) => {
      geo.p.forEach((p, i) => {
        next[i] -= k;
        const drop = small ? 112 : 182, top = p.y - drop;
        if (next[i] <= 0) {
          next[i] = .08 + R() * .13;
          const spread = i ? .13 : .3;
          beans.push({ i, x: p.x + (i ? p.w * .07 : 0) + (R() - .5) * 2 * p.w * spread, y: top - 10 - R() * 30, vy: 40 + R() * 60, vx: (R() - .5) * 24, a: R() * 6.3, va: (R() - .5) * 7, s: (small ? 20 : 28) + R() * (small ? 12 : 20), q: sprites[(R() * 3) | 0], o: 0 });
        }
      });
      const G = 520;
      beans = beans.filter((b) => {
        const p = geo.p[b.i], cut = p.y - (small ? 30 : 48), end = p.y + p.h * .34;
        b.vy += G * k; b.y += b.vy * k; b.x += b.vx * k; b.a += b.va * k; b.o = Math.min(1, b.o + k * 5);
        if (b.i === 1 && b.y > cut) {
          flash = 1;
          for (let n = 0; n < 12; n++) dust.push({ x: b.x + (R() - .5) * b.s, y: cut + R() * 8, vx: (R() - .5) * 170, vy: -50 + R() * 190, s: 1.2 + R() * 2.9, c: tones[(R() * 5) | 0], e: p.y + p.h * (.16 + R() * .24), hot: R() > .9 });
          return false;
        }
        if (b.y > end - 70) b.o = Math.max(0, (end - b.y) / 70);
        return b.y < end;
      });
      dust = dust.filter((q) => { q.vy += G * .8 * k; q.vx *= 1 - 1.6 * k; q.x += q.vx * k; q.y += q.vy * k; return q.y < q.e; });
      flash *= 1 - 5 * k;
    };
    const burr = (t, front) => {
      const p = geo.p[1], y = p.y - (small ? 30 : 48), cx = p.x + p.w * .07, rx = p.w * .24, ry = rx * .13, N = 34;
      for (let n = 0; n < N; n++) {
        const a = (n / N) * Math.PI * 2 + t * 2.6, z = Math.sin(a);
        if ((z > 0) !== front) continue;
        const x = cx + Math.cos(a) * rx, yy = y + z * ry;
        g.globalAlpha = front ? .95 : .35; g.strokeStyle = '#E5CFA9'; g.lineWidth = front ? 2 : 1.2;
        g.beginPath(); g.moveTo(x, yy - 5); g.lineTo(x + Math.sin(a) * 5, yy + 7); g.stroke();
      }
      g.globalAlpha = front ? .9 : .3; g.lineWidth = 1.4; g.strokeStyle = '#C6A77B';
      g.beginPath(); g.ellipse(cx, y, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2); g.stroke();
      if (!front) { const l = g.createRadialGradient(cx, y, 0, cx, y, rx * 1.3); l.addColorStop(0, `rgba(240,180,100,${.12 + flash * .3})`); l.addColorStop(1, 'rgba(240,180,100,0)'); g.globalAlpha = 1; g.fillStyle = l; g.save(); g.translate(0, y * .6); g.scale(1, .4); g.fillRect(cx - rx * 1.4, y - rx * 1.4, rx * 2.8, rx * 2.8); g.restore(); }
    };
    const paint = (t) => {
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, geo.w, geo.h);
      burr(t, false);
      beans.forEach((b) => { g.save(); g.globalAlpha = b.o; g.translate(b.x, b.y); g.rotate(b.a); g.drawImage(b.q, -b.s / 2, -b.s / 2, b.s, b.s); g.restore(); });
      dust.forEach((q) => { g.globalAlpha = q.hot ? 1 : .95; g.fillStyle = q.hot ? '#F0C88E' : q.c; g.fillRect(q.x, q.y, q.s, q.s); });
      burr(t, true); g.globalAlpha = 1;
    };
    let lastG = 0;
    this.grindTick = (t, dt) => {
      if (!on) return;
      if (!still && t - lastG < 0.032) return; lastG = t;
      if (!sprites && !raster()) return;
      if (!geo) measure();
      if (still) { for (let i = 0; i < 70; i++) step(.03, i * .03); paint(1); on = false; return; }
      step(Math.min(dt, 40) / 1000, t); paint(t);
    };
    if (!still) {
      ST.create({ trigger: sec, start: 'top 90%', end: 'bottom 5%', onToggle: (s) => { on = s.isActive; } });
      const out = small ? 60 : 190, dirs = cols.map((c) => Math.sign(c.offsetLeft + c.offsetWidth / 2 - c.parentElement.offsetWidth / 2) || 1);
      cols.forEach((c, i) => small ? gsap.from(c, { y: 32, opacity: 0, duration: .55, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: c, start: 'top 94%', once: true, fastScrollEnd: true } }) : gsap.from(c, { x: dirs[i] * out, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: '.split', start: 'top 92%', end: 'top 48%', scrub: .5 } }));
    }
  }

  /* ---------- shop ---------- */
  seal() {
    const g = window.gsap; if (!g || !this.el) return;
    g.fromTo(this.$('.env'), { scale: .95, rotateZ: -1.8 }, { scale: 1, rotateZ: 0, duration: 1.1, ease: 'elastic.out(1,.45)', overwrite: 'auto' });
    g.fromTo(this.$('.sheen i'), { left: '-60%' }, { left: '130%', duration: 1, ease: 'power2.inOut', overwrite: true });
  }
  put(bag, extra) {
    this.lastFocus = document.activeElement;
    this.setState((s) => ({ ...extra, [bag]: Math.min(20, s[bag] + 1), cart: true, menu: false, err: false }), () => this.focusCart());
  }
  choose(grind) { this.lastFocus = document.activeElement; this.setState({ grind, cart: true, menu: false, err: false }, () => this.focusCart()); }
  focusCart() { setTimeout(() => { const x = this.el && this.$('.drawer .x'); x && x.focus({ preventScroll: true }); }, 80); }
  close() { this.setState({ cart: false }); if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus({ preventScroll: true }); }

  renderVals() {
    const s = this.state, ar = s.lang === 'ar', set = (o) => () => this.setState(o), val = (k) => (e) => this.setState({ [k]: e.target.value, err: false });
    const names = { dedica: "De'Longhi Dedica", breville: 'Breville / Sage', gaggia: 'Gaggia Classic', moka: 'Moka Pot' };
    const qty = s.esp + s.blo, n = s.cups * 22, f = (x) => x.toLocaleString('en-US');
    const okPhone = /^(\+?20|0)?1[0125]\d{8}$/.test(s.phone.replace(/[\s-]/g, '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
    const bad = { n: s.err && !s.name.trim(), p: s.err && !okPhone, a: s.err && !s.area.trim() };
    const seg = (b) => (b ? 'on' : ''), step = (k, d) => () => this.setState((p) => ({ [k]: Math.max(0, Math.min(20, p[k] + d)) }));
    const T = (a, e) => (ar ? a : e);
    return {
      root: this.root, lang: s.lang, dir: ar ? 'rtl' : 'ltr',
      toggleLang: () => this.setState({ lang: ar ? 'en' : 'ar' }),
      menuOpen: s.menu, menuCls: 'mobile-menu' + (s.menu ? ' on' : ''), toggleMenu: set({ menu: !s.menu }),
      go: (e) => {
        const link = e.currentTarget || (e.target && e.target.closest && e.target.closest('a[href^="#"]'));
        const id = link && link.getAttribute('href');
        const el = id && this.$(id);
        if (!el) return;
        e.preventDefault();
        const mob = this.isMobile();
        const off = (id === '#roast' || id === '#usp') ? 0 : (mob ? 76 : 24);
        const scrollNow = () => {
          const curY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
          const top = id === '#hero' ? 0 : Math.max(0, Math.round(el.getBoundingClientRect().top + curY - off));
          if (this.scrollTw) { this.scrollTw.kill(); this.scrollTw = null; }
          if (mob || this.isStatic() || !window.gsap) {
            window.scrollTo(0, top);
            document.documentElement.scrollTop = top;
            document.body.scrollTop = top;
            if (window.ScrollTrigger) {
              window.ScrollTrigger.update();
              setTimeout(() => { window.ScrollTrigger.update(); }, 90);
            }
          } else {
            const sc = { y: curY };
            const cancel = () => { if (this.scrollTw) { this.scrollTw.kill(); this.scrollTw = null; } };
            window.addEventListener('wheel', cancel, { once: true, passive: true });
            window.addEventListener('touchstart', cancel, { once: true, passive: true });
            const dist = Math.abs(top - curY);
            const dur = Math.min(0.85, Math.max(0.32, dist / 4500));
            this.scrollTw = window.gsap.to(sc, {
              y: top, duration: dur, ease: 'power3.out',
              onUpdate: () => { window.scrollTo(0, sc.y); document.documentElement.scrollTop = sc.y; },
              onComplete: () => {
                this.scrollTw = null;
                window.removeEventListener('wheel', cancel);
                window.removeEventListener('touchstart', cancel);
                const t2 = id === '#hero' ? 0 : Math.max(0, Math.round(el.getBoundingClientRect().top + (window.scrollY || 0) - off));
                if (Math.abs(t2 - (window.scrollY || 0)) > 6) { window.scrollTo(0, t2); document.documentElement.scrollTop = t2; }
              }
            });
          }
        };
        if (this.state.menu) this.setState({ menu: false }, () => requestAnimationFrame(scrollNow));
        else scrollNow();
      },
      t: {
        navLabel: T('التنقل الرئيسي', 'Main'), menu: T('القائمة', 'Menu'), close: T('إغلاق', 'Close'), cart: T('السلة', 'Cart'), story: T('قصتي', 'My story'), grind: T('حبوب أو مطحون', 'Whole bean or ground'), roast: T('رحلة التحميص', 'The roast'),
        espAlt: T('كيس Fundamental Egyptian Espresso وزن 250 جم', 'Fundamental Egyptian Espresso bag, 250 g'), bloAlt: T('كيس Fundamental Blonde Roast وزن 250 جم', 'Fundamental Blonde Roast bag, 250 g'), pickBag: T('اختار الكيس', 'Pick the bag'), pickMachine: T('اختار ماكينتك', 'Pick your machine'),
        beansAlt: T('حبوب قهوة محمّصة', 'Roasted whole coffee beans'), groundAlt: T('قهوة مطحونة طازج في البورتافلتر', 'Freshly ground coffee in a portafilter'),
        b1: T('حبة بلوند', 'Blonde roast bean'), b2: T('حبة ميديام', 'Medium roast bean'), b3: T('حبة دارك', 'Dark roast bean'),
        peepAlt: T('مندوبة Fundamental من العين السحرية', 'Fundamental delivery seen through the door peephole'), kitchenAlt: T('صباح في مطبخ قاهري مع كيس Fundamental', 'A Cairo kitchen morning with the Fundamental bag'),
        less: T('قلّل', 'Less'), more: T('زوّد', 'More'), areaPh: T('المعادي، مدينة نصر، التجمع…', 'Maadi, Nasr City, New Cairo…'),
      },
      machines: Object.keys(names).map((id) => ({ label: names[id], on: s.machine === id, cls: 'mc' + (s.machine === id ? ' on' : ''), pick: () => { this.setState({ machine: id }); this.seal(); } })),
      machine: s.machine, machineLabel: names[s.machine], bagLabel: s.bag === 'blo' ? 'Blonde Roast' : 'Egyptian Espresso', setMachine: val('machine'),
      cups: s.cups, setCups: (e) => this.setState({ cups: +e.target.value }),
      cupsAr: ['كوب واحد', 'كوبين', '3 أكواب', '4 أكواب'][s.cups - 1], cupsEn: s.cups + (s.cups > 1 ? ' cups' : ' cup'),
      cafe: f(n * 100), ital: f(n * 100), ours: f(n * 25), save: f(n * 75), wCafe: s.cups * 25 + '%', wOurs: s.cups * 6.25 + '%',
      qty, nEsp: s.esp, nBlo: s.blo, total: f(qty * 400), isEmpty: qty === 0, hasItem: qty > 0,
      incEsp: step('esp', 1), decEsp: step('esp', -1), incBlo: step('blo', 1), decBlo: step('blo', -1),
      addEsp: () => this.put('esp'), addBlo: () => this.put('blo'), addWithCard: () => { this.seal(); this.put(s.bag); },
      addWhole: () => this.choose('whole'), addGround: () => this.choose('ground'),
      isEsp: s.bag === 'esp', isBlo: s.bag === 'blo', kEsp: seg(s.bag === 'esp'), kBlo: seg(s.bag === 'blo'), pickEsp: () => { this.setState({ bag: 'esp' }); this.seal(); }, pickBlo: () => { this.setState({ bag: 'blo' }); this.seal(); },
      openCart: () => { this.lastFocus = document.activeElement; this.setState({ cart: true, menu: false }, () => this.focusCart()); }, closeCart: () => this.close(),
      drawerKey: (e) => { if (e.key === 'Escape') this.close(); },
      scrimCls: 'scrim' + (s.cart ? ' on' : ''), drawerCls: 'drawer' + (s.cart ? ' on' : ''),
      isWhole: s.grind === 'whole', isGround: s.grind === 'ground', gWhole: seg(s.grind === 'whole'), gGround: seg(s.grind === 'ground'), setWhole: set({ grind: 'whole' }), setGround: set({ grind: 'ground' }),
      isCod: s.pay === 'cod', isInsta: s.pay === 'insta', pCod: seg(s.pay === 'cod'), pInsta: seg(s.pay === 'insta'), setCod: set({ pay: 'cod' }), setInsta: set({ pay: 'insta' }),
      name: s.name, phone: s.phone, area: s.area, setName: val('name'), setPhone: val('phone'), setArea: val('area'),
      fName: 'fld' + (bad.n ? ' bad' : ''), fPhone: 'fld' + (bad.p ? ' bad' : ''), fArea: 'fld' + (bad.a ? ' bad' : ''), showErr: s.err,
      submit: () => {
        if (!s.name.trim() || !okPhone || !s.area.trim()) { this.setState({ err: true }); return; }
        this.setState({ cart: false, esp: 0, blo: 0, err: false, toast: true, orderNo: 'FND-' + (1000 + Math.floor(Math.random() * 9000)) });
        clearTimeout(this.tt); this.tt = setTimeout(() => this.alive && this.setState({ toast: false }), 7000);
      },
      orderNo: s.orderNo, toastCls: 'toast' + (s.toast ? ' on' : ''),
    };
  }
}

new Site().mount(document.querySelector('.site'));
