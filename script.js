/* ── Hamburger nav ── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

function closeNav() {
  navToggle.classList.remove('open');
  navLinks.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

/* ── Slider dots (projects + achievements) ── */
function initSliderDots(gridId, dotsId) {
  const grid = document.getElementById(gridId);
  const dots = document.querySelectorAll(`#${dotsId} .slider-dot`);
  if (!grid || !dots.length) return;

  function getCardWidth() {
    const cards = grid.children;
    if (!cards.length) return grid.offsetWidth;
    // card width + 1rem gap (16px)
    return cards[0].offsetWidth + 16;
  }

  grid.addEventListener('scroll', () => {
    const cw  = getCardWidth();
    const idx = Math.round(grid.scrollLeft / cw);
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }, { passive: true });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.index);
      const cw  = getCardWidth();
      grid.scrollTo({ left: idx * cw, behavior: 'smooth' });
    });
  });
}

/* ── Skills toggle (mobile only) ── */
const skillsToggleBtn = document.getElementById('skillsToggleBtn');
const skillsGrid      = document.getElementById('skillsGrid');

skillsToggleBtn.addEventListener('click', () => {
  const isOpen = skillsGrid.classList.toggle('show-all');
  skillsToggleBtn.classList.toggle('open', isOpen);
  skillsToggleBtn.innerHTML = isOpen
    ? '<i class="toggle-icon">▾</i> Show less'
    : '<i class="toggle-icon">▾</i> Show all skills';
});

/* ── Show mobile-only elements once DOM is ready ── */
function initMobile() {
  const isMobile = window.innerWidth <= 700;
  const hint = document.getElementById('projectsHint');
  if (hint) hint.style.display = isMobile ? 'flex' : 'none';
  if (skillsToggleBtn) skillsToggleBtn.style.display = isMobile ? 'flex' : 'none';

  // Reset skills grid if switching to desktop
  if (!isMobile) {
    skillsGrid.classList.remove('show-all');
    skillsToggleBtn.classList.remove('open');
  }

  if (isMobile) {
    initSliderDots('projectsGrid', 'projectsDots');
    initSliderDots('achievementsGrid', 'achievementsDots');
  }
}

document.addEventListener('DOMContentLoaded', initMobile);
window.addEventListener('resize', initMobile);

/* ── Skill bar animation on scroll ── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0';
        requestAnimationFrame(() => { bar.style.width = w; });
      });
      skillObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-grid').forEach(g => skillObserver.observe(g));