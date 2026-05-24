// ============================================================
// UK Renewables Supply Chain Readiness — 2026 Update
// Interactive Infographic Logic
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initStats();
  initSeverityDashboard();
  initTechSections();
  initSkills();
  initWhatsChanged();
  initPolicy();
  initFactories();
  initCfdChart();
  initSupplierInsights();
  initNavigation();
  initScrollAnimations();
  initHeroCounter();
  initPrintButton();
});

// --- Key Stats ---
function initStats() {
  const grid = document.getElementById('statsGrid');
  if (!grid) return;

  REPORT_DATA.keyStats.forEach(stat => {
    const card = document.createElement('div');
    card.className = 'stat-card fade-in';
    card.dataset.color = stat.color;
    card.innerHTML = `
      <div class="stat-value">
        ${stat.prefix || ''}<span class="counter" data-target="${stat.value}">0</span>${stat.suffix || ''}
      </div>
      <div class="stat-label">${stat.label}</div>
    `;
    grid.appendChild(card);
  });
}

// --- Severity Dashboard ---
function initSeverityDashboard() {
  const grid = document.getElementById('severityGrid');
  if (!grid) return;

  const icons = {
    'offshore-wind': '🌊',
    'onshore-wind': '🌬️',
    'solar-pv': '☀️'
  };

  REPORT_DATA.technologies.forEach(tech => {
    const card = document.createElement('a');
    card.className = 'severity-card fade-in';
    card.dataset.severity = tech.severity;
    card.href = `#${tech.id}`;
    card.innerHTML = `
      <div class="severity-card-icon">${icons[tech.id] || '⚡'}</div>
      <div class="severity-card-title">${tech.name}</div>
      <span class="severity-card-badge ${tech.severity}">${tech.severityLabel}</span>
      <p class="severity-card-summary">${tech.summary.substring(0, 150)}...</p>
    `;
    grid.appendChild(card);
  });
}

// --- Technology Sections (Component Cards) ---
function initTechSections() {
  const sectionMap = {
    'offshore-wind': 'offshoreComponents',
    'onshore-wind': 'onshoreComponents',
    'solar-pv': 'solarComponents'
  };

  REPORT_DATA.technologies.forEach(tech => {
    const container = document.getElementById(sectionMap[tech.id]);
    if (!container) return;

    tech.components.forEach(comp => {
      const card = document.createElement('div');
      card.className = 'component-card fade-in';
      card.innerHTML = `
        <div class="component-card-header" data-severity="${comp.severity}">
          <span class="component-card-name">${comp.name}</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="component-card-severity ${comp.severity}">${comp.severity}</span>
            <span class="component-card-toggle">▼</span>
          </div>
        </div>
        <div class="component-card-summary">${comp.summary}</div>
        <div class="component-card-details">
          <div class="component-card-details-inner">
            <p>${comp.details}</p>
            <div class="component-card-changed">
              <strong>Changed since 2024:</strong> ${comp.changed}
            </div>
          </div>
        </div>
      `;

      // Toggle expand/collapse
      const header = card.querySelector('.component-card-header');
      header.addEventListener('click', () => {
        card.classList.toggle('expanded');
      });

      container.appendChild(card);
    });
  });
}

// --- Skills ---
function initSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;

  REPORT_DATA.skills.roles.forEach(role => {
    const card = document.createElement('div');
    card.className = 'skill-card fade-in';
    card.dataset.severity = role.severity;
    card.innerHTML = `
      <div class="skill-role">${role.name}</div>
      <span class="skill-severity ${role.severity}">${role.severity}</span>
      <p class="skill-description">${role.description}</p>
    `;
    grid.appendChild(card);
  });
}

// --- What's Changed ---
let currentTab = 'improvements';

function initWhatsChanged() {
  const tabs = document.querySelectorAll('.changed-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      currentTab = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderChangedContent();
    });
  });

  renderChangedContent();
}

function renderChangedContent() {
  const container = document.getElementById('changedContent');
  if (!container) return;

  container.innerHTML = '';

  const data = currentTab === 'improvements'
    ? REPORT_DATA.whatsChanged.improvements
    : REPORT_DATA.whatsChanged.policyChanges;

  const directionIcons = {
    positive: '✅',
    negative: '⚠️',
    neutral: '🔄'
  };

  data.forEach(item => {
    const card = document.createElement('div');
    card.className = 'changed-card fade-in';
    card.dataset.direction = item.direction;
    card.innerHTML = `
      <div class="changed-card-title">
        <span class="direction-icon">${directionIcons[item.direction] || '📌'}</span>
        ${item.title}
      </div>
      <p class="changed-card-description">${item.description}</p>
    `;
    container.appendChild(card);
  });

  // Re-trigger animations for new cards
  observeElements(container.querySelectorAll('.fade-in'));
}

