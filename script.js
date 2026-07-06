/* =========================================================
   script.js — Ebook Landing Page Interactions
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ——————————————————————————————————————
     1. COUNTDOWN TIMER
     —————————————————————————————————————— */
  (() => {
    const KEY = 'ebook_countdown_end';
    const HOURS = 6; // ساعات العد التنازلي

    // احصل على موعد الانتهاء أو أنشئ واحداً جديداً
    let endTime = localStorage.getItem(KEY);
    if (!endTime || Number(endTime) <= Date.now()) {
      endTime = Date.now() + HOURS * 60 * 60 * 1000;
      localStorage.setItem(KEY, endTime);
    }
    endTime = Number(endTime);

    const $hours   = document.getElementById('cd-hours');
    const $minutes = document.getElementById('cd-minutes');
    const $seconds = document.getElementById('cd-seconds');
    const $bar     = document.getElementById('countdownBar');

    function pad(n) { return String(n).padStart(2, '0'); }

    function tick() {
      const diff = endTime - Date.now();
      if (diff <= 0) {
        // أعد تعيين العد التنازلي
        endTime = Date.now() + HOURS * 60 * 60 * 1000;
        localStorage.setItem(KEY, endTime);
      }

      const remaining = Math.max(0, endTime - Date.now());
      const h = Math.floor(remaining / 3600000);
      const m = Math.floor((remaining % 3600000) / 60000);
      const s = Math.floor((remaining % 60000) / 1000);

      if ($hours)   $hours.textContent   = pad(h);
      if ($minutes) $minutes.textContent = pad(m);
      if ($seconds) $seconds.textContent = pad(s);
    }

    tick();
    setInterval(tick, 1000);
  })();


  /* ——————————————————————————————————————
     2. NAVBAR SCROLL EFFECT
     —————————————————————————————————————— */
  (() => {
    const navbar = document.getElementById('navbar');
    const countdownBar = document.getElementById('countdownBar');
    if (!navbar) return;

    function updateNavbar() {
      // ضع الـ navbar أسفل شريط العد التنازلي
      if (countdownBar) {
        const barBottom = countdownBar.getBoundingClientRect().bottom;
        navbar.style.top = Math.max(0, barBottom) + 'px';
      }
      navbar.classList.toggle('scrolled', window.scrollY > 80);
    }

    // شغّل فوراً عند التحميل
    updateNavbar();

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateNavbar();
          ticking = false;
        });
        ticking = true;
      }
    });
  })();


  /* ——————————————————————————————————————
     3. REVEAL-ON-SCROLL ANIMATIONS
     —————————————————————————————————————— */
  (() => {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(el => observer.observe(el));
  })();


  /* ——————————————————————————————————————
     4. STAT COUNTER ANIMATION
     —————————————————————————————————————— */
  (() => {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(el => observer.observe(el));

    function animateCount(el) {
      const target = parseInt(el.dataset.count, 10);
      const duration = 2000; // مدة الحركة بالمللي ثانية
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        el.textContent = '+' + current.toLocaleString('ar-SA');

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = '+' + target.toLocaleString('ar-SA');
        }
      }

      requestAnimationFrame(step);
    }
  })();


  /* ——————————————————————————————————————
     5. FAQ ACCORDION
     —————————————————————————————————————— */
  (() => {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // أغلق الكل أولاً
        faqItems.forEach(i => i.classList.remove('active'));

        // افتح العنصر الحالي إذا لم يكن مفتوحاً
        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  })();


  /* ——————————————————————————————————————
     6. HERO FLOATING PARTICLES
     —————————————————————————————————————— */
  (() => {
    const container = document.getElementById('particles');
    if (!container) return;

    const PARTICLE_COUNT = 30;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');

      const size = Math.random() * 4 + 2;
      p.style.width  = size + 'px';
      p.style.height = size + 'px';
      p.style.left   = Math.random() * 100 + '%';
      p.style.animationDuration = (Math.random() * 12 + 8) + 's';
      p.style.animationDelay    = (Math.random() * 10) + 's';
      p.style.opacity = Math.random() * 0.5 + 0.1;

      container.appendChild(p);
    }
  })();


  /* ——————————————————————————————————————
     7. SMOOTH SCROLL FOR ANCHOR LINKS
     —————————————————————————————————————— */
  (() => {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  })();


  /* ——————————————————————————————————————
     8. CTA BUTTON MICRO-INTERACTIONS
     —————————————————————————————————————— */
  (() => {
    const ctaButtons = document.querySelectorAll('.cta-btn');

    ctaButtons.forEach(btn => {
      // تأثير الموجة عند الضغط
      btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.35);
          width: 100px;
          height: 100px;
          transform: translate(-50%, -50%) scale(0);
          animation: rippleEffect 0.6s ease-out forwards;
          pointer-events: none;
        `;

        const rect = btn.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left) + 'px';
        ripple.style.top  = (e.clientY - rect.top) + 'px';

        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
      });
    });

    // أضف keyframe الحركة ديناميكياً
    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = `
        @keyframes rippleEffect {
          to {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
  })();

});
