// ============================================
// AI BÉNIN — JavaScript Principal
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ---- NAVBAR SCROLL ----
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
      header.querySelector('.navbar').style.boxShadow = '0 4px 24px rgba(26,60,110,0.15)';
    } else {
      header.classList.remove('scrolled');
      header.querySelector('.navbar').style.boxShadow = '0 2px 8px rgba(26,60,110,0.08)';
    }
  });

  // ---- HAMBURGER MENU ----
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    // Mobile dropdown toggle
    document.querySelectorAll('.nav-item .nav-link').forEach(link => {
      link.addEventListener('click', function (e) {
        const parent = this.closest('.nav-item');
        const dropdown = parent.querySelector('.dropdown');
        if (dropdown && window.innerWidth <= 768) {
          e.preventDefault();
          parent.classList.toggle('open');
        }
      });
    });
  }

  // ---- FADE UP ANIMATIONS ----
  const fadeEls = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => observer.observe(el));

  // ---- COUNTER ANIMATION ----
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }, 16);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  // ---- TOAST ----
  window.showToast = function (message, type = 'success') {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  };

  // ---- FORMS ----
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        this.reset();
        showToast('Votre message a bien été envoyé ! Nous vous recontacterons sous 24h.', 'success');
      }, 1800);
    });
  });

  // ---- CALCULATEUR D'AMORTISSEMENT ----
  const calcForm = document.getElementById('calcForm');
  if (calcForm) {
    calcForm.addEventListener('input', calculateAmortissement);
    calcForm.addEventListener('change', calculateAmortissement);
  }

  function calculateAmortissement() {
    const montant = parseFloat(document.getElementById('calcMontant')?.value) || 0;
    const taux = parseFloat(document.getElementById('calcTaux')?.value) || 12;
    const duree = parseInt(document.getElementById('calcDuree')?.value) || 60;
    const apport = parseFloat(document.getElementById('calcApport')?.value) || 0;

    if (montant <= 0) return;

    const financement = montant * 0.60;
    const capital = financement - apport;
    const tauxMensuel = (taux / 100) / 12;
    let mensualite = 0;

    if (tauxMensuel > 0 && capital > 0) {
      mensualite = capital * tauxMensuel / (1 - Math.pow(1 + tauxMensuel, -duree));
    }

    const totalRembourse = mensualite * duree;
    const totalInterets = totalRembourse - capital;

    const result = document.getElementById('calcResult');
    if (result) {
      result.classList.add('visible');
      document.getElementById('resFinancement').textContent = formatFCFA(financement);
      document.getElementById('resCapital').textContent = formatFCFA(capital);
      document.getElementById('resMensualite').textContent = formatFCFA(mensualite);
      document.getElementById('resInterets').textContent = formatFCFA(totalInterets);
      document.getElementById('resTotal').textContent = formatFCFA(totalRembourse);
    }
  }

  function formatFCFA(n) {
    return new Intl.NumberFormat('fr-FR').format(Math.round(n)) + ' FCFA';
  }

  // ---- FILTRE RÉALISATIONS ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;
        document.querySelectorAll('.realisation-card').forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            setTimeout(() => card.style.opacity = '1', 10);
          } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
          }
        });
      });
    });
  }

  // ---- SMOOTH SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 90;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
        if (navMenu) navMenu.classList.remove('open');
      }
    });
  });

  // ---- ACTIVE NAV LINK ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

});
