document.addEventListener('DOMContentLoaded', () => {

  // === THEME TOGGLE ===
  const savedTheme = localStorage.getItem('dashboard-theme');
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    const icon = themeBtn.querySelector('i');
    if (document.documentElement.getAttribute('data-theme') === 'light') {
      icon.className = 'fas fa-sun';
    }
    themeBtn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        icon.className = 'far fa-moon';
        localStorage.setItem('dashboard-theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        icon.className = 'fas fa-sun';
        localStorage.setItem('dashboard-theme', 'light');
      }
    });
  }

  // === SIDEBAR TOGGLE ===
  const sidebar = document.getElementById('dashSidebar');
  const hamburger = document.getElementById('dashHamburger');
  const overlay = document.getElementById('dashOverlay');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('open');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  // === PAGE NAVIGATION ===
  const pageTitle = document.getElementById('pageTitle');
  document.querySelectorAll('.dash-nav-item[data-page]').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();

      document.querySelectorAll('.dash-nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      const page = item.dataset.page;
      document.querySelectorAll('.dash-page').forEach(p => p.classList.remove('active'));
      const target = document.querySelector(`.dash-page[data-page="${page}"]`);
      if (target) target.classList.add('active');

      if (pageTitle && item.dataset.title) {
        pageTitle.textContent = item.dataset.title;
      }

      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
    });
  });

  // === DENSITY GRID ===
  const densityGrid = document.getElementById('densityGrid');
  if (densityGrid) {
    const cells = 120;
    const densityData = [];
    for (let i = 0; i < cells; i++) {
      const val = Math.random();
      densityData.push(val);
      const cell = document.createElement('div');
      cell.className = 'density-cell';
      updateDensityCell(cell, val);
      densityGrid.appendChild(cell);
    }

    // Live update density
    setInterval(() => {
      const cells = densityGrid.querySelectorAll('.density-cell');
      let total = 0;
      let peak = 0;
      cells.forEach((cell, i) => {
        const val = Math.random() * 0.7 + 0.1;
        updateDensityCell(cell, val);
        total += val;
        if (val > 0.6) peak++;
      });
      const avg = (total / cells.length * 100).toFixed(1);
      document.getElementById('densityAvg').textContent = avg + '%';
      document.getElementById('densityPeak').textContent = peak;
      document.getElementById('densityUpdated').textContent = '0';
    }, 3000);

    // Count seconds since update
    setInterval(() => {
      const el = document.getElementById('densityUpdated');
      if (el) el.textContent = parseInt(el.textContent) + 3;
    }, 3000);
  }

  function updateDensityCell(cell, val) {
    if (val < 0.25) {
      cell.style.background = `rgba(67,97,238,${0.1 + val * 0.6})`;
    } else if (val < 0.5) {
      cell.style.background = `rgba(67,97,238,${0.25 + val * 0.4})`;
    } else if (val < 0.7) {
      cell.style.background = `rgba(247,37,133,${0.3 + val * 0.3})`;
    } else {
      cell.style.background = `rgba(247,37,133,${0.6 + val * 0.3})`;
    }
  }

  // === CONGESTION GAUGE ===
  const congestionRing = document.getElementById('congestionRing');
  const congestionPct = document.getElementById('congestionPct');
  const congestionStatus = document.getElementById('congestionStatus');
  if (congestionRing) {
    const circumference = 364.4;
    let target = 58;
    let current = 0;

    const animate = () => {
      if (current < target) {
        current += 0.5;
        const offset = circumference - (circumference * current) / 100;
        congestionRing.style.strokeDashoffset = offset;
        congestionPct.textContent = Math.floor(current) + '%';

        if (current < 30) {
          congestionRing.style.stroke = '#22c55e';
          congestionStatus.className = 'congestion-status low';
          congestionStatus.textContent = 'Low';
        } else if (current < 60) {
          congestionRing.style.stroke = '#eab308';
          congestionStatus.className = 'congestion-status moderate';
          congestionStatus.textContent = 'Moderate';
        } else {
          congestionRing.style.stroke = '#ef4444';
          congestionStatus.className = 'congestion-status high';
          congestionStatus.textContent = 'High';
        }
        requestAnimationFrame(animate);
      }
    };
    animate();

    // Simulate fluctuation
    setInterval(() => {
      target = 35 + Math.random() * 40;
    }, 6000);
  }

  // === SPEED GAUGE ===
  const speedGauge = document.getElementById('speedGauge');
  const speedVal = document.getElementById('speedVal');
  const speedCurrent = document.getElementById('speedCurrent');
  const speedMax = document.getElementById('speedMax');
  const speedMin = document.getElementById('speedMin');
  const speedTrend = document.getElementById('speedTrend');
  if (speedGauge) {
    const circumference = 251.2;
    let currentSpeed = 0;
    const targetSpeed = 47;
    const maxSpeed = 72;
    const minSpeed = 18;

    const animateSpeed = () => {
      if (currentSpeed < targetSpeed) {
        currentSpeed += 0.3;
        const pct = currentSpeed / maxSpeed;
        const offset = circumference - circumference * pct;
        speedGauge.style.strokeDashoffset = offset;
        const displayVal = Math.floor(currentSpeed);
        speedVal.textContent = displayVal;
        speedCurrent.textContent = displayVal;
        speedMax.textContent = maxSpeed + ' mph';
        speedMin.textContent = minSpeed + ' mph';

        if (currentSpeed > 55) {
          speedGauge.style.stroke = '#22c55e';
        } else if (currentSpeed > 35) {
          speedGauge.style.stroke = '#eab308';
        } else {
          speedGauge.style.stroke = '#ef4444';
        }
        requestAnimationFrame(animateSpeed);
      }
    };
    animateSpeed();

    // Simulate speed fluctuation
    setInterval(() => {
      const newSpeed = 38 + Math.random() * 20;
      const pct = newSpeed / maxSpeed;
      const offset = circumference - circumference * pct;
      speedGauge.style.strokeDashoffset = offset;
      const dv = Math.floor(newSpeed);
      speedVal.textContent = dv;
      speedCurrent.textContent = dv;
      speedTrend.textContent = newSpeed > 50 ? 'Increasing' : 'Decreasing';
      speedTrend.style.color = newSpeed > 50 ? '#22c55e' : '#ef4444';
    }, 5000);
  }

  // === ROAD STATUS ===
  const roadList = document.querySelector('.road-list');
  if (roadList) {
    const roads = [
      { name: 'I-95 Northbound', status: 'moderate', dot: 'yellow', speed: '42 mph' },
      { name: 'I-95 Southbound', status: 'heavy', dot: 'red', speed: '28 mph' },
      { name: 'Broadway Blvd', status: 'moderate', dot: 'yellow', speed: '38 mph' },
      { name: 'Park Ave', status: 'light', dot: 'green', speed: '55 mph' },
      { name: 'Highway 101', status: 'heavy', dot: 'red', speed: '22 mph' },
      { name: 'Oak Street', status: 'light', dot: 'green', speed: '48 mph' },
      { name: 'Main Street', status: 'moderate', dot: 'yellow', speed: '35 mph' },
      { name: 'Elm Avenue', status: 'closed', dot: 'red', speed: 'Closed' }
    ];

    const statusLabels = {
      light: 'Light',
      moderate: 'Moderate',
      heavy: 'Heavy',
      closed: 'Closed'
    };

    roads.forEach(r => {
      const item = document.createElement('div');
      item.className = 'road-item';
      item.innerHTML = `
        <span class="road-status-dot ${r.dot}"></span>
        <span class="road-name">${r.name}</span>
        <span class="road-status ${r.dot}">${statusLabels[r.status] || r.status}</span>
        <span class="road-speed">${r.speed}</span>
      `;
      roadList.appendChild(item);
    });
  }

  // === VEHICLE COUNT ===
  const animateCounters = () => {
    const targets = [
      { id: 'vcCars', target: 8740 },
      { id: 'vcTrucks', target: 2180 },
      { id: 'vcMoto', target: 890 },
      { id: 'vcBus', target: 660 },
    ];

    const totalEl = document.getElementById('vcTotal');
    if (!totalEl || !targets.every(t => document.getElementById(t.id))) return;
    const totalTarget = targets.reduce((s, t) => s + t.target, 0);

    const duration = 2000;
    const start = performance.now();
    const current = {};

    targets.forEach(t => { current[t.id] = 0; });

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      let runningTotal = 0;

      targets.forEach(t => {
        const val = Math.floor(eased * t.target);
        const el = document.getElementById(t.id);
        if (el) el.textContent = val.toLocaleString();
        runningTotal += val;
      });

      totalEl.textContent = runningTotal.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  };
  animateCounters();

  // === ANIMATED TRAFFIC CHART ===
  const chartLine1 = document.getElementById('chartLine1');
  const chartFill1 = document.getElementById('chartFill1');
  const chartLine2 = document.getElementById('chartLine2');
  if (chartLine1) {
    const points = [
      70, 65, 60, 55, 50, 45, 50, 55, 50, 45, 40, 45, 50, 55, 60, 50, 45, 40, 35, 30, 25, 20, 15, 20
    ];

    const buildPath = (data) => {
      return data.map((v, i) => {
        const x = (i / (data.length - 1)) * 500;
        const y = 180 - (v / 100) * 160;
        return x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
    };

    const buildFillPath = (data) => {
      const linePath = buildPath(data);
      const last = data.length - 1;
      const x1 = 0, x2 = 500;
      return x1.toFixed(1) + ',180 ' + linePath + ' ' + x2.toFixed(1) + ',180';
    };

    const lineData = points.map((p, i) => {
      const base = 30 + Math.sin(i * 0.5) * 20 + Math.random() * 10;
      return Math.min(95, base);
    });

    const line2Data = points.map((p, i) => {
      const base = 25 + Math.sin(i * 0.5 + 0.5) * 15 + Math.random() * 8;
      return Math.min(95, base);
    });

    chartLine1.setAttribute('points', buildPath(lineData));
    if (chartFill1) chartFill1.setAttribute('points', buildFillPath(lineData));

    // Animate line 2 after a delay
    setTimeout(() => {
      if (chartLine2) {
        chartLine2.style.opacity = '1';
        chartLine2.setAttribute('points', buildPath(line2Data));
      }
    }, 500);
  }

  // === BAR CHART ===
  const barChart = document.getElementById('barChart');
  if (barChart) {
    const bars = barChart.querySelectorAll('.bar-fill-dash');
    const heights = [15, 12, 10, 28, 65, 82, 90, 78, 85, 100, 72, 45];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          bars.forEach((bar, i) => {
            setTimeout(() => {
              bar.style.height = heights[i] + '%';
            }, i * 80);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(barChart);
  }

  // === PROGRESS RINGS ===
  const ringObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const rings = entry.target.querySelectorAll('.progress-ring-fill');
        const labels = entry.target.querySelectorAll('.progress-ring-center');
        rings.forEach((ring, i) => {
          const progress = parseFloat(ring.dataset.progress) || 0;
          const circumference = 201;
          const animate = () => {
            let current = 0;
            const step = () => {
              current += 0.5;
              if (current <= progress) {
                const offset = circumference - (circumference * current) / 100;
                ring.style.strokeDashoffset = offset;
                if (labels[i]) labels[i].textContent = Math.floor(current) + '%';
                requestAnimationFrame(step);
              }
            };
            step();
          };
          animate();
        });
        ringObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.progress-ring-container').forEach(el => {
    ringObserver.observe(el);
  });

  // === STAT COUNTER ANIMATION ===
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        if (isNaN(target) || el.dataset.counted) return;
        el.dataset.counted = 'true';
        const duration = 1500;
        const start = performance.now();
        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString();
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.count-up').forEach(el => {
    statObserver.observe(el);
  });

  // === CURSOR (for pages without app.js cursor) ===
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRipple = document.getElementById('cursorRipple');
  if (cursorGlow && !document.querySelector('.dash-admin .cursor-glow')) {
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

    document.querySelectorAll('.dash-widget, .dash-stat-widget, .dash-nav-item, .cam-feed, .ai-rec, .alert-entry').forEach(el => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('hovering'));
    });

    document.addEventListener('click', (e) => {
      cursorRipple.style.left = e.clientX + 'px';
      cursorRipple.style.top = e.clientY + 'px';
      cursorRipple.classList.remove('animate');
      void cursorRipple.offsetWidth;
      cursorRipple.classList.add('animate');
    });

    if ('ontouchstart' in window) {
      cursorGlow.style.display = 'none';
      cursorDot.style.display = 'none';
      cursorRipple.style.display = 'none';
    }
  }
});
