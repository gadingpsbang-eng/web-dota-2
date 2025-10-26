// scpitc.js
document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Navbar scroll (tambah class .scrolled) ---------- */
  const header = document.querySelector('header');
  const scrollThreshold = 20;
  function onScroll() {
    if (window.scrollY > scrollThreshold) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    // show back-to-top button
    const btt = document.querySelector('#backToTop');
    if (btt) {
      if (window.scrollY > 400) btt.classList.add('visible');
      else btt.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- Smooth scroll for nav links (anchors) ---------- */
  document.querySelectorAll('nav a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Testimonial Like buttons (toggle + counter in sessionStorage) ---------- */
  document.querySelectorAll('.testi-card .like').forEach((btn, idx) => {
    // use dataset key per card
    const key = `testi-like-${idx}`;
    // init counter element (visual)
    btn.dataset.count = sessionStorage.getItem(key) || '0';
    btn.title = `Likes: ${btn.dataset.count}`;

    btn.addEventListener('click', () => {
      // toggle liked state
      const liked = btn.classList.toggle('liked');
      let count = Number(sessionStorage.getItem(key) || 0);
      count = liked ? count + 1 : Math.max(0, count - 1);
      sessionStorage.setItem(key, String(count));
      btn.dataset.count = String(count);
      btn.title = `Likes: ${count}`;

      // small pulse animation
      btn.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.18)' },
        { transform: 'scale(1)' }
      ], { duration: 260, easing: 'ease-out' });
    });
  });

  /* ---------- Hero select buttons: toggle active + friendly toast ---------- */
  document.querySelectorAll('.hero-card button').forEach(btn => {
    btn.addEventListener('click', () => {
      // toggle active appearance
      btn.classList.toggle('selected');
      // create a tiny toast / notification
      const name = btn.previousElementSibling?.innerText || 'Hero';
      showToast(`${name} dipilih!`, 1800);
    });
  });

  /* ---------- Contact form: prevent reload & show success message ---------- */
  const contactForm = document.querySelector('.kontak-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('input[type="text"]').value.trim();
      const email = contactForm.querySelector('input[type="email"]').value.trim();
      const message = contactForm.querySelector('textarea').value.trim();

      // simple validation
      if (!name || !email || !message) {
        showToast('Isi semua field terlebih dahulu.', 2200, true);
        return;
      }

      // visual success feedback
      showToast('Pesan terkirim! Terima kasih ⚔️', 2200);
      contactForm.reset();
    });
  }

  /* ---------- Back to top button (injected) ---------- */
  (function addBackToTop() {
    const btt = document.createElement('button');
    btt.id = 'backToTop';
    btt.innerText = '⬆';
    btt.setAttribute('aria-label', 'Kembali ke atas');
    Object.assign(btt.style, {
      position: 'fixed',
      right: '18px',
      bottom: '18px',
      padding: '10px 12px',
      borderRadius: '10px',
      border: 'none',
      background: 'rgba(0,0,0,0.6)',
      color: '#fff',
      cursor: 'pointer',
      zIndex: 9999,
      opacity: 0,
      transform: 'translateY(8px)',
      transition: 'all 220ms ease'
    });
    document.body.appendChild(btt);

    // visible class styles
    const style = document.createElement('style');
    style.textContent = `
      #backToTop.visible { opacity: 1 !important; transform: translateY(0) !important; }
      #backToTop:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0,0,0,0.6); }
    `;
    document.head.appendChild(style);

    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();

  /* ---------- Small helper: toast notifications ---------- */
  function showToast(message = '', duration = 1500, isError = false) {
    const id = 'site-toast';
    let toast = document.getElementById(id);
    if (!toast) {
      toast = document.createElement('div');
      toast.id = id;
      Object.assign(toast.style, {
        position: 'fixed',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: '30px',
        padding: '10px 18px',
        borderRadius: '12px',
        background: isError ? 'rgba(215,55,44,0.95)' : 'rgba(0,0,0,0.8)',
        color: '#fff',
        fontWeight: 600,
        zIndex: 10000,
        boxShadow: '0 6px 26px rgba(0,0,0,0.6)'
      });
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.background = isError ? 'rgba(215,55,44,0.95)' : 'rgba(0,0,0,0.8)';
    toast.style.opacity = '1';
    toast.animate([
      { transform: 'translateY(10px)', opacity: 0 },
      { transform: 'translateY(0)', opacity: 1 }
    ], { duration: 220, easing: 'ease-out' });

    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      toast.animate([
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(14px)', opacity: 0 }
      ], { duration: 220, easing: 'ease-in' }).onfinish = () => {
        toast.style.opacity = '0';
      };
    }, duration);
  }

  /* ---------- Accessibility small fix: focus styles for keyboard users ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('user-tab');
  });
});