// --- Policy Interventions ---
function initPolicy() {
  const grid = document.getElementById('policyGrid');
  if (!grid) return;

  const icons = ['💷', '🏭', '🔧', '🏗️', '⚡', '📜', '👥', '🤝'];

  REPORT_DATA.whatsChanged.policyChanges.forEach((policy, i) => {
    const card = document.createElement('div');
    card.className = 'policy-card fade-in';
    card.innerHTML = `
      <div class="policy-card-title">
        <span class="policy-icon">${icons[i] || '📌'}</span>
        ${policy.title}
      </div>
      <p class="policy-card-description">${policy.description}</p>
    `;
    grid.appendChild(card);
  });
}

// --- Factory Tracker ---
function initFactories() {
  const list = document.getElementById('factoryList');
  if (!list) return;

  // Only show new factories (with counts > 0)
  const factories = REPORT_DATA.factories.filter(f => f.count > 0);

  factories.forEach(factory => {
    const item = document.createElement('div');
    item.className = 'factory-item fade-in';
    const ukNote = factory.inUK > 0 ? ` (${factory.inUK} in UK)` : '';
    item.innerHTML = `
      <div class="factory-item-icon ${factory.type}">${factory.type === 'new' ? '🆕' : '📈'}</div>
      <div>
        <div class="factory-item-name">${factory.name}</div>
        <div class="factory-item-count">${factory.count} new facilit${factory.count === 1 ? 'y' : 'ies'}${ukNote}</div>
      </div>
    `;
    list.appendChild(item);
  });
}

// --- CfD Price Chart ---
function initCfdChart() {
  const chart = document.getElementById('cfdChart');
  if (!chart) return;

  const maxPrice = 271; // Floating offshore is the max

  REPORT_DATA.cfdPrices.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cfd-bar-row fade-in';

    const percentage = (item.price / maxPrice) * 100;

    row.innerHTML = `
      <div class="cfd-bar-label">${item.technology}</div>
      <div class="cfd-bar-track">
        <div class="cfd-bar-fill ${item.color}" data-width="${percentage}" style="width: 0%;">
          £${item.price}${item.unit}
        </div>
      </div>
    `;

    chart.appendChild(row);
  });
}

// --- Supplier Insights ---
function initSupplierInsights() {
  const grid = document.getElementById('insightsGrid');
  if (!grid) return;

  REPORT_DATA.supplierInsights.forEach(insight => {
    const card = document.createElement('div');
    card.className = 'insight-card fade-in';
    card.textContent = insight;
    grid.appendChild(card);
  });
}

// --- Navigation ---
function initNavigation() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });

    // Close nav when a link is clicked
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
      });
    });
  }

  // Highlight active section on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active',
            link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-20% 0px -80% 0px' });

  sections.forEach(section => observer.observe(section));
}

// --- Scroll Animations ---
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  observeElements(elements);
}

function observeElements(elements) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
}

// --- Hero Counter Animation ---
function initHeroCounter() {
  const counter = document.querySelector('.hero-target-number');
  if (!counter) return;

  const target = parseInt(counter.dataset.target);
  animateCounter(counter, 0, target, 2000);
}

function animateCounter(element, start, end, duration) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);

    element.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// --- Stat Counter Animation ---
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-card .counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseFloat(counter.dataset.target);
        const isDecimal = target % 1 !== 0;
        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;

          counter.textContent = isDecimal ? current.toFixed(1) : Math.round(current);

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            counter.textContent = isDecimal ? target.toFixed(1) : target;
          }
        }

        requestAnimationFrame(update);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// --- CfD Bar Animation ---
function initCfdBarAnimations() {
  const bars = document.querySelectorAll('.cfd-bar-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.dataset.width;
        setTimeout(() => {
          bar.style.width = `${width}%`;
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

// --- Factory Counter Animation ---
function initFactoryCounters() {
  const counters = document.querySelectorAll('.factory-number');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.target);
        animateCounter(counter, 0, target, 1200);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// --- Print Button ---
function initPrintButton() {
  const btn = document.getElementById('printBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      window.print();
    });
  }
}

// --- Initialize additional animations after DOM is fully rendered ---
setTimeout(() => {
  initStatCounters();
  initCfdBarAnimations();
  initFactoryCounters();
}, 100);