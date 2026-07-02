document.addEventListener('DOMContentLoaded', () => {
  // Animate stats counting
  const animateValue = (element, target, suffix = '', duration = 2000) => {
    const start = 0;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * easeOut;

      if (Number.isInteger(target)) {
        element.textContent = Math.floor(current).toLocaleString();
      } else {
        element.textContent = current.toFixed(1);
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString() + suffix;
        element.classList.add('counted');
      }
    };

    requestAnimationFrame(update);
  };

  // Counter observer
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.classList.contains('counted') || el.classList.contains('counting')) return;
        el.classList.add('counting');

        const target = parseFloat(el.dataset.target);
        if (!isNaN(target)) {
          animateValue(el, target);
        }

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(el => {
    counterObserver.observe(el);
  });

  // Hero mini stats
  document.querySelectorAll('.hero-stat-num').forEach(el => {
    const target = parseInt(el.dataset.count);
    if (!isNaN(target)) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateValue(el, target, '', 1500);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      observer.observe(el);
    }
  });

  // Scroll reveal animations
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-zoom, .reveal-rotate, .reveal-slide-up, .reveal-blur').forEach(el => {
    revealObserver.observe(el);
  });

  // Feature cards staggered reveal
  document.querySelectorAll('.card-3d, .feature-card, .sync-feature, .parking-lot, .parking-info-card, .blog-card, .pricing-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
    revealObserver.observe(el);
  });

  // Dashboard cards stagger
  document.querySelectorAll('.dash-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // Analytics charts stagger
  document.querySelectorAll('.analytics-chart').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // Camera feeds stagger
  document.querySelectorAll('.camera-feed').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // Section headers — blur reveal
  document.querySelectorAll('.section-header').forEach((el, i) => {
    el.classList.add('reveal-blur');
    revealObserver.observe(el);
  });

  // Feature icons — scale
  document.querySelectorAll('.feature-icon, .stat-icon, .sync-feature i').forEach(el => {
    el.classList.add('reveal-scale');
    revealObserver.observe(el);
  });

  // Emergency stats — zoom
  document.querySelectorAll('.em-stat').forEach((el, i) => {
    el.classList.add('reveal-zoom');
    el.style.transitionDelay = `${i * 0.15}s`;
    revealObserver.observe(el);
  });

  // Testimonial cards — rotate
  document.querySelectorAll('.testimonial-card').forEach(el => {
    el.classList.add('reveal-rotate');
    revealObserver.observe(el);
  });

  // Download buttons — slide up
  document.querySelectorAll('.download-btn').forEach((el, i) => {
    el.classList.add('reveal-slide-up');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // Phone mockup — scale
  document.querySelectorAll('.phone-mockup').forEach(el => {
    el.classList.add('reveal-scale');
    revealObserver.observe(el);
  });

  // Contact info — left reveal
  document.querySelectorAll('.contact-info-card').forEach((el, i) => {
    el.classList.add('reveal-left');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // Footer newsletter — blur reveal
  document.querySelectorAll('.footer-newsletter').forEach(el => {
    el.classList.add('reveal-blur');
    revealObserver.observe(el);
  });

  // Footer columns — staggered fade up
  document.querySelectorAll('.footer-col').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
    revealObserver.observe(el);
  });

  // Bar chart animation
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll('.bar-fill');
        bars.forEach((bar, i) => {
          const h = bar.style.height;
          bar.style.height = '0%';
          setTimeout(() => {
            bar.style.height = h;
          }, i * 80);
        });
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.bar-chart').forEach(el => {
    barObserver.observe(el);
  });

  // Stat cards stagger
  document.querySelectorAll('.stat-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
    revealObserver.observe(el);
  });

  // ===== TYPING EFFECT =====
  const typingElements = document.querySelectorAll('.typing-text');
  typingElements.forEach(el => {
    const text = el.textContent;
    el.textContent = '';
    el.style.width = '0';
    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex < text.length) {
        el.textContent += text[charIndex];
        charIndex++;
      } else {
        clearInterval(typeInterval);
        el.classList.add('done');
      }
    }, 80);
  });

  // ===== MAGNETIC HOVER =====
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const strength = parseFloat(el.dataset.strength) || 0.3;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
      el.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
    });
  });

  // ===== MOUSE PARALLAX =====
  document.querySelectorAll('.parallax').forEach(el => {
    const rate = parseFloat(el.dataset.rate) || 0.05;
    document.addEventListener('mousemove', (e) => {
      const x = (window.innerWidth / 2 - e.clientX) * rate;
      const y = (window.innerHeight / 2 - e.clientY) * rate;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
  });

  // ===== SCROLL PROGRESS =====
  const scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + '%';
    });
  }

  // ===== MORPHING BLOB =====
  document.querySelectorAll('.morphing-blob').forEach(el => {
    const colors = [
      'linear-gradient(135deg, var(--primary), var(--secondary))',
      'linear-gradient(135deg, var(--secondary), var(--accent))',
      'linear-gradient(135deg, var(--accent), var(--primary))'
    ];
    let colorIndex = 0;
    setInterval(() => {
      colorIndex = (colorIndex + 1) % colors.length;
      el.style.background = colors[colorIndex];
    }, 4000);
  });

  // Circular progress ring animation
  const ringObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const rings = entry.target.querySelectorAll('.stat-ring-fill');
        rings.forEach(ring => {
          const progress = parseFloat(ring.dataset.progress) || 0;
          const circumference = 326.7;
          const offset = circumference - (circumference * progress) / 100;
          ring.style.strokeDashoffset = offset;
        });
        ringObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.stats-grid').forEach(el => {
    ringObserver.observe(el);
  });
});
