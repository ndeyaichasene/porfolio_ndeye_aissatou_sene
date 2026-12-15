/**
 * PORTFOLIO JAVASCRIPT - NDEYE AISSATOU SENE
 * Développeuse Full Stack Web & Mobile | Sonatel Academy & ISI
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. DATA: PROJECT DETAILS FOR MODAL
  // --------------------------------------------------------------------------
  const projectsData = {
"4":{"title": "GoExplore · Touristes et guides locaux", "category": "Développement web", "status": "Projet en équipe", "techs": ["Laravel", "PHP", "MySQL", "MinIO", "Docker", "GitLab CI/CD"], "overview": "GoExplore met en relation des voyageurs et des guides locaux. Les guides proposent des excursions et les voyageurs choisissent une visite et un créneau.", "keyFeatures": ["Rechercher des lieux et des guides par mot-clé ou avec des filtres.", "Consulter les disponibilités et réserver une activité.", "Évaluer un guide et publier un avis.", "Valider les lieux proposés depuis l’espace d’administration."], "architecture": "Laravel gère les profils et les réservations. MySQL conserve les données et MinIO stocke les fichiers. Docker Compose permet de lancer les services ensemble.", "githubUrl": "https://gitlab.com/mouhamadoufallBah/go-explore", "hostName": "GitLab"},
    "1": {
      title: "Application de gestion des réservations de salles",
      category: "Full Stack Web & DevOps",
      techs: ["Laravel", "MySQL", "Docker", "GitLab CI/CD", "Blade", "Bootstrap 5"],
      status: "Production Ready",
      overview: "Plateforme web robuste conçue pour la gestion et la planification de salles de réunion et d'espaces collaboratifs. L'application résout les problématiques d'indisponibilité, de chevauchement d'horaires et de gestion automatisée des ressources partagées.",
      keyFeatures: [
        "Mise en place des règles métier et de la gestion des conflits de réservation en temps réel.",
        "Gestion granulaire des rôles et permissions (Administrateurs, Gestionnaires de salles, Utilisateurs).",
        "Système de notification automatique lors de la confirmation, modification ou annulation d'un créneau.",
        "Dashboard statistique affichant les taux d'occupation et les créneaux de pointe.",
        "Conteneurisation complète avec Docker (PHP-FPM, Nginx, MySQL) pour un déploiement reproductible.",
        "Pipeline d'intégration et de déploiement continu GitLab CI/CD avec validation de tests unitaires."
      ],
      architecture: "Architecture MVC Laravel avec séparation nette des couches (Contrôleurs minces, Form Requests pour la validation, Services Métier dédiés aux règles de réservation, et Repositories Eloquent pour la persistance).",
      githubUrl: "https://github.com/ndeyaichasene"
    },
    "2": {
      title: "Application web de suivi de score",
      category: "Front-End Réactif & JavaScript",
      techs: ["JavaScript ES6+", "HTML5", "CSS3 Animations", "WebSockets / Polling", "Local Storage"],
      status: "Temps Réel",
      overview: "Interface interactive permettant aux supporters de suivre en temps réel le score d'un match de football ainsi que le flux d'événements clés. Conçue entièrement en JavaScript sans framework lourd pour maximiser la fluidité et la vitesse d'exécution.",
      keyFeatures: [
        "Suivi en temps réel du score d’un match de football sans aucun rafraîchissement de page.",
        "Gestion des événements et mise à jour dynamique des informations du match (buts, cartons, remplacements).",
        "Gestionnaire d'événements JavaScript sur mesure assurant une manipulation efficace et ultra-rapide du DOM.",
        "Système de simulation de match avec cadence paramétrable et calcul automatique des statistiques.",
        "Interface entièrement responsive adaptée aux smartphones et écrans tactiles."
      ],
      architecture: "Conception modulaire en Vanilla JS avec écouteurs d'événements optimisés, gestion d'état centralisée et animations CSS GPU-accélérées.",
      githubUrl: "https://github.com/ndeyaichasene"
    },
    "3": {
      title: "Gestion Manager Pro (ARP)",
      category: "Système & Base de Données",
      techs: ["PHP 8.2", "PostgreSQL", "Nginx", "Git", "Architecture MVC", "Sécurité OWASP"],
      status: "Système d'Entreprise",
      overview: "Système de gestion d'entreprise complet développé pour centraliser le pilotage opérationnel, les stocks et la traçabilité des flux métiers avec des exigences élevées de cohérence et de performance.",
      keyFeatures: [
        "Conception et gestion de la base de données relationnelle sous PostgreSQL avec contraintes d'intégrité et index.",
        "Mise en place et configuration de l’environnement serveur avec Nginx (reverse proxy, cache, performance).",
        "Développement backend en PHP orienté objet respectant les principes SOLID et le patron MVC.",
        "Protection renforcée contre les injections SQL (requêtes préparées PDO) et les failles XSS/CSRF.",
        "Génération de rapports d'activité analytiques exportables aux formats PDF et CSV."
      ],
      architecture: "Modélisation relationnelle rigoureuse en 3ème forme normale (3NF) avec transactions ACID sous PostgreSQL, couplée à un serveur web Nginx calibré pour de hauts volumes de requêtes simultanées.",
      githubUrl: "https://github.com/ndeyaichasene"
    }
  };

  // --------------------------------------------------------------------------
  // 2. THEME TOGGLE (Dark / Light) WITH LOCALSTORAGE
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const htmlElement = document.documentElement;

  // Check saved theme or default to dark
  const savedTheme = localStorage.getItem('ndeye_portfolio_theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('ndeye_portfolio_theme', newTheme);
      showToast(`Thème ${newTheme === 'dark' ? 'Sombre' : 'Clair'} activé`, 'info');
    });
  }

  // --------------------------------------------------------------------------
  // 3. TYPEWRITER EFFECT (Hero Section)
  // --------------------------------------------------------------------------
  const typewriterElement = document.getElementById('typewriterText');
  const phrases = [
    "Frontend Developer",
    "Développeuse Full Stack",
    "Web & Mobile à ODC",
    "Spécialiste Laravel & Docker",
    "Génie Logiciel & Réseaux"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typewriterElement) return;
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at the end of word
      isDeleting = true;
      typingSpeed = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // --------------------------------------------------------------------------
  // 4. ANIMATED COUNTERS (Hero Metrics Bar)
  // --------------------------------------------------------------------------
  const counters = document.querySelectorAll('.counter');
  let countersStarted = false;

  function runCounters() {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000; // ms
      const stepTime = 25;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current);
        }
      }, stepTime);
    });
  }

  // Intersection Observer for Hero Metrics
  const metricsBar = document.querySelector('.hero-metrics-bar');
  if (metricsBar) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          runCounters();
        }
      });
    }, { threshold: 0.4 });

    observer.observe(metricsBar);
  }

  // --------------------------------------------------------------------------
  // 5. SKILLS PROGRESS BARS ANIMATION
  // --------------------------------------------------------------------------
  const skillBars = document.querySelectorAll('.skill-progress-fill');
  let skillsAnimated = false;

  function animateSkills() {
    skillBars.forEach(bar => {
      const progress = bar.getAttribute('data-progress');
      bar.style.width = `${progress}%`;
    });
  }

  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
          skillsAnimated = true;
          animateSkills();
        }
      });
    }, { threshold: 0.2 });

    skillsObserver.observe(skillsSection);
  }

  // --------------------------------------------------------------------------
  // 6. SKILLS FILTERING
  // --------------------------------------------------------------------------
  const skillsFilterBtns = document.querySelectorAll('#skillsFilters .filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillsFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillsFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
          // re-trigger width
          const fill = card.querySelector('.skill-progress-fill');
          if (fill) {
            fill.style.width = fill.getAttribute('data-progress') + '%';
          }
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 7. PROJECTS FILTERING
  // --------------------------------------------------------------------------
  const projectFilterBtns = document.querySelectorAll('#projectFilters .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projectFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 8. PROJECT DETAILS MODAL
  // --------------------------------------------------------------------------
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const projectModalCard = document.getElementById('projectModalCard');
  const projectModalBody = document.getElementById('projectModalBody');
  const closeProjectModalBtn = document.getElementById('closeProjectModalBtn');

  function openProjectModal(projectId) {
    const data = projectsData[projectId];
    if (!data || !projectModalBody) return;

    projectModalBody.innerHTML = `
      <div class="modal-project-header">
        <span class="modal-badge-category">${data.category}</span>
        <span class="modal-badge-status"><i class="fa-solid fa-circle-check"></i> ${data.status}</span>
        <h2 class="modal-project-title">${data.title}</h2>
      </div>

      <div class="modal-tech-stack">
        <h4 class="modal-subtitle"><i class="fa-solid fa-layer-group"></i> Technologies & Outils :</h4>
        <div class="modal-tags">
          ${data.techs.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>

      <div class="modal-section">
        <h4 class="modal-subtitle"><i class="fa-solid fa-circle-info"></i> Vue d'ensemble du projet :</h4>
        <p class="modal-text">${data.overview}</p>
      </div>

      <div class="modal-section">
        <h4 class="modal-subtitle"><i class="fa-solid fa-list-check"></i> Fonctionnalités clés :</h4>
        <ul class="modal-features-list">
          ${data.keyFeatures.map(f => `<li><i class="fa-solid fa-check"></i> <span>${f}</span></li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h4 class="modal-subtitle"><i class="fa-solid fa-diagram-project"></i> Architecture & Choix Techniques :</h4>
        <p class="modal-text">${data.architecture}</p>
      </div>

      <div class="modal-actions-footer">
        <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <i class="fa-brands fa-${(data.hostName || "GitHub").toLowerCase()}"></i>
          <span>Consulter sur ${data.hostName || "GitHub"}</span>
        </a>
        <button class="btn btn-outline close-modal-btn">
          <span>Fermer la fenêtre</span>
        </button>
      </div>
    `;

    // Add close listener inside dynamic content
    const dynamicCloseBtn = projectModalBody.querySelector('.close-modal-btn');
    if (dynamicCloseBtn) {
      dynamicCloseBtn.addEventListener('click', closeProjectModal);
    }

    projectModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (projectModalBackdrop) {
      projectModalBackdrop.classList.remove('active');
    }
    document.body.style.overflow = '';
  }

  // Bind view buttons
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.view-project-btn');
    if (trigger) {
      e.preventDefault();
      const pId = trigger.getAttribute('data-project-id');
      openProjectModal(pId);
    }
  });

  if (closeProjectModalBtn) {
    closeProjectModalBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModalBackdrop) {
    projectModalBackdrop.addEventListener('click', (e) => {
      if (e.target === projectModalBackdrop) {
        closeProjectModal();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 9. CV PREVIEW MODAL
  // --------------------------------------------------------------------------
  const cvModalBackdrop = document.getElementById('cvModalBackdrop');
  const openCvModalBtn = document.getElementById('openCvModalBtn');
  const footerOpenCvBtn = document.getElementById('footerOpenCvBtn');
  const closeCvModalBtn = document.getElementById('closeCvModalBtn');

  function openCvModal() {
    if (cvModalBackdrop) {
      cvModalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCvModal() {
    if (cvModalBackdrop) {
      cvModalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Bind CV preview buttons
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('#openCvModalBtn, #footerOpenCvBtn, .open-cv-btn');
    if (trigger) {
      e.preventDefault();
      openCvModal();
    }
  });

  if (closeCvModalBtn) {
    closeCvModalBtn.addEventListener('click', closeCvModal);
  }

  if (cvModalBackdrop) {
    cvModalBackdrop.addEventListener('click', (e) => {
      if (e.target === cvModalBackdrop) {
        closeCvModal();
      }
    });
  }

  // ESC key closes both modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeCvModal();
    }
  });

  // --------------------------------------------------------------------------
  // 10. COPY EMAIL TO CLIPBOARD
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'ndeyaichasene@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast("Email copié dans le presse-papier !", "success");
      }).catch(() => {
        showToast("Impossible de copier automatiquement", "info");
      });
    });
  }

  // --------------------------------------------------------------------------
  // 11. CONTACT FORM WITH VALIDATION & FEEDBACK
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const senderName = document.getElementById('senderName');
  const senderEmail = document.getElementById('senderEmail');
  const senderSubject = document.getElementById('senderSubject');
  const senderMessage = document.getElementById('senderMessage');
  const charCounter = document.getElementById('charCounter');
  const submitBtn = document.getElementById('submitBtn');

  // Character counter
  if (senderMessage && charCounter) {
    senderMessage.addEventListener('input', () => {
      const length = senderMessage.value.length;
      charCounter.textContent = `${length} / 800`;
      if (length > 800) {
        charCounter.style.color = '#ef4444';
      } else {
        charCounter.style.color = '';
      }
    });
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      let isValid = true;

      // Name validation
      if (!senderName.value.trim()) {
        document.getElementById('nameError').textContent = 'Veuillez saisir votre nom.';
        isValid = false;
      }

      // Email validation
      if (!senderEmail.value.trim()) {
        document.getElementById('emailError').textContent = 'Veuillez renseigner votre email.';
        isValid = false;
      } else if (!validateEmail(senderEmail.value.trim())) {
        document.getElementById('emailError').textContent = 'Format d\'adresse email invalide.';
        isValid = false;
      }

      // Subject validation
      if (!senderSubject.value.trim()) {
        document.getElementById('subjectError').textContent = 'Veuillez préciser l\'objet de votre message.';
        isValid = false;
      }

      // Message validation
      if (!senderMessage.value.trim()) {
        document.getElementById('messageError').textContent = 'Veuillez rédiger votre message.';
        isValid = false;
      } else if (senderMessage.value.trim().length < 15) {
        document.getElementById('messageError').textContent = 'Le message doit contenir au moins 15 caractères.';
        isValid = false;
      }

      if (!isValid) return;

      const subject = encodeURIComponent(senderSubject.value.trim());
      const body = encodeURIComponent([senderMessage.value.trim(), '', senderName.value.trim(), senderEmail.value.trim()].join('\n'));
      window.location.href = 'mailto:ndeyaichasene@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  // --------------------------------------------------------------------------
  // 12. TOAST NOTIFICATION UTILITY
  // --------------------------------------------------------------------------
  const toastContainer = document.getElementById('toastContainer');

  function showToast(message, type = 'info') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-info';
    toast.innerHTML = `
      <i class="${icon}"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Auto remove after 3.5s
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  // --------------------------------------------------------------------------
  // 13. MOUSE SPOTLIGHT (Desktop)
  // --------------------------------------------------------------------------
  const spotlight = document.getElementById('mouseSpotlight');
  if (spotlight && window.innerWidth > 992) {
    document.addEventListener('mousemove', (e) => {
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
      spotlight.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      spotlight.style.opacity = '0';
    });
  }

  // --------------------------------------------------------------------------
  // 14. MOBILE MENU DRAWER
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('mobile-open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('mobile-open');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 15. SCROLLSPY & BACK TO TOP BUTTON
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollY > 450) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }

    // Scrollspy active links
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 16. DYNAMIC CURRENT YEAR
  // --------------------------------------------------------------------------
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
