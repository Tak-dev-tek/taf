// ============================================
// AI BÉNIN — Composants réutilisables (Header + Footer)
// ============================================

const AIBeninComponents = {

  getHeader: function(activePage) {
    return `
    <header id="header">
      <div class="header-top">
        <div class="container">
          <div class="header-top-info">
            <span><i class="fas fa-map-marker-alt"></i> Womey-Centre, Abomey-Calavi, Bénin</span>
            <span><i class="fas fa-envelope"></i> aibenin.sa@aibenin.bj</span>
            <span><i class="fas fa-phone"></i> +229 XX XX XX XX</span>
          </div>
          <div class="header-top-socials">
            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
            <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
            <a href="#" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>
      </div>
      <nav class="navbar">
        <div class="container">
          <div class="nav-inner">
            <a href="index.html" class="nav-logo">
              <div class="nav-logo-img">AI</div>
              <span>AI<strong style="color:var(--accent)">Bénin</strong></span>
            </a>
            <ul class="nav-menu">
              <li class="nav-item">
                <a href="index.html" class="nav-link ${activePage==='accueil'?'active':''}">Accueil</a>
              </li>
              <li class="nav-item">
                <a href="a-propos.html" class="nav-link ${activePage==='apropos'?'active':''}">À propos</a>
              </li>
              <li class="nav-item">
                <a href="#" class="nav-link ${activePage==='services'?'active':''}">
                  Nos Services <i class="fas fa-chevron-down chevron"></i>
                </a>
                <ul class="dropdown">
                  <li><a href="btp.html" class="dropdown-item"><i class="fas fa-hard-hat"></i> BTP & Construction</a></li>
                  <li><a href="cybersecurite.html" class="dropdown-item"><i class="fas fa-shield-alt"></i> Cybersécurité eScan</a></li>
                  <li><a href="solutions-informatiques.html" class="dropdown-item"><i class="fas fa-laptop-code"></i> Solutions Informatiques</a></li>
                  <li><a href="formations.html" class="dropdown-item"><i class="fas fa-graduation-cap"></i> Formations</a></li>
                  <li><a href="https://challengeplus.ca/africa/benin/alliancesinterbenin.html" target="_blank" rel="noopener noreferrer" class="dropdown-item"><i class="fas fa-trophy"></i> Challenge+</a></li>
                </ul>
              </li>
              <li class="nav-item">
                <a href="realisations.html" class="nav-link ${activePage==='realisations'?'active':''}">Réalisations</a>
              </li>
              <li class="nav-item">
                <a href="btp.html#calculateur" class="nav-link">Calculateur</a>
              </li>
              <li class="nav-item">
                <a href="contact.html" class="nav-link ${activePage==='contact'?'active':''}">Contact</a>
              </li>
              <li class="nav-item nav-cta">
                <a href="devis.html" class="btn btn-primary">
                  <i class="fas fa-file-invoice"></i> Devis Gratuit
                </a>
              </li>
            </ul>
            <div class="hamburger" id="hamburger">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      </nav>
    </header>`;
  },

  getFooter: function() {
    return `
    <footer>
      <div class="footer-top">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <div class="footer-logo">
                <div class="footer-logo-icon">AI</div>
                <span>AI<strong style="color:var(--accent)">Bénin</strong> SA</span>
              </div>
              <p>Alliances-Inter Bénin SA est votre partenaire multisectoriel de confiance au Bénin : construction, cybersécurité eScan, solutions informatiques et formations professionnelles.</p>
              <div class="footer-socials">
                <a href="#" class="footer-social" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="footer-social" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                <a href="#" class="footer-social" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                <a href="#" class="footer-social" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                <a href="#" class="footer-social" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
              </div>
            </div>
            <div class="footer-col">
              <h5>Nos Services</h5>
              <ul class="footer-links">
                <li><a href="btp.html">BTP & Construction</a></li>
                <li><a href="cybersecurite.html">Cybersécurité eScan</a></li>
                <li><a href="solutions-informatiques.html">Solutions Informatiques</a></li>
                <li><a href="formations.html">Formations Pro</a></li>
                <li><a href="https://challengeplus.ca/africa/benin/alliancesinterbenin.html" target="_blank" rel="noopener noreferrer">Challenge+</a></li>
                <li><a href="btp.html#calculateur">Calculateur d'amortissement</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h5>Entreprise</h5>
              <ul class="footer-links">
                <li><a href="a-propos.html">À propos de nous</a></li>
                <li><a href="realisations.html">Nos réalisations</a></li>
                <li><a href="devis.html">Demander un devis</a></li>
                <li><a href="contact.html">Nous contacter</a></li>
                <li><a href="#">Partenaires</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h5>Contact</h5>
              <ul class="footer-links" style="gap:14px">
                <li style="display:flex;gap:10px;align-items:flex-start;padding-left:0">
                  <i class="fas fa-map-marker-alt" style="color:var(--accent);margin-top:3px"></i>
                  <span style="color:rgba(255,255,255,0.55);font-size:14px">Lot U-2997, Womey-Centre<br>Abomey-Calavi, Bénin</span>
                </li>
                <li style="display:flex;gap:10px;align-items:center;padding-left:0">
                  <i class="fas fa-envelope" style="color:var(--accent)"></i>
                  <a href="mailto:aibenin.sa@aibenin.bj" style="color:rgba(255,255,255,0.55);font-size:14px">aibenin.sa@aibenin.bj</a>
                </li>
                <li style="display:flex;gap:10px;align-items:center;padding-left:0">
                  <i class="fas fa-phone" style="color:var(--accent)"></i>
                  <span style="color:rgba(255,255,255,0.55);font-size:14px">+229 XX XX XX XX</span>
                </li>
                <li style="display:flex;gap:10px;align-items:center;padding-left:0">
                  <i class="fas fa-globe" style="color:var(--accent)"></i>
                  <a href="https://www.aibenin.bj" style="color:rgba(255,255,255,0.55);font-size:14px">www.aibenin.bj</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <span>© 2024 <strong style="color:var(--accent)">Alliances-Inter Bénin SA</strong>. Tous droits réservés.</span>
          <span>Certifié <a href="#">ISO 27001</a> · Partenaire agréé <a href="#">eScan</a></span>
        </div>
      </div>
    </footer>`;
  },

  init: function(activePage) {
    const headerEl = document.getElementById('site-header');
    if (headerEl) headerEl.innerHTML = this.getHeader(activePage);
    const footerEl = document.getElementById('site-footer');
    if (footerEl) footerEl.innerHTML = this.getFooter();
  }
};
