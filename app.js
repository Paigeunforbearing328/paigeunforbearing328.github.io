(() => {
  const WORKS = [
    {
      img: 'assets/mascot-set.jpg',
      cat: '2D Brand Mascot · Featured',
      service: '2D Mascot / Character',
      title: 'Multi-Pose 2D Cartoon Character Pack',
      desc: 'Consistent multi-pose character sheet designed for brand mascots, sticker packs, packaging, marketing campaigns, and 2D animated shorts.',
      specs: 'Format: Multi-Pose Vector Set (AI, EPS, SVG, 300 DPI PNG) · Full Commercial Rights'
    },
    {
      img: 'assets/mascot-showcase.jpg',
      cat: '2D Mascots & Branding',
      service: '2D Mascot / Character',
      title: 'Custom 2D Brand Mascot & Character System',
      desc: 'Original hand-crafted cartoon mascots designed for restaurants, clothing labels, and consumer brands—built cleanly in vectors so they scale anywhere.',
      specs: 'Tools: Adobe Illustrator & Clip Studio Paint EX · Full Commercial Rights Included'
    },
    {
      img: 'assets/mascot-head.jpg',
      cat: '2D Brand Mascot',
      service: '2D Mascot / Character',
      title: 'Original 2D Character Head Emblem',
      desc: 'High-impact cartoon character emblem with confident line weights and bold shading crafted for merch patches, stickers, and creator branding.',
      specs: 'Deliverables: Layered Vector AI/EPS/SVG + Transparent High-Res PNG'
    },
    {
      img: 'assets/mascot-catdog.jpg',
      cat: '2D Character Illustration',
      service: '2D Mascot / Character',
      title: 'Cat & Dog Duo — Custom Vector Illustration',
      desc: 'Playful original vector character duo tailored for pet brands, greeting cards, packaging, and die-cut vinyl stickers.',
      specs: 'Tool: Adobe Illustrator · Clean Vector Layers & Print-Ready Colors'
    },
    {
      img: 'assets/tracing-1.jpg',
      cat: 'Manual Vector Tracing',
      service: 'Manual Vector Tracing',
      title: 'Low-Res Artwork → Crisp Print-Ready Vector',
      desc: '100% manual Adobe Illustrator Pen Tool redraw transforming blurry raster art into clean, scalable vector paths ready for DTF, screen printing, and signage.',
      specs: 'Tool: Adobe Illustrator · Deliverables: AI, EPS, SVG, CMYK PDF, 300 DPI PNG'
    },
    {
      img: 'assets/tracing-2.jpg',
      cat: 'Manual Vector Tracing',
      service: 'Manual Vector Tracing',
      title: 'Detailed Logo & Badge Vector Redraw',
      desc: 'Rebuilt from a low-resolution file with smooth curves, balanced line weights, and crisp typography ready for embroidery digitization and apparel printing.',
      specs: 'Tool: Adobe Illustrator · Zero Auto-Trace · Print & Embroidery Ready'
    },
    {
      img: 'assets/vector-showcase.jpg',
      cat: 'Print Prepress',
      service: 'Manual Vector Tracing',
      title: 'Why Print Shops Choose Manual Tracing',
      desc: 'Side-by-side prepress breakdown showing clean anchor points, sharp outer edges, and Pantone/CMYK spot separation readiness for commercial print shops.',
      specs: 'Format: Spot CMYK / Pantone · Ideal for DTF, Screen Print & Laser Engraving'
    },
    {
      img: 'assets/pinterest-strategy.jpg',
      cat: 'Pinterest Marketing & Pin Design',
      service: 'Pinterest Marketing & Pin Design',
      title: '3-Angle 1000×1500 Pinterest Pin System',
      desc: 'Turning one product into 3 scroll-stopping vertical Pinterest Pin angles (Lifestyle, Benefit Checklist, Seasonal Offer) optimized for US/UK Pinterest search.',
      specs: 'Size: 1000×1500 (2:3) · Includes SEO Pin Titles, Descriptions & Alt Text'
    },
    {
      img: 'assets/pinterest-redesign.jpg',
      cat: 'Pinterest Pin Redesign',
      service: 'Pinterest Marketing & Pin Design',
      title: 'Plain Product Photo → High-CTR Vertical Pin',
      desc: 'Before-and-after Pin conversion redesign with clear mobile typography, strong contrast, and click-worthy value hooks for e-commerce & Etsy sellers.',
      specs: 'Proven Organic Growth: 95 → 1.9k+ Monthly Views on @aichashiq'
    },
    {
      img: 'assets/tshirt-1.jpg',
      cat: 'Apparel & Merch',
      service: 'Apparel & Sticker Graphics',
      title: 'Custom Vector T-Shirt & Hoodie Graphic',
      desc: 'Print-ready apparel graphic engineered with clean vector shapes and bold contrast for crisp DTF and screen-print production.',
      specs: 'Deliverables: Print-Ready Vector + 300 DPI Transparent PNG'
    },
    {
      img: 'assets/tshirt-2.jpg',
      cat: 'Apparel & Merch',
      service: 'Apparel & Sticker Graphics',
      title: 'Bold Streetwear & Print-Ready Merch Art',
      desc: 'Original graphic design built cleanly in vectors so typography and outlines print razor-sharp across hoodies, tees, and tote bags.',
      specs: 'Format: Outlined Fonts · Color-Separated Vector Ready'
    },
    {
      img: 'assets/sticker-checklist.jpg',
      cat: 'Sticker & Print Prepress',
      service: 'Apparel & Sticker Graphics',
      title: '4-Rule Manufacturer Vector Checklist',
      desc: 'Production checklist covering manual Pen Tool paths, CMYK/Pantone spot separation, 0.125" bleed + die-cut contour line, and outlined fonts.',
      specs: 'Built for Print Shops, Sticker Makers & Apparel Founders'
    }
  ];

  // Ultra-Fast Studio Preloader (0% -> 100% in ~0.85s)
  const loader = document.getElementById('studioLoader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderPct = document.getElementById('loaderPct');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (loader) {
    if (prefersReduced) {
      loader.classList.add('is-done');
    } else {
      let pct = 0;
      const start = performance.now();
      const duration = 780;
      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        // Smooth ease-out curve from 0 to 100
        pct = Math.round((1 - Math.pow(1 - progress, 3)) * 100);
        if (loaderBar) loaderBar.style.width = `${pct}%`;
        if (loaderPct) loaderPct.textContent = `${pct}%`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setTimeout(() => loader.classList.add('is-done'), 140);
        }
      }
      requestAnimationFrame(tick);
      setTimeout(() => loader.classList.add('is-done'), 1600);
    }
  }

  // Live Scroll Progress Bar + Active Scroll-Spy Header Nav
  const scrollProg = document.getElementById('scrollProgress');
  const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const spySections = navAnchors
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (scrollProg) {
      scrollProg.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }
    let activeId = '';
    const offset = window.scrollY + 140;
    for (const sec of spySections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    navAnchors.forEach(a => {
      a.classList.toggle('active-link', a.getAttribute('href') === `#${activeId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Dual Studio Theme Toggle (Light / Dark)
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  function syncThemeUI() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (themeLabel) themeLabel.textContent = isDark ? 'Light' : 'Dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to Light studio theme' : 'Switch to Dark studio theme');
    }
  }
  syncThemeUI();
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('aichashiq_theme', next); } catch {}
      syncThemeUI();
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuToggle.setAttribute('aria-expanded', String(!open));
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Portfolio Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.work-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      cards.forEach(c => {
        const show = cat === 'all' || c.dataset.cat === cat;
        c.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Service selection helper (2D Mascot default!)
  let selectedService = '2D Mascot / Character';
  const pills = document.querySelectorAll('#servicePills .pill');
  function setService(val) {
    selectedService = val;
    pills.forEach(p => p.classList.toggle('active', p.dataset.val === val));
  }
  pills.forEach(p => p.addEventListener('click', () => setService(p.dataset.val)));

  document.querySelectorAll('[data-select-service]').forEach(link => {
    link.addEventListener('click', () => {
      setService(link.dataset.selectService);
    });
  });

  // Quick Brief WhatsApp & Email actions
  const briefNotes = document.getElementById('briefNotes');
  const sendWaBrief = document.getElementById('sendWaBrief');
  const sendEmailBrief = document.getElementById('sendEmailBrief');

  function buildMessage() {
    const note = (briefNotes?.value || '').trim();
    return note
      ? `Hi Ashikul, I visited your portfolio (aichashiq.github.io). I'm interested in: ${selectedService}.\n\nProject details: ${note}`
      : `Hi Ashikul, I visited your portfolio (aichashiq.github.io). I'm interested in ${selectedService} — could we discuss a quick project or sample?`;
  }

  // GA4 Conversion Event Helper (tracks WhatsApp, Email, Contra, Upwork, Fiverr & Portfolio clicks)
  function trackEvent(name, params = {}) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params);
    } catch {}
  }

  document.querySelectorAll('a[href*="wa.me/"]').forEach(a => {
    a.addEventListener('click', () => trackEvent('hire_click', { platform: 'whatsapp' }));
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
    a.addEventListener('click', () => trackEvent('hire_click', { platform: 'email' }));
  });
  document.querySelectorAll('a[href*="contra.com"]').forEach(a => {
    a.addEventListener('click', () => trackEvent('hire_click', { platform: 'contra' }));
  });
  document.querySelectorAll('a[href*="upwork.com"]').forEach(a => {
    a.addEventListener('click', () => trackEvent('hire_click', { platform: 'upwork' }));
  });
  document.querySelectorAll('a[href*="fiverr.com"]').forEach(a => {
    a.addEventListener('click', () => trackEvent('hire_click', { platform: 'fiverr' }));
  });
  document.querySelectorAll('a[href*="linkedin.com"]').forEach(a => {
    a.addEventListener('click', () => trackEvent('social_click', { platform: 'linkedin' }));
  });

  if (sendWaBrief) {
    sendWaBrief.addEventListener('click', () => {
      trackEvent('brief_submit', { channel: 'whatsapp', service: selectedService });
      const url = `https://wa.me/8801615421013?text=${encodeURIComponent(buildMessage())}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  if (sendEmailBrief) {
    sendEmailBrief.addEventListener('click', () => {
      trackEvent('brief_submit', { channel: 'email', service: selectedService });
      const subj = `Project Inquiry: ${selectedService}`;
      window.location.href = `mailto:aichashiq@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(buildMessage())}`;
    });
  }

  // Copy Email button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'aichashiq@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied ✓';
        setTimeout(() => (copyBtn.textContent = 'Copy Email'), 2000);
      } catch {
        window.prompt('Copy email address:', email);
      }
    });
  }

  // Smooth Scroll-Reveal Animations (Studio Grade, Respects Reduced Motion)
  const revealTargets = document.querySelectorAll('.work-card, .service-card, .about-portrait-card, .timeline-item, .cred-card, .hire-panel, .neon-callout');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 3) * 55}ms`;
    });
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealTargets.forEach(el => io.observe(el));
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbSpecs = document.getElementById('lbSpecs');
  const lbHireBtn = document.getElementById('lbHireBtn');
  const lbNextBtn = document.getElementById('lbNextBtn');
  const lbClose = document.getElementById('lbClose');
  const lbBackdrop = document.getElementById('lbBackdrop');
  let activeIdx = 0;

  function openLightbox(idx) {
    activeIdx = ((idx % WORKS.length) + WORKS.length) % WORKS.length;
    const w = WORKS[activeIdx];
    lbImg.src = w.img;
    lbImg.alt = w.title;
    lbCat.textContent = w.cat;
    lbTitle.textContent = w.title;
    lbDesc.textContent = w.desc;
    lbSpecs.textContent = w.specs;
    lbHireBtn.onclick = () => {
      setService(w.service);
      closeLightbox();
    };
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => openLightbox(Number(el.dataset.lightbox)));
  });

  if (lbNextBtn) lbNextBtn.addEventListener('click', () => openLightbox(activeIdx + 1));
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') openLightbox(activeIdx + 1);
    if (e.key === 'ArrowLeft') openLightbox(activeIdx - 1);
  });
})();
