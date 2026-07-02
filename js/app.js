document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  // Back to top
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Pricing toggle with counter animation
  const pricingToggle = document.getElementById('pricingToggle');
  const prices = document.querySelectorAll('.price');
  const toggleLabels = document.querySelectorAll('.toggle-label');

  function animatePrice(el, targetStr) {
    const target = parseInt(targetStr.replace(/,/g, ''), 10);
    const current = parseInt(el.textContent.replace(/[$,]/g, ''), 10) || 0;
    const diff = target - current;
    const steps = 20;
    const stepVal = Math.round(diff / steps);
    let count = current;
    let i = 0;
    el.classList.add('price-flip');
    const interval = setInterval(() => {
      if (i >= steps) {
        el.textContent = '$' + targetStr;
        clearInterval(interval);
        setTimeout(() => el.classList.remove('price-flip'), 300);
        return;
      }
      count += stepVal;
      el.textContent = '$' + count.toLocaleString();
      i++;
    }, 25);
  }

  if (pricingToggle) {
    pricingToggle.addEventListener('change', () => {
      const isAnnual = pricingToggle.checked;
      prices.forEach(price => {
        const val = isAnnual ? price.dataset.annual : price.dataset.monthly;
        animatePrice(price, val);
      });
      toggleLabels.forEach(label => {
        const period = label.dataset.period;
        if ((period === 'annual' && isAnnual) || (period === 'monthly' && !isAnnual)) {
          label.classList.add('active');
        } else {
          label.classList.remove('active');
        }
      });
    });

    // Toggle label clicks
    toggleLabels.forEach(label => {
      label.addEventListener('click', () => {
        const period = label.dataset.period;
        if (period === 'annual' && !pricingToggle.checked) {
          pricingToggle.checked = true;
        } else if (period === 'monthly' && pricingToggle.checked) {
          pricingToggle.checked = false;
        } else return;
        pricingToggle.dispatchEvent(new Event('change'));
      });
    });
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  // Sidebar newsletter form
  const sidebarNewsletter = document.getElementById('sidebarNewsletterForm');
  if (sidebarNewsletter) {
    sidebarNewsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  // Comment form
  const commentForm = document.getElementById('commentForm');
  if (commentForm) {
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.location.href = '404.html';
    });
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all
        faqItems.forEach(other => {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        // Toggle clicked
        if (!isActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // Nav active state on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // ===== CURSOR EFFECTS =====
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRipple = document.getElementById('cursorRipple');

  if (cursorGlow && cursorDot && cursorRipple) {
    let cursorX = -200, cursorY = -200;
    let glowX = -200, glowY = -200;

    const updateCursor = (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      cursorDot.style.left = cursorX + 'px';
      cursorDot.style.top = cursorY + 'px';
    };

    const updateGlow = () => {
      glowX += (cursorX - glowX) * 0.12;
      glowY += (cursorY - glowY) * 0.12;
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      requestAnimationFrame(updateGlow);
    };

    document.addEventListener('mousemove', updateCursor);
    requestAnimationFrame(updateGlow);

    // Hover effect on interactive elements
    document.querySelectorAll(  'a, button, input, textarea, .card-3d, .feature-card, .blog-card, .pricing-card, .stat-card, .sync-feature, .parking-info-card, .camera-feed, .team-card, .achievement-card, .partner-card, .mv-card, .scf-item, .tl-content, .svc-hnav-item, .svc-detail-wrapper, .svc-signal-visual, .svc-monitor-visual, .svc-safety-visual, .svc-parking-visual, .svc-detection-visual, .svc-routing-visual, .svc-camera-visual, .svc-prediction-visual, .svc-cloud-visual, .svc-maint-visual, .blog-article, .sidebar-widget, .sidebar-popular-item, .blog-comment, .blog-comment-form, .comment-submit-btn, .blog-share-btn, .blog-cat-filter, .blog-page-btn, .blog-search-btn, .sidebar-search button, .sidebar-newsletter-form button').forEach(el => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('hovering'));
    });

    // Ripple click effect
    document.addEventListener('click', (e) => {
      cursorRipple.style.left = e.clientX + 'px';
      cursorRipple.style.top = e.clientY + 'px';
      cursorRipple.classList.remove('animate');
      void cursorRipple.offsetWidth;
      cursorRipple.classList.add('animate');
    });

    // Hide cursor on touch devices
    if ('ontouchstart' in window) {
      cursorGlow.style.display = 'none';
      cursorDot.style.display = 'none';
      cursorRipple.style.display = 'none';
    }
  }

  // ===== MOUSE PARALLAX ON HERO =====
  const hero = document.getElementById('hero');
  const heroBg = hero?.querySelector('.hero-bg');
  const heroContent = hero?.querySelector('.hero-content');

  document.addEventListener('mousemove', (e) => {
    if (!heroBg || !heroContent) return;
    const rect = hero.getBoundingClientRect();
    if (e.clientY < rect.top || e.clientY > rect.bottom) return;

    const xFactor = (e.clientX / window.innerWidth - 0.5) * 2;
    const yFactor = (e.clientY / window.innerHeight - 0.5) * 2;

    // Background layers move slightly
    const circles = heroBg.querySelectorAll('.hero-gradient-circle');
    circles.forEach((c, i) => {
      const speed = 8 + i * 4;
      c.style.transform = `translate(${xFactor * speed}px, ${yFactor * speed * 0.5}px)`;
    });

    // City buildings subtle parallax
    const buildings = heroBg.querySelectorAll('.city-building');
    buildings.forEach((b) => {
      const speed = parseFloat(b.style.left) / 10;
      b.style.transform = `translateY(${yFactor * speed * 0.5}px)`;
    });

    // Hero content gentle rotation
    if (heroContent) {
      const rotX = -yFactor * 1.5;
      const rotY = xFactor * 1.5;
      heroContent.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }
  });

  hero?.addEventListener('mouseleave', () => {
    if (!heroContent) return;
    heroContent.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  });

  // ===== MAGNETIC 3D HOVER =====
  const magneticCards = document.querySelectorAll(
    '.card-3d, .feature-card, .blog-card, .pricing-card, .stat-card, ' +
    '.sync-feature, .parking-info-card, .camera-feed, .dash-card, ' +
    '.team-card, .achievement-card, .partner-card, .mv-card, ' +
    '.svc-signal-visual, .svc-monitor-visual, .svc-safety-visual, ' +
    '.svc-parking-visual, .svc-detection-visual, .svc-routing-visual, ' +
    '.svc-camera-visual, .svc-prediction-visual, .svc-cloud-visual, .svc-maint-visual, ' +
    '.blog-article, .sidebar-widget, .blog-cat-filter, .blog-page-btn'
  );

  magneticCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Magnetic pull - card moves toward cursor
      const magX = (x - centerX) * 0.08;
      const magY = (y - centerY) * 0.08;

      // 3D tilt
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      // Dynamic shadow offset
      const shadowX = (x - centerX) * 0.5;
      const shadowY = (y - centerY) * 0.5;

      card.style.transform = `
        perspective(1200px)
        translateX(${magX}px)
        translateY(${magY}px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.03, 1.03, 1.03)
      `;
      card.style.boxShadow = `
        ${shadowX}px ${shadowY}px 40px rgba(67,97,238,0.12),
        0 8px 20px rgba(0,0,0,0.2)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `
        perspective(1200px)
        translateX(0)
        translateY(0)
        rotateX(0deg)
        rotateY(0deg)
        scale3d(1, 1, 1)
      `;
      card.style.boxShadow = '';
    });
  });

  // ===== SIGNAL ANIMATION =====
  const signalSets = document.querySelectorAll('.signal-animated');
  const signalStates = ['red', 'green', 'yellow'];

  const cycleSignals = () => {
    signalSets.forEach((set, idx) => {
      const lights = set.querySelectorAll('.sig-light');
      const activeState = signalStates[(Math.floor(Date.now() / 3000) + idx) % 3];
      lights.forEach(light => {
        light.classList.remove('red-anim', 'yellow-anim', 'green-anim');
        if (light.classList.contains(activeState)) {
          light.classList.add(activeState + '-anim');
        }
      });
    });
    requestAnimationFrame(() => setTimeout(cycleSignals, 500));
  };
  cycleSignals();

  // ===== DASHBOARD COUNTER =====
  const dashCounters = document.querySelectorAll('.counter-value');
  const dashCounterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        if (isNaN(target) || el.dataset.counted) return;
        el.dataset.counted = 'true';
        let current = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(interval);
          }
          el.textContent = current.toLocaleString();
        }, 50);
        dashCounterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  dashCounters.forEach(el => dashCounterObserver.observe(el));

  // ===== ABOUT PAGE COUNTER =====
  const aboutCounters = document.querySelectorAll('[data-target]');
  const aboutCounterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        if (isNaN(target) || el.dataset.counted) return;
        el.dataset.counted = 'true';
        const isFloat = target % 1 !== 0;
        const duration = 2000;
        const start = performance.now();
        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * target;
          el.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        aboutCounterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  aboutCounters.forEach(el => aboutCounterObserver.observe(el));

  // ===== ENHANCED 3D CARDS — Glow Border · Animated Icon · Hover Video =====
  const cards3d = document.querySelectorAll('.card-3d');

  cards3d.forEach(card => {
    const video = card.querySelector('.card-3d-video');
    const shine = card.querySelector('.card-3d-shine');

    // Hover video playback
    if (video) {
      card.addEventListener('mouseenter', () => {
        video.currentTime = 0;
        video.play().catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
      });
    }

    // 3D magnetic tilt + shine follow
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      const magX = (x - centerX) * 0.06;
      const magY = (y - centerY) * 0.06;

      card.style.transform = `
        perspective(1200px)
        translateX(${magX}px)
        translateY(${magY}px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.03, 1.03, 1.03)
      `;

      // Shine follows cursor
      if (shine) {
        const pctX = (x / rect.width) * 100;
        const pctY = (y / rect.height) * 100;
        shine.style.setProperty('--mouse-x', pctX + '%');
        shine.style.setProperty('--mouse-y', pctY + '%');
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `
        perspective(1200px)
        translateX(0) translateY(0)
        rotateX(0deg) rotateY(0deg)
        scale3d(1, 1, 1)
      `;
    });

    // Glow border follows cursor
    const glow = card.querySelector('.card-3d-glow');
    if (glow) {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glow.style.setProperty('--glow-x', x + 'px');
        glow.style.setProperty('--glow-y', y + 'px');
      });
    }
  });

  // ===== STRONGER MAGNETIC FOR LARGE CARDS =====
  const strongMagnetic = document.querySelectorAll('.dash-card-large, .pricing-card.featured');
  strongMagnetic.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      card.style.transform = `
        perspective(1200px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.01, 1.01, 1.01)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== 3D MAGNETIC TILT FOR PRICING CARDS =====
  const pricing3d = document.querySelectorAll('.pricing-card-3d:not(.featured)');
  pricing3d.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      const magX = (x - centerX) * 0.04;
      const magY = (y - centerY) * 0.04;
      card.style.transform = `
        perspective(1200px)
        translateX(${magX}px)
        translateY(${magY}px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.02, 1.02, 1.02)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== ANIMATED MAP =====
  const mapContainer = document.getElementById('contactMap');
  if (mapContainer && typeof L !== 'undefined') {
    const map = L.map('contactMap', {
      center: [37.7749, -122.4194],
      zoom: 13,
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    const hqIcon = L.divIcon({
      className: 'map-hq-marker',
      html: '<div class="map-marker-pulse"></div><div class="map-marker-icon"><i class="fas fa-building"></i></div>',
      iconSize: [40, 40],
      iconAnchor: [20, 40]
    });

    L.marker([37.7749, -122.4194], { icon: hqIcon }).addTo(map);

    // Traffic hotspots
    const hotspots = [
      { lat: 37.7849, lng: -122.4094, intensity: 0.8 },
      { lat: 37.7649, lng: -122.4294, intensity: 0.6 },
      { lat: 37.7749, lng: -122.4394, intensity: 0.4 },
      { lat: 37.7549, lng: -122.4094, intensity: 0.7 }
    ];

    hotspots.forEach(h => {
      L.circle([h.lat, h.lng], {
        radius: 200,
        color: '#4361ee',
        fillColor: '#4361ee',
        fillOpacity: h.intensity * 0.15,
        weight: 1,
        opacity: h.intensity * 0.3
      }).addTo(map);
    });

    // Moving car markers
    const carPath = [
      [37.7749, -122.4194],
      [37.7800, -122.4150],
      [37.7850, -122.4100],
      [37.7900, -122.4150],
      [37.7850, -122.4200]
    ];

    const carIcon = L.divIcon({
      className: 'map-car-marker',
      html: '<i class="fas fa-car-side"></i>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    let carIndex = 0;
    const carMarker = L.marker(carPath[0], { icon: carIcon }).addTo(map);

    function animateCar() {
      carIndex = (carIndex + 1) % carPath.length;
      const next = carPath[carIndex];
      const prev = carMarker.getLatLng();
      const steps = 30;
      let step = 0;
      const interval = setInterval(() => {
        step++;
        const t = step / steps;
        const lat = prev.lat + (next[0] - prev.lat) * t;
        const lng = prev.lng + (next[1] - prev.lng) * t;
        carMarker.setLatLng([lat, lng]);
        if (step >= steps) {
          clearInterval(interval);
          setTimeout(animateCar, 1500);
        }
      }, 50);
    }
    setTimeout(animateCar, 1000);

    // Traffic data lines
    const roadLines = [
      [[37.7749, -122.4194], [37.7849, -122.4094]],
      [[37.7749, -122.4194], [37.7649, -122.4294]],
      [[37.7749, -122.4194], [37.7849, -122.4294]],
      [[37.7649, -122.4094], [37.7749, -122.4394]]
    ];

    roadLines.forEach(line => {
      L.polyline(line, {
        color: '#4361ee',
        weight: 2,
        opacity: 0.15,
        dashArray: '8, 12'
      }).addTo(map);
    });
  }

  // ===== LOGIN PAGE =====
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const emailInput = document.getElementById('loginEmail');
    const pwInput = document.getElementById('loginPassword');
    const pwToggle = document.getElementById('pwToggle');
    const submitBtn = document.getElementById('loginSubmit');
    const emailError = document.getElementById('emailError');
    const pwError = document.getElementById('passwordError');
    const loginTabs = document.querySelectorAll('.login-tab');
    const roleInput = document.getElementById('loginRoleInput');

    // Tab switching
    loginTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        loginTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        if (roleInput) roleInput.value = tab.dataset.role;
      });
    });

    // Password visibility toggle
    if (pwToggle) {
      pwToggle.addEventListener('click', () => {
        const isPw = pwInput.type === 'password';
        pwInput.type = isPw ? 'text' : 'password';
        pwToggle.querySelector('i').className = isPw ? 'fas fa-eye' : 'fas fa-eye-slash';
      });
    }

    // Validation helpers
    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validatePassword(pw) {
      return pw.length >= 8;
    }

    function showError(el, msg) {
      el.textContent = msg;
      el.classList.add('visible');
    }

    function hideError(el) {
      el.classList.remove('visible');
    }

    // Live validation on blur
    if (emailInput) {
      emailInput.addEventListener('blur', () => {
        if (emailInput.value && !validateEmail(emailInput.value)) {
          showError(emailError, 'Please enter a valid email address');
          emailInput.classList.add('input-error');
        } else if (emailInput.value) {
          hideError(emailError);
          emailInput.classList.remove('input-error');
        }
      });
      emailInput.addEventListener('input', () => {
        if (emailInput.classList.contains('input-error')) {
          hideError(emailError);
          emailInput.classList.remove('input-error');
        }
      });
    }

    if (pwInput) {
      pwInput.addEventListener('blur', () => {
        if (pwInput.value && !validatePassword(pwInput.value)) {
          showError(pwError, 'Password must be at least 8 characters');
          pwInput.classList.add('input-error');
        } else if (pwInput.value) {
          hideError(pwError);
          pwInput.classList.remove('input-error');
        }
      });
      pwInput.addEventListener('input', () => {
        if (pwInput.classList.contains('input-error')) {
          hideError(pwError);
          pwInput.classList.remove('input-error');
        }
      });
    }

    // Submit
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!emailInput || !validateEmail(emailInput.value)) {
        if (emailError) {
          showError(emailError, 'Please enter a valid email address');
        }
        if (emailInput) {
          emailInput.classList.add('input-error');
          emailInput.classList.add('shake');
          setTimeout(() => emailInput.classList.remove('shake'), 400);
        }
        valid = false;
      } else {
        hideError(emailError);
        emailInput.classList.remove('input-error');
      }

      if (!pwInput || !validatePassword(pwInput.value)) {
        if (pwError) {
          showError(pwError, 'Password must be at least 8 characters');
        }
        if (pwInput) {
          pwInput.classList.add('input-error');
          pwInput.classList.add('shake');
          setTimeout(() => pwInput.classList.remove('shake'), 400);
        }
        valid = false;
      } else {
        hideError(pwError);
        pwInput.classList.remove('input-error');
      }

      if (valid) {
        const role = roleInput ? roleInput.value : 'user';
        if (role === 'admin') {
          window.location.href = 'admin-dashboard.html';
        } else {
          window.location.href = 'user-dashboard.html';
        }
      }
    });

    // Social buttons
    document.querySelectorAll('.login-social-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.location.href = '404.html';
      });
    });

    // Login particles
    const particleContainer = document.getElementById('loginParticles');
    if (particleContainer) {
      const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)', '#22c55e', '#eab308'];
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'login-particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = (60 + Math.random() * 40) + '%';
        p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
        p.style.background = colors[i % colors.length];
        p.style.animationDuration = (6 + Math.random() * 8) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        particleContainer.appendChild(p);
      }
    }

    // Stats counter
    const statNums = document.querySelectorAll('.login-stat-num');
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.target);
          if (isNaN(target) || el.dataset.counted) return;
          el.dataset.counted = 'true';
          const isFloat = target % 1 !== 0;
          const duration = 2000;
          const start = performance.now();
          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;
            el.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          statObserver.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    statNums.forEach(el => statObserver.observe(el));
  }

  // ===== SIGNUP PAGE =====
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    const nameInput = document.getElementById('signupName');
    const emailInput = document.getElementById('signupEmail');
    const phoneInput = document.getElementById('signupPhone');
    const pwInput = document.getElementById('signupPassword');
    const confirmInput = document.getElementById('signupConfirm');
    const termsCheck = document.getElementById('signupTerms');
    const submitBtn = document.getElementById('signupSubmit');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('signupEmailError');
    const phoneError = document.getElementById('phoneError');
    const pwError = document.getElementById('signupPwError');
    const confirmError = document.getElementById('confirmError');
    const termsError = document.getElementById('termsError');

    // Password toggles
    document.querySelectorAll('.signup-pw-toggle, .signup-confirm-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = btn.closest('.login-input-wrap').querySelector('.login-input');
        const isPw = input.type === 'password';
        input.type = isPw ? 'text' : 'password';
        btn.querySelector('i').className = isPw ? 'fas fa-eye' : 'fas fa-eye-slash';
      });
    });

    function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    function validatePhone(v) { return !v || /^[\+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/.test(v); }

    function showErr(el, msg) { el.textContent = msg; el.classList.add('visible'); }
    function hideErr(el) { el.classList.remove('visible'); }

    function setValid(el) { el.classList.remove('input-error'); el.classList.add('input-valid'); }
    function setInvalid(el) { el.classList.remove('input-valid'); el.classList.add('input-error'); }

    // Blur validation
    nameInput.addEventListener('blur', () => {
      if (nameInput.value && nameInput.value.trim().length < 2) {
        showErr(nameError, 'Name must be at least 2 characters');
        setInvalid(nameInput);
      } else if (nameInput.value) {
        hideErr(nameError);
        setValid(nameInput);
      }
    });

    emailInput.addEventListener('blur', () => {
      if (emailInput.value && !validateEmail(emailInput.value)) {
        showErr(emailError, 'Please enter a valid email address');
        setInvalid(emailInput);
      } else if (emailInput.value) {
        hideErr(emailError);
        setValid(emailInput);
      }
    });

    phoneInput.addEventListener('blur', () => {
      if (phoneInput.value && !validatePhone(phoneInput.value)) {
        showErr(phoneError, 'Please enter a valid phone number');
        setInvalid(phoneInput);
      } else if (phoneInput.value) {
        hideErr(phoneError);
        setValid(phoneInput);
      }
    });

    pwInput.addEventListener('blur', () => {
      if (pwInput.value && pwInput.value.length < 8) {
        showErr(pwError, 'Password must be at least 8 characters');
        setInvalid(pwInput);
      } else if (pwInput.value) {
        hideErr(pwError);
        setValid(pwInput);
      }
    });

    confirmInput.addEventListener('blur', () => {
      if (confirmInput.value && confirmInput.value !== pwInput.value) {
        showErr(confirmError, 'Passwords do not match');
        setInvalid(confirmInput);
      } else if (confirmInput.value) {
        hideErr(confirmError);
        setValid(confirmInput);
      }
    });

    // Clear errors on input
    [nameInput, emailInput, phoneInput, pwInput, confirmInput].forEach(inp => {
      inp.addEventListener('input', () => {
        if (inp.classList.contains('input-error')) {
          inp.classList.remove('input-error');
        }
      });
    });

    // Clear errors
    [nameError, emailError, phoneError, pwError, confirmError, termsError].forEach(el => hideErr(el));

    // Submit
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      // Name
      if (!nameInput.value || nameInput.value.trim().length < 2) {
        showErr(nameError, 'Please enter your full name');
        setInvalid(nameInput);
        nameInput.classList.add('shake');
        setTimeout(() => nameInput.classList.remove('shake'), 400);
        valid = false;
      } else { hideErr(nameError); setValid(nameInput); }

      // Email
      if (!validateEmail(emailInput.value)) {
        showErr(emailError, 'Please enter a valid email address');
        setInvalid(emailInput);
        emailInput.classList.add('shake');
        setTimeout(() => emailInput.classList.remove('shake'), 400);
        valid = false;
      } else { hideErr(emailError); setValid(emailInput); }

      // Phone (optional)
      if (phoneInput.value && !validatePhone(phoneInput.value)) {
        showErr(phoneError, 'Please enter a valid phone number');
        setInvalid(phoneInput);
        valid = false;
      } else { hideErr(phoneError); if (phoneInput.value) setValid(phoneInput); }

      // Password
      if (!pwInput.value || pwInput.value.length < 8) {
        showErr(pwError, 'Password must be at least 8 characters');
        setInvalid(pwInput);
        pwInput.classList.add('shake');
        setTimeout(() => pwInput.classList.remove('shake'), 400);
        valid = false;
      } else { hideErr(pwError); setValid(pwInput); }

      // Confirm
      if (confirmInput.value !== pwInput.value) {
        showErr(confirmError, 'Passwords do not match');
        setInvalid(confirmInput);
        confirmInput.classList.add('shake');
        setTimeout(() => confirmInput.classList.remove('shake'), 400);
        valid = false;
      } else if (confirmInput.value) { hideErr(confirmError); setValid(confirmInput); }

      // Terms
      if (!termsCheck.checked) {
        showErr(termsError, 'You must agree to the terms');
        valid = false;
      } else { hideErr(termsError); }

      if (valid) {
        submitBtn.classList.add('loading');
        setTimeout(() => {
          submitBtn.classList.remove('loading');
          submitBtn.classList.add('success');
          submitBtn.querySelector('.login-submit-text').textContent = 'Account Created!';
          submitBtn.querySelector('i.fa-arrow-right').className = 'fas fa-check';
        }, 2000);
      }
    });

    // Social buttons
    document.querySelectorAll('.signup-social').forEach(btn => {
      btn.addEventListener('click', () => {
        window.location.href = '404.html';
      });
    });
  }

  // ===== FORGOT PASSWORD PAGE =====
  const forgotForm = document.getElementById('forgotForm');
  if (forgotForm) {
    const stepDesc = document.getElementById('forgotStepDesc');
    const stepDots = document.querySelectorAll('.forgot-step-dot');
    const stepLines = document.querySelectorAll('.forgot-step-line');
    const steps = document.querySelectorAll('.forgot-step');
    const emailInput = document.getElementById('forgotEmail');
    const emailError = document.getElementById('forgotEmailError');
    const sendBtn = document.getElementById('forgotSendBtn');
    const otpInputs = document.querySelectorAll('.otp-input');
    const otpError = document.getElementById('otpError');
    const verifyBtn = document.getElementById('forgotVerifyBtn');
    const resendBtn = document.getElementById('resendOtpBtn');
    const resendTimer = document.getElementById('resendTimer');
    const backBtn = document.getElementById('forgotBackToEmail');
    const newPwInput = document.getElementById('forgotNewPw');
    const confirmPwInput = document.getElementById('forgotConfirmPw');
    const newPwError = document.getElementById('forgotNewPwError');
    const confirmPwError = document.getElementById('forgotConfirmPwError');
    const resetBtn = document.getElementById('forgotResetBtn');
    const otpEmail = document.getElementById('forgotOtpEmail');

    let currentStep = 1;
    let resendCountdown = null;

    const stepTitles = ['Enter your email to receive a verification code', 'Enter the 6-digit code sent to your email', 'Choose a new password for your account'];

    function goToStep(step) {
      currentStep = step;
      steps.forEach(s => s.classList.remove('active'));
      document.querySelector(`.forgot-step[data-step="${step}"]`).classList.add('active');
      stepDots.forEach(d => {
        const ds = parseInt(d.dataset.step);
        d.classList.remove('active', 'done');
        if (ds === step) d.classList.add('active');
        else if (ds < step) d.classList.add('done');
      });
      stepLines.forEach((l, i) => {
        l.classList.toggle('done', i + 1 < step);
      });
      stepDesc.textContent = stepTitles[step - 1];
      if (step === 2) otpInputs[0].focus();
    }

    // Step 1: Send OTP
    function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

    function showError(el, msg) { el.textContent = msg; el.classList.add('visible'); }
    function hideError(el) { el.classList.remove('visible'); }

    sendBtn.addEventListener('click', () => {
      if (!validateEmail(emailInput.value)) {
        showError(emailError, 'Please enter a valid email address');
        emailInput.classList.add('input-error');
        emailInput.classList.add('shake');
        setTimeout(() => emailInput.classList.remove('shake'), 400);
        return;
      }
      hideError(emailError);
      emailInput.classList.remove('input-error');

      sendBtn.classList.add('loading');
      setTimeout(() => {
        sendBtn.classList.remove('loading');
        otpEmail.textContent = emailInput.value;
        goToStep(2);
        startResendTimer();
      }, 1500);
    });

    emailInput.addEventListener('blur', () => {
      if (emailInput.value && !validateEmail(emailInput.value)) {
        showError(emailError, 'Please enter a valid email address');
        emailInput.classList.add('input-error');
      } else if (emailInput.value) {
        hideError(emailError);
        emailInput.classList.remove('input-error');
      }
    });

    emailInput.addEventListener('input', () => {
      if (emailInput.classList.contains('input-error')) {
        hideError(emailError);
        emailInput.classList.remove('input-error');
      }
    });

    // Step 2: OTP
    otpInputs.forEach((input, idx) => {
      input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '').slice(0, 1);
        if (input.value) {
          input.classList.add('filled');
          input.classList.remove('error');
          if (idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
        } else {
          input.classList.remove('filled');
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && idx > 0) {
          otpInputs[idx - 1].focus();
          otpInputs[idx - 1].value = '';
          otpInputs[idx - 1].classList.remove('filled');
        }
        if (e.key === 'ArrowLeft' && idx > 0) otpInputs[idx - 1].focus();
        if (e.key === 'ArrowRight' && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
      });

      input.addEventListener('focus', () => input.select());
    });

    // Paste support
    document.getElementById('otpContainer').addEventListener('paste', (e) => {
      e.preventDefault();
      const data = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '').slice(0, 6);
      if (!data) return;
      otpInputs.forEach((inp, i) => {
        inp.value = data[i] || '';
        inp.classList.toggle('filled', !!data[i]);
        inp.classList.remove('error');
      });
      const nextEmpty = [...otpInputs].findIndex(inp => !inp.value);
      if (nextEmpty >= 0) otpInputs[nextEmpty].focus();
      else otpInputs[5].focus();
    });

    verifyBtn.addEventListener('click', () => {
      const code = [...otpInputs].map(inp => inp.value).join('');
      if (code.length !== 6) {
        otpError.textContent = 'Please enter all 6 digits';
        otpError.classList.add('visible');
        otpInputs.forEach(inp => { if (!inp.value) inp.classList.add('error'); });
        return;
      }
      hideError(otpError);
      otpInputs.forEach(inp => inp.classList.remove('error'));

      verifyBtn.classList.add('loading');
      setTimeout(() => {
        verifyBtn.classList.remove('loading');
        goToStep(3);
        newPwInput.focus();
      }, 1500);
    });

    otpInputs.forEach(inp => {
      inp.addEventListener('input', () => {
        hideError(otpError);
        otpInputs.forEach(i => i.classList.remove('error'));
      });
    });

    // Resend timer
    function startResendTimer() {
      let seconds = 30;
      resendBtn.disabled = true;
      resendTimer.textContent = seconds;
      clearInterval(resendCountdown);
      resendCountdown = setInterval(() => {
        seconds--;
        resendTimer.textContent = seconds;
        if (seconds <= 0) {
          clearInterval(resendCountdown);
          resendBtn.disabled = false;
          resendBtn.innerHTML = 'Resend code';
        }
      }, 1000);
    }

    resendBtn.addEventListener('click', () => {
      otpInputs.forEach(inp => { inp.value = ''; inp.classList.remove('filled', 'error'); });
      hideError(otpError);
      startResendTimer();
      resendBtn.innerHTML = 'Resending...';
      setTimeout(() => {
        resendBtn.innerHTML = 'Resend in <span id="resendTimer">30</span>s';
        startResendTimer();
      }, 1000);
    });

    // Back to email
    backBtn.addEventListener('click', () => {
      goToStep(1);
      emailInput.focus();
    });

    // Step 3: Reset password
    function validatePassword(pw) { return pw.length >= 8; }

    newPwInput.addEventListener('blur', () => {
      if (newPwInput.value && !validatePassword(newPwInput.value)) {
        showError(newPwError, 'Password must be at least 8 characters');
        newPwInput.classList.add('input-error');
      } else if (newPwInput.value) {
        hideError(newPwError);
        newPwInput.classList.remove('input-error');
      }
    });

    confirmPwInput.addEventListener('blur', () => {
      if (confirmPwInput.value && confirmPwInput.value !== newPwInput.value) {
        showError(confirmPwError, 'Passwords do not match');
        confirmPwInput.classList.add('input-error');
      } else if (confirmPwInput.value) {
        hideError(confirmPwError);
        confirmPwInput.classList.remove('input-error');
      }
    });

    [newPwInput, confirmPwInput].forEach(inp => {
      inp.addEventListener('input', () => {
        if (inp.classList.contains('input-error')) {
          inp.classList.remove('input-error');
        }
      });
    });

    // Password toggles
    document.querySelectorAll('.forgot-pw-toggle, .forgot-confirm-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = btn.closest('.login-input-wrap').querySelector('.login-input');
        const isPw = input.type === 'password';
        input.type = isPw ? 'text' : 'password';
        btn.querySelector('i').className = isPw ? 'fas fa-eye' : 'fas fa-eye-slash';
      });
    });

    // Submit reset
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!validatePassword(newPwInput.value)) {
        showError(newPwError, 'Password must be at least 8 characters');
        newPwInput.classList.add('input-error');
        newPwInput.classList.add('shake');
        setTimeout(() => newPwInput.classList.remove('shake'), 400);
        valid = false;
      } else { hideError(newPwError); newPwInput.classList.remove('input-error'); }

      if (confirmPwInput.value !== newPwInput.value) {
        showError(confirmPwError, 'Passwords do not match');
        confirmPwInput.classList.add('input-error');
        confirmPwInput.classList.add('shake');
        setTimeout(() => confirmPwInput.classList.remove('shake'), 400);
        valid = false;
      } else if (confirmPwInput.value) { hideError(confirmPwError); confirmPwInput.classList.remove('input-error'); }

      if (valid) {
        resetBtn.classList.add('loading');
        setTimeout(() => {
          resetBtn.classList.remove('loading');
          resetBtn.classList.add('success');
          resetBtn.querySelector('.login-submit-text').textContent = 'Password Reset!';
          resetBtn.querySelector('i.fa-key').className = 'fas fa-check';
          stepDesc.textContent = 'Your password has been successfully reset';
          document.querySelector('.forgot-step[data-step="3"] .login-field').style.display = 'none';
          document.querySelector('.login-signup').style.display = 'none';
          setTimeout(() => {
            window.location.href = 'login.html';
          }, 2500);
        }, 2000);
      }
    });

    // Particles
    const particleContainer = document.getElementById('forgotParticles');
    if (particleContainer) {
      const colors = ['var(--primary)', 'var(--secondary)', 'var(--accent)', '#22c55e', '#eab308'];
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'login-particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = (60 + Math.random() * 40) + '%';
        p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
        p.style.background = colors[i % colors.length];
        p.style.animationDuration = (6 + Math.random() * 8) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        particleContainer.appendChild(p);
      }
    }

    // Stats counter
    const forgotStatNums = document.querySelectorAll('.login-stat-num');
    if (forgotStatNums.length) {
      const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.target);
            if (isNaN(target) || el.dataset.counted) return;
            el.dataset.counted = 'true';
            const isFloat = target % 1 !== 0;
            const duration = 2000;
            const start = performance.now();
            const animate = (now) => {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = eased * target;
              el.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();
              if (progress < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
            statObserver.unobserve(el);
          }
        });
      }, { threshold: 0.3 });
      forgotStatNums.forEach(el => statObserver.observe(el));
    }
  }

  // ===== SCROLL REVEAL =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur, .reveal-slide-up, .reveal-zoom, .reveal-rotate');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));
});
