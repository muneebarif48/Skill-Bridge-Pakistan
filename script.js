/* ==========================================================
   Skill Bridge Pakistan — script.js
   Site-wide: navbar scroll state, mobile nav, scroll-reveal
   Page-specific: Institutes directory (data, render, filter)
   ========================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initNavbar();
  initReveal();
  initInstitutes();
  initTestimonials();
  initLoginForm();
  initRegisterForm();
  initCourses();
  initFaq();
  initJobs();
  initQuiz();
  initContactForm();
  initDashboard();
});

/* ---------- NAVBAR ---------- */
function initNavbar() {
  var nav = document.getElementById('mainNav');
  if (!nav) return;

  function toggleScrolled() {
    if (window.scrollY > 12) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });

  // Close the mobile collapse when a nav link is tapped
  var collapseEl = document.getElementById('navContent');
  if (collapseEl && window.bootstrap) {
    var links = collapseEl.querySelectorAll('.nav-link, .sb-btn-primary, .sb-link-btn');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        if (collapseEl.classList.contains('show')) {
          var instance = bootstrap.Collapse.getInstance(collapseEl) || new bootstrap.Collapse(collapseEl);
          instance.hide();
        }
      });
    });
  }
}

/* ---------- SCROLL REVEAL ---------- */
var revealObserver = null;

function initReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  observeReveals(document);
}

function observeReveals(root) {
  var els = root.querySelectorAll('.reveal:not(.is-visible)');
  if (revealObserver) {
    els.forEach(function (el) { revealObserver.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-visible'); });
  }
}

/* ---------- INSTITUTES DIRECTORY ---------- */
var INSTITUTES_DATA = [
  {
    name: 'National University of Sciences & Technology',
    short: 'NUST',
    province: 'Federal',
    city: 'Islamabad',
    type: 'Public',
    established: 1991,
    students: '15,000+ Students',
    rating: 4.7,
    desc: 'Pakistan\'s top-ranked research university, known for engineering, computer science, and business programs.',
    tags: ['Engineering', 'Computer Science', 'Business'],
    website: 'https://www.nust.edu.pk/'
  },
  {
    name: 'Lahore University of Management Sciences',
    short: 'LUMS',
    province: 'Punjab',
    city: 'Lahore',
    type: 'Private',
    established: 1985,
    students: '5,500+ Students',
    rating: 4.8,
    desc: 'A leading private university recognized for its business school and strong liberal arts curriculum.',
    tags: ['Business', 'Economics', 'Law'],
    website: 'https://www.lums.edu.pk/'
  },
  {
    name: 'Institute of Business Administration',
    short: 'IBA',
    province: 'Sindh',
    city: 'Karachi',
    type: 'Public',
    established: 1955,
    students: '4,000+ Students',
    rating: 4.6,
    desc: 'South Asia\'s oldest business school, offering top-tier programs in business and computer science.',
    tags: ['Business', 'Accounting', 'Computer Science'],
    website: 'https://www.iba.edu.pk/'
  },
  {
    name: 'COMSATS University Islamabad',
    short: 'CUI',
    province: 'Federal',
    city: 'Islamabad',
    type: 'Public',
    established: 1998,
    students: '20,000+ Students',
    rating: 4.3,
    desc: 'A multi-campus public university with a strong focus on IT, engineering, and applied sciences.',
    tags: ['IT', 'Engineering', 'Sciences'],
    website: 'https://www.comsats.edu.pk/'
  },
  {
    name: 'University of Karachi',
    short: 'KU',
    province: 'Sindh',
    city: 'Karachi',
    type: 'Public',
    established: 1951,
    students: '40,000+ Students',
    rating: 4.1,
    desc: 'One of Pakistan\'s largest public universities, offering a broad range of arts, science, and law programs.',
    tags: ['Arts', 'Sciences', 'Law'],
    website: 'https://www.uok.edu.pk/'
  },
  {
    name: 'University of the Punjab',
    short: 'PU',
    province: 'Punjab',
    city: 'Lahore',
    type: 'Public',
    established: 1882,
    students: '45,000+ Students',
    rating: 4.2,
    desc: 'Pakistan\'s oldest public university, with a wide range of faculties spanning sciences to humanities.',
    tags: ['Humanities', 'Sciences', 'Medicine'],
    website: 'https://pu.edu.pk/'
  },
  {
    name: 'Ghulam Ishaq Khan Institute',
    short: 'GIKI',
    province: 'KPK',
    city: 'Topi',
    type: 'Private',
    established: 1993,
    students: '2,500+ Students',
    rating: 4.6,
    desc: 'A highly selective engineering institute known for its rigorous curriculum and small class sizes.',
    tags: ['Engineering', 'Computer Science'],
    website: 'https://giki.edu.pk/'
  },
  {
    name: 'Pakistan Institute of Engineering & Applied Sciences',
    short: 'PIEAS',
    province: 'Federal',
    city: 'Islamabad',
    type: 'Public',
    established: 1967,
    students: '2,000+ Students',
    rating: 4.5,
    desc: 'A specialized institute focused on nuclear engineering, physics, and applied sciences research.',
    tags: ['Engineering', 'Physics', 'Research'],
    website: 'https://www.pieas.edu.pk/'
  },
  {
    name: 'University of Peshawar',
    short: 'UOP',
    province: 'KPK',
    city: 'Peshawar',
    type: 'Public',
    established: 1950,
    students: '25,000+ Students',
    rating: 4.0,
    desc: 'The oldest and largest public university in Khyber Pakhtunkhwa, with diverse academic departments.',
    tags: ['Arts', 'Sciences', 'Law'],
    website: 'https://uop.edu.pk/'
  },
  {
    name: 'University of Balochistan',
    short: 'UOB',
    province: 'Balochistan',
    city: 'Quetta',
    type: 'Public',
    established: 1970,
    students: '10,000+ Students',
    rating: 3.9,
    desc: 'The leading public university in Balochistan, offering programs across sciences and social sciences.',
    tags: ['Sciences', 'Social Sciences'],
    website: 'https://www.uob.edu.pk/'
  },
  {
    name: 'FAST National University',
    short: 'FAST',
    province: 'Punjab',
    city: 'Lahore',
    type: 'Private',
    established: 1980,
    students: '12,000+ Students',
    rating: 4.4,
    desc: 'Known for strong computer science and engineering programs across its multiple Pakistani campuses.',
    tags: ['Computer Science', 'Engineering'],
    website: 'https://www.nu.edu.pk/'
  },
  {
    name: 'Aga Khan University',
    short: 'AKU',
    province: 'Sindh',
    city: 'Karachi',
    type: 'Private',
    established: 1983,
    students: '2,200+ Students',
    rating: 4.7,
    desc: 'A private research university renowned for its medical college and school of nursing.',
    tags: ['Medicine', 'Nursing', 'Research'],
    website: 'https://www.aku.edu/'
  },
  {
    name: 'University of Engineering & Technology',
    short: 'UET',
    province: 'Punjab',
    city: 'Lahore',
    type: 'Public',
    established: 1921,
    students: '18,000+ Students',
    rating: 4.4,
    desc: 'One of the oldest engineering universities in Pakistan, with strong civil and electrical programs.',
    tags: ['Engineering', 'Architecture'],
    website: 'https://www.uet.edu.pk/'
  },
  {
    name: 'Bahria University',
    short: 'BU',
    province: 'Federal',
    city: 'Islamabad',
    type: 'Private',
    established: 2000,
    students: '14,000+ Students',
    rating: 4.0,
    desc: 'A multi-campus university offering programs in management, engineering, and computer science.',
    tags: ['Management', 'Engineering', 'IT'],
    website: 'https://www.bahria.edu.pk/'
  },
  {
    name: 'National Textile University',
    short: 'NTU',
    province: 'Punjab',
    city: 'Faisalabad',
    type: 'Public',
    established: 1954,
    students: '6,000+ Students',
    rating: 4.1,
    desc: 'Pakistan\'s premier institute for textile engineering, design, and fashion management.',
    tags: ['Textile', 'Engineering', 'Design'],
    website: 'https://www.ntu.edu.pk/'
  },
  {
    name: 'Fatima Jinnah Women University',
    short: 'FJWU',
    province: 'Punjab',
    city: 'Rawalpindi',
    type: 'Public',
    established: 1998,
    students: '5,000+ Students',
    rating: 3.9,
    desc: 'A public university dedicated to women\'s higher education across sciences and social sciences.',
    tags: ['Sciences', 'Social Sciences', 'Business'],
    website: 'https://fjwu.edu.pk/'
  }
];

function initInstitutes() {
  var grid = document.getElementById('institutesGrid');
  if (!grid) return; // not on the institutes page

  var searchInput = document.getElementById('instSearchInput');
  var provinceSelect = document.getElementById('instProvinceSelect');
  var citySelect = document.getElementById('instCitySelect');
  var typeSelect = document.getElementById('instTypeSelect');
  var resetBtn = document.getElementById('instResetBtn');
  var emptyState = document.getElementById('institutesEmptyState');
  var resultsCount = document.getElementById('institutesResultsCount');

  function cardHTML(inst) {
    var badgeClass = inst.type === 'Public' ? 'sb-badge-public' : 'sb-badge-private';
    var tagsHTML = inst.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    // Fall back to '#' if an institute is ever added without a website, so the UI never breaks.
    var siteUrl = inst.website || '#';
    return (
      '<div class="col-md-6 col-lg-4">' +
      '<div class="sb-institute-card reveal">' +
      '<div class="sb-institute-top">' +
      '<div class="sb-institute-logo">' + inst.short + '</div>' +
      '<span class="sb-institute-type-badge ' + badgeClass + '">' + inst.type + '</span>' +
      '</div>' +
      '<h5>' + inst.name + '</h5>' +
      '<p class="sb-institute-location"><i class="bi bi-geo-alt"></i> ' + inst.city + ', ' + inst.province + '</p>' +
      '<p class="sb-institute-desc">' + inst.desc + '</p>' +
      '<div class="sb-tags">' + tagsHTML + '</div>' +
      '<div class="sb-institute-footer">' +
      '<span class="sb-institute-rating"><i class="bi bi-star-fill"></i> ' + inst.rating.toFixed(1) + '</span>' +
      '<span class="sb-institute-students"><i class="bi bi-people"></i> ' + inst.students + '</span>' +
      '</div>' +
      '<a href="' + siteUrl + '" target="_blank" rel="noopener noreferrer" class="sb-institute-link">Visit profile <i class="bi bi-arrow-right"></i></a>' +
      '</div>' +
      '</div>'
    );
  }

  function render(list) {
    grid.innerHTML = list.map(cardHTML).join('');
    observeReveals(grid);

    var total = INSTITUTES_DATA.length;
    if (resultsCount) {
      resultsCount.innerHTML = list.length === total
        ? 'Showing all <strong>' + total + '</strong> institutes'
        : 'Showing <strong>' + list.length + '</strong> of <strong>' + total + '</strong> institutes';
    }

    if (emptyState) {
      emptyState.classList.toggle('d-none', list.length !== 0);
    }
  }

  function applyFilters() {
    var query = (searchInput && searchInput.value || '').trim().toLowerCase();
    var province = provinceSelect ? provinceSelect.value : 'all';
    var city = citySelect ? citySelect.value : 'all';
    var type = typeSelect ? typeSelect.value : 'all';

    var filtered = INSTITUTES_DATA.filter(function (inst) {
      var matchesQuery = !query ||
        inst.name.toLowerCase().indexOf(query) !== -1 ||
        inst.short.toLowerCase().indexOf(query) !== -1 ||
        inst.city.toLowerCase().indexOf(query) !== -1 ||
        inst.tags.some(function (t) { return t.toLowerCase().indexOf(query) !== -1; });
      var matchesProvince = province === 'all' || inst.province === province;
      var matchesCity = city === 'all' || inst.city === city;
      var matchesType = type === 'all' || inst.type === type;
      return matchesQuery && matchesProvince && matchesCity && matchesType;
    });

    render(filtered);
  }

  // Debounce search input so filtering doesn't run on every keystroke
  var debounceTimer;
  function debouncedApply() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilters, 200);
  }

  if (searchInput) searchInput.addEventListener('input', debouncedApply);
  if (provinceSelect) provinceSelect.addEventListener('change', applyFilters);
  if (citySelect) citySelect.addEventListener('change', applyFilters);
  if (typeSelect) typeSelect.addEventListener('change', applyFilters);
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      if (provinceSelect) provinceSelect.value = 'all';
      if (citySelect) citySelect.value = 'all';
      if (typeSelect) typeSelect.value = 'all';
      applyFilters();
    });
  }

  render(INSTITUTES_DATA);
}

/* ---------- TESTIMONIALS PAGE ---------- */
function initTestimonials() {
  var grid = document.getElementById('cardsGrid');
  if (!grid) return; // not on the testimonials page

  // Stagger the hero intro (eyebrow, heading, subtext) into view
  var heroEls = document.querySelectorAll('.hero .eyebrow, .hero h1, .hero p');
  heroEls.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i * 100) + 'ms';
  });

  // Stagger the testimonial cards, and make the star ratings screen-reader friendly
  var cards = grid.querySelectorAll('.card');
  cards.forEach(function (card, i) {
    card.classList.add('reveal');
    card.style.transitionDelay = (Math.min(i, 6) * 80) + 'ms';

    var starsEl = card.querySelector('.stars');
    if (starsEl) {
      var filled = (starsEl.textContent.match(/★/g) || []).length;
      starsEl.setAttribute('role', 'img');
      starsEl.setAttribute('aria-label', filled + ' out of 5 stars');
    }
  });

  // These elements just gained the .reveal class, so hand them to the
  // shared IntersectionObserver set up in initReveal().
  observeReveals(document);
}

/* ---------- LOGIN PAGE ---------- */
function initLoginForm() {
  var form = document.getElementById('loginForm');
  if (!form) return; // not on the login page

  var emailInput = document.getElementById('loginEmail');
  var passwordInput = document.getElementById('loginPassword');
  var emailError = document.getElementById('loginEmailError');
  var passwordError = document.getElementById('loginPasswordError');
  var successMsg = document.getElementById('loginSuccess');
  var toggleBtn = document.getElementById('togglePassword');

  // Show/hide password
  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', function () {
      var isHidden = passwordInput.type === 'password';
      passwordInput.type = isHidden ? 'text' : 'password';
      toggleBtn.innerHTML = isHidden
        ? '<i class="bi bi-eye-slash"></i>'
        : '<i class="bi bi-eye"></i>';
      toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
  }

  function setFieldError(input, errorEl, message) {
    if (message) {
      input.classList.add('is-invalid');
      errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      errorEl.textContent = '';
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validate() {
    var valid = true;
    var email = emailInput.value.trim();
    var password = passwordInput.value;

    if (!email) {
      setFieldError(emailInput, emailError, 'Email is required.');
      valid = false;
    } else if (!isValidEmail(email)) {
      setFieldError(emailInput, emailError, 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    if (!password) {
      setFieldError(passwordInput, passwordError, 'Password is required.');
      valid = false;
    } else if (password.length < 6) {
      setFieldError(passwordInput, passwordError, 'Password must be at least 6 characters.');
      valid = false;
    } else {
      setFieldError(passwordInput, passwordError, '');
    }

    return valid;
  }

  // Clear the error as soon as the person starts fixing a field
  emailInput.addEventListener('input', function () { setFieldError(emailInput, emailError, ''); });
  passwordInput.addEventListener('input', function () { setFieldError(passwordInput, passwordError, ''); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;

    // No backend wired up yet — simulate a successful login.
    var submitBtn = form.querySelector('.sb-auth-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Logging in…';

    var emailValue = emailInput.value.trim();
    var defaultName = emailValue.split('@')[0];
    defaultName = defaultName.charAt(0).toUpperCase() + defaultName.slice(1);
    localStorage.setItem('sb_user_name', defaultName);

    setTimeout(function () {
      successMsg.classList.remove('d-none');
      setTimeout(function () {
        window.location.href = 'dashboard.html';
      }, 1000);
    }, 600);
  });
}

/* ---------- REGISTER PAGE ---------- */
function initRegisterForm() {
  var form = document.getElementById('registerForm');
  if (!form) return; // not on the register page

  var nameInput = document.getElementById('registerName');
  var emailInput = document.getElementById('registerEmail');
  var passwordInput = document.getElementById('registerPassword');
  var confirmInput = document.getElementById('registerConfirm');
  var agreeInput = document.getElementById('agreeTerms');
  var roleField = document.getElementById('registerRole');

  var nameError = document.getElementById('registerNameError');
  var emailError = document.getElementById('registerEmailError');
  var passwordError = document.getElementById('registerPasswordError');
  var confirmError = document.getElementById('registerConfirmError');
  var agreeError = document.getElementById('agreeTermsError');
  var successMsg = document.getElementById('registerSuccess');

  var toggleBtn = document.getElementById('toggleRegisterPassword');
  var strengthFill = document.getElementById('strengthFill');
  var roleButtons = document.querySelectorAll('.sb-role-btn');

  // Role toggle (Student / Employer)
  roleButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      roleButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      roleField.value = btn.getAttribute('data-role');
    });
  });

  // Show/hide password
  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', function () {
      var isHidden = passwordInput.type === 'password';
      passwordInput.type = isHidden ? 'text' : 'password';
      toggleBtn.innerHTML = isHidden
        ? '<i class="bi bi-eye-slash"></i>'
        : '<i class="bi bi-eye"></i>';
      toggleBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
  }

  // Password strength meter
  function updateStrength() {
    var value = passwordInput.value;
    strengthFill.className = 'sb-strength-fill';
    if (!value) return;

    var score = 0;
    if (value.length >= 6) score++;
    if (value.length >= 10) score++;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    if (score <= 2) {
      strengthFill.classList.add('sb-strength-weak');
    } else if (score <= 3) {
      strengthFill.classList.add('sb-strength-medium');
    } else {
      strengthFill.classList.add('sb-strength-strong');
    }
  }
  if (passwordInput) passwordInput.addEventListener('input', updateStrength);

  function setFieldError(input, errorEl, message) {
    if (message) {
      input.classList.add('is-invalid');
      errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      errorEl.textContent = '';
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validate() {
    var valid = true;

    var name = nameInput.value.trim();
    if (!name) {
      setFieldError(nameInput, nameError, 'Full name is required.');
      valid = false;
    } else if (name.length < 2) {
      setFieldError(nameInput, nameError, 'Enter your full name.');
      valid = false;
    } else {
      setFieldError(nameInput, nameError, '');
    }

    var email = emailInput.value.trim();
    if (!email) {
      setFieldError(emailInput, emailError, 'Email is required.');
      valid = false;
    } else if (!isValidEmail(email)) {
      setFieldError(emailInput, emailError, 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    var password = passwordInput.value;
    if (!password) {
      setFieldError(passwordInput, passwordError, 'Password is required.');
      valid = false;
    } else if (password.length < 6) {
      setFieldError(passwordInput, passwordError, 'Password must be at least 6 characters.');
      valid = false;
    } else {
      setFieldError(passwordInput, passwordError, '');
    }

    var confirm = confirmInput.value;
    if (!confirm) {
      setFieldError(confirmInput, confirmError, 'Please confirm your password.');
      valid = false;
    } else if (confirm !== password) {
      setFieldError(confirmInput, confirmError, 'Passwords do not match.');
      valid = false;
    } else {
      setFieldError(confirmInput, confirmError, '');
    }

    if (!agreeInput.checked) {
      agreeError.textContent = 'You must agree to the terms to continue.';
      valid = false;
    } else {
      agreeError.textContent = '';
    }

    return valid;
  }

  // Clear each error as soon as the person starts fixing that field
  nameInput.addEventListener('input', function () { setFieldError(nameInput, nameError, ''); });
  emailInput.addEventListener('input', function () { setFieldError(emailInput, emailError, ''); });
  passwordInput.addEventListener('input', function () { setFieldError(passwordInput, passwordError, ''); });
  confirmInput.addEventListener('input', function () { setFieldError(confirmInput, confirmError, ''); });
  agreeInput.addEventListener('change', function () { agreeError.textContent = ''; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;

    // No backend wired up yet — simulate a successful registration.
    var submitBtn = form.querySelector('.sb-auth-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating account…';

    var nameValue = nameInput.value.trim();
    localStorage.setItem('sb_user_name', nameValue);

    setTimeout(function () {
      successMsg.classList.remove('d-none');
      setTimeout(function () {
        window.location.href = 'dashboard.html';
      }, 1000);
    }, 600);
  });
}

/* ---------- COURSES PAGE FILTERING ---------- */
function initCourses() {
  var pillsContainer = document.getElementById('courseFilterPills');
  if (!pillsContainer) return;

  var pills = pillsContainer.querySelectorAll('.sb-pill');
  var courseItems = document.querySelectorAll('.course-item');
  var emptyState = document.getElementById('coursesEmptyState');

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.classList.remove('active'); });
      pill.classList.add('active');

      var category = pill.getAttribute('data-category');
      var visibleCount = 0;

      courseItems.forEach(function (item) {
        var itemCat = item.getAttribute('data-category');
        if (category === 'all' || itemCat === category) {
          item.classList.remove('d-none');
          visibleCount++;
        } else {
          item.classList.add('d-none');
        }
      });

      if (emptyState) {
        emptyState.classList.toggle('d-none', visibleCount !== 0);
      }
    });
  });
}

/* ---------- FAQ ACCORDION ---------- */
function initFaq() {
  var faqQuestions = document.querySelectorAll('.sb-faq-question');
  faqQuestions.forEach(function (question) {
    question.addEventListener('click', function () {
      var item = question.closest('.sb-faq-item');
      if (!item) return;

      var isOpen = item.classList.contains('open');

      // Close other open FAQ items
      var allItems = document.querySelectorAll('.sb-faq-item');
      allItems.forEach(function (otherItem) {
        otherItem.classList.remove('open');
        var otherBtn = otherItem.querySelector('.sb-faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ---------- JOBS DATA & DIRECTORY ---------- */
var JOBS_DATA = [
  {
    title: 'Frontend Developer',
    company: 'TechNova',
    city: 'Lahore',
    type: 'Full-time',
    salary: 'PKR 80k-120k',
    experience: '1-2 years',
    desc: 'Join our dynamic product team to build responsive, interactive web interfaces using React.js and Bootstrap.',
    tags: ['React', 'JavaScript', 'CSS', 'Bootstrap']
  },
  {
    title: 'Data Analyst Intern',
    company: 'Systems Limited',
    city: 'Karachi',
    type: 'Internship',
    salary: 'PKR 35k-45k',
    experience: 'Fresh graduate',
    desc: 'Work with datasets to prepare reports, clean SQL databases, and build Power BI dashboards for real business intelligence.',
    tags: ['SQL', 'Excel', 'Power BI', 'Data Cleaning']
  },
  {
    title: 'Junior UI/UX Designer',
    company: 'Creative Labs',
    city: 'Islamabad',
    type: 'Remote',
    salary: 'PKR 70k-100k',
    experience: '1 year',
    desc: 'Help design user flows, wireframes, and high-fidelity mockups in Figma for our international clients.',
    tags: ['Figma', 'Wireframing', 'User Research', 'Prototyping']
  },
  {
    title: 'Python / AI Developer',
    company: 'Arbisoft',
    city: 'Lahore',
    type: 'Full-time',
    salary: 'PKR 120k-180k',
    experience: '2+ years',
    desc: 'Develop backend microservices and train AI models using Python, TensorFlow, and PyTorch.',
    tags: ['Python', 'AI/ML', 'TensorFlow', 'APIs']
  },
  {
    title: 'DevOps / Cloud Engineer',
    company: 'Tintash',
    city: 'Lahore',
    type: 'Full-time',
    salary: 'PKR 100k-150k',
    experience: '1-2 years',
    desc: 'Maintain cloud infrastructure on AWS, set up CI/CD pipelines using Docker and Github Actions, and monitor uptime.',
    tags: ['AWS', 'Docker', 'Linux', 'CI/CD']
  },
  {
    title: 'Digital Marketing Associate',
    company: 'GrowthCo',
    city: 'Lahore',
    type: 'Full-time',
    salary: 'PKR 60k-90k',
    experience: '1-2 years',
    desc: 'Plan SEO strategies, manage paid ad campaigns on Meta & Google Ads, and analyze traffic using Google Analytics.',
    tags: ['SEO', 'Google Ads', 'Content Marketing', 'Analytics']
  },
  {
    title: 'Software Engineer (React Native)',
    company: 'TRG Pakistan',
    city: 'Karachi',
    type: 'Full-time',
    salary: 'PKR 110k-160k',
    experience: '2 years',
    desc: 'Develop cross-platform mobile apps for iOS and Android using React Native and Redux.',
    tags: ['React Native', 'JavaScript', 'iOS', 'Android']
  },
  {
    title: 'Associate Business Analyst',
    company: 'Afiniti',
    city: 'Islamabad',
    type: 'Full-time',
    salary: 'PKR 90k-130k',
    experience: '1 year',
    desc: 'Bridge the gap between technology and business teams by gathering requirements and drafting system specifications.',
    tags: ['Requirements', 'Agile', 'Business Strategy']
  },
  {
    title: 'Cyber Security Analyst',
    company: 'SecureNet',
    city: 'Peshawar',
    type: 'Full-time',
    salary: 'PKR 95k-140k',
    experience: '2 years',
    desc: 'Perform network vulnerability scans, monitor security logs, and defend systems against cyber threats.',
    tags: ['Network Security', 'Penetration Testing', 'Firewalls']
  },
  {
    title: 'IT Support & Systems Administrator',
    company: 'Faisalabad Textile Mills',
    city: 'Faisalabad',
    type: 'Full-time',
    salary: 'PKR 50k-75k',
    experience: '1 year',
    desc: 'Configure networks, install hardware, and troubleshoot user desktop systems in our local office.',
    tags: ['System Admin', 'Networking', 'Troubleshooting']
  }
];

function initJobs() {
  var grid = document.getElementById('jobsGrid');
  if (!grid) return;

  var searchInput = document.getElementById('jobSearchInput');
  var citySelect = document.getElementById('jobCitySelect');
  var typeSelect = document.getElementById('jobTypeSelect');
  var resetBtn = document.getElementById('jobResetBtn');
  var emptyState = document.getElementById('jobsEmptyState');

  function cardHTML(job) {
    var companyLogo = job.company.split(' ').map(function (w) { return w[0]; }).join('').toUpperCase();
    var tagsHTML = job.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');

    return (
      '<div class="col-lg-6">' +
      '<div class="sb-joblist-card reveal">' +
      '<div class="sb-joblist-avatar">' + companyLogo + '</div>' +
      '<div class="flex-grow-1">' +
      '<h5 class="sb-joblist-title fw-bold">' + job.title + '</h5>' +
      '<p class="sb-joblist-meta"><strong style="color:var(--sb-secondary);">' + job.company + '</strong> &middot; ' + job.city + '</p>' +
      '<div class="sb-joblist-exp">' +
      '<i class="bi bi-briefcase"></i> ' + job.experience + ' &middot; ' +
      '<i class="bi bi-wallet2"></i> ' + job.salary + ' &middot; ' +
      '<span class="badge bg-light text-dark border">' + job.type + '</span>' +
      '</div>' +
      '<p class="sb-institute-desc mt-2">' + job.desc + '</p>' +
      '<div class="sb-tags">' + tagsHTML + '</div>' +
      '<div class="sb-joblist-actions">' +
      '<button type="button" class="btn sb-btn-sm-outline">View details</button>' +
      '<button type="button" class="btn sb-btn-sm-primary">Apply now</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function render(list) {
    grid.innerHTML = list.map(cardHTML).join('');
    observeReveals(grid);

    if (emptyState) {
      emptyState.classList.toggle('d-none', list.length !== 0);
    }
  }

  function applyFilters() {
    var query = (searchInput && searchInput.value || '').trim().toLowerCase();
    var city = citySelect ? citySelect.value : 'all';
    var type = typeSelect ? typeSelect.value : 'all';

    var filtered = JOBS_DATA.filter(function (job) {
      var matchesQuery = !query ||
        job.title.toLowerCase().indexOf(query) !== -1 ||
        job.company.toLowerCase().indexOf(query) !== -1 ||
        job.tags.some(function (t) { return t.toLowerCase().indexOf(query) !== -1; });
      var matchesCity = city === 'all' || job.city === city;
      var matchesType = type === 'all' || job.type === type;
      return matchesQuery && matchesCity && matchesType;
    });

    render(filtered);
  }

  var debounceTimer;
  function debouncedApply() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilters, 200);
  }

  if (searchInput) searchInput.addEventListener('input', debouncedApply);
  if (citySelect) citySelect.addEventListener('change', applyFilters);
  if (typeSelect) typeSelect.addEventListener('change', applyFilters);
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      if (citySelect) citySelect.value = 'all';
      if (typeSelect) typeSelect.value = 'all';
      applyFilters();
    });
  }

  render(JOBS_DATA);
}

/* ---------- CAREER QUIZ ---------- */
var QUIZ_QUESTIONS = [
  {
    question: "What type of problems do you enjoy solving most?",
    options: [
      { text: "Making things visually appealing and user-friendly", weights: { "UI/UX Designer": 2, "Frontend Developer": 1 } },
      { text: "Finding patterns in data, spreadsheets, and numbers", weights: { "Data Analyst": 2, "Digital Marketer": 1 } },
      { text: "Building logical algorithms, training models, or organizing systems", weights: { "AI / ML Engineer": 2, "Cloud Engineer": 1 } },
      { text: "Designing campaigns, writing content, or optimizing search rankings", weights: { "Digital Marketer": 2 } }
    ]
  },
  {
    question: "Which tool or technology sounds most interesting to work with?",
    options: [
      { text: "Visual design tools like Figma or Adobe XD", weights: { "UI/UX Designer": 2 } },
      { text: "Web technologies like HTML, CSS, JavaScript, and React", weights: { "Frontend Developer": 2 } },
      { text: "Databases, Excel, and SQL tables", weights: { "Data Analyst": 2 } },
      { text: "Python, neural networks, or cloud platforms like AWS/Azure", weights: { "AI / ML Engineer": 1, "Cloud Engineer": 2 } }
    ]
  },
  {
    question: "If you were building a mobile app, which part would you want to work on?",
    options: [
      { text: "How the app looks, its colors, typography, and user flow", weights: { "UI/UX Designer": 2 } },
      { text: "Writing the code that runs in the user's browser or device", weights: { "Frontend Developer": 2 } },
      { text: "The backend logic that handles users' data and keeps the app running online securely", weights: { "Cloud Engineer": 2 } },
      { text: "Understanding how to market the app to get thousands of downloads", weights: { "Digital Marketer": 2 } }
    ]
  },
  {
    question: "What is your preferred way of working?",
    options: [
      { text: "Exploring user behavior and translating ideas into wireframes", weights: { "UI/UX Designer": 2 } },
      { text: "Building code and seeing the immediate visual changes on screen", weights: { "Frontend Developer": 2 } },
      { text: "Analyzing charts, statistics, and business trends", weights: { "Data Analyst": 2 } },
      { text: "Experimenting with data models, automation, and virtual servers", weights: { "AI / ML Engineer": 2, "Cloud Engineer": 1 } }
    ]
  },
  {
    question: "What is your ultimate career goal?",
    options: [
      { text: "To create products that are beautiful, intuitive, and loved by users", weights: { "UI/UX Designer": 1, "Frontend Developer": 1 } },
      { text: "To help companies make smart, data-driven decisions", weights: { "Data Analyst": 2 } },
      { text: "To build intelligent systems or robust, scalable cloud infrastructure", weights: { "AI / ML Engineer": 2, "Cloud Engineer": 2 } },
      { text: "To grow brands, run ad campaigns, and drive online growth", weights: { "Digital Marketer": 2 } }
    ]
  }
];

var QUIZ_CAREERS = {
  "Frontend Developer": {
    title: "Frontend Developer",
    icon: "bi-window-stack",
    iconClass: "sb-icon-blue",
    desc: "You enjoy building things people can see and use. You like combining design with logic to build interactive websites and apps."
  },
  "Data Analyst": {
    title: "Data Analyst",
    icon: "bi-bar-chart",
    iconClass: "sb-icon-teal",
    desc: "You have a knack for finding stories in numbers. You enjoy organizing data, finding patterns, and helping businesses make smart decisions."
  },
  "UI/UX Designer": {
    title: "UI/UX Designer",
    icon: "bi-palette",
    iconClass: "sb-icon-amber",
    desc: "You care deeply about how things look and feel. You love researching user behavior and designing intuitive, beautiful app interfaces."
  },
  "AI / ML Engineer": {
    title: "AI / ML Engineer",
    icon: "bi-robot",
    iconClass: "sb-icon-blue",
    desc: "You love solving complex logic problems and training smart algorithms. You want to build the next generation of intelligent systems."
  },
  "Cloud Engineer": {
    title: "Cloud Engineer",
    icon: "bi-cloud",
    iconClass: "sb-icon-teal",
    desc: "You like organizing systems, managing servers, and making sure applications are fast, secure, and always online."
  },
  "Digital Marketer": {
    title: "Digital Marketer",
    icon: "bi-megaphone",
    iconClass: "sb-icon-amber",
    desc: "You are creative, analytical, and interested in human behavior. You enjoy growing brands, writing copy, and analyzing web traffic."
  }
};

function initQuiz() {
  var quizCard = document.getElementById('quizCard');
  if (!quizCard) return;

  var questionView = document.getElementById('quizQuestionView');
  var resultView = document.getElementById('quizResultView');

  var stepLabel = document.getElementById('quizStepLabel');
  var percentLabel = document.getElementById('quizPercent');
  var progressFill = document.getElementById('quizProgressFill');
  var questionText = document.getElementById('quizQuestionText');
  var optionsContainer = document.getElementById('quizOptions');

  var prevBtn = document.getElementById('quizPrevBtn');
  var nextBtn = document.getElementById('quizNextBtn');
  var retakeBtn = document.getElementById('quizRetakeBtn');

  var resultIcon = document.getElementById('quizResultIcon');
  var resultTitle = document.getElementById('quizResultTitle');
  var resultText = document.getElementById('quizResultText');

  var currentQuestionIndex = 0;
  var selectedAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);

  function renderQuestion() {
    var q = QUIZ_QUESTIONS[currentQuestionIndex];
    questionText.textContent = q.question;

    // Update progress
    var progressPercent = Math.round(((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100);
    if (stepLabel) stepLabel.textContent = 'Question ' + (currentQuestionIndex + 1) + ' of ' + QUIZ_QUESTIONS.length;
    if (percentLabel) percentLabel.textContent = progressPercent + '%';
    if (progressFill) progressFill.style.width = progressPercent + '%';

    // Render options
    optionsContainer.innerHTML = '';
    q.options.forEach(function (opt, idx) {
      var optBtn = document.createElement('button');
      optBtn.type = 'button';
      optBtn.className = 'sb-quiz-option-block';
      optBtn.textContent = opt.text;

      if (selectedAnswers[currentQuestionIndex] === idx) {
        optBtn.classList.add('selected');
      }

      optBtn.addEventListener('click', function () {
        selectedAnswers[currentQuestionIndex] = idx;

        // Highlight selection
        var siblings = optionsContainer.querySelectorAll('.sb-quiz-option-block');
        siblings.forEach(function (s) { s.classList.remove('selected'); });
        optBtn.classList.add('selected');

        // Enable next button
        if (nextBtn) nextBtn.disabled = false;
      });

      optionsContainer.appendChild(optBtn);
    });

    // Update nav button states
    if (prevBtn) prevBtn.disabled = currentQuestionIndex === 0;
    if (nextBtn) {
      nextBtn.disabled = selectedAnswers[currentQuestionIndex] === null;
      if (currentQuestionIndex === QUIZ_QUESTIONS.length - 1) {
        nextBtn.textContent = 'Submit';
      } else {
        nextBtn.textContent = 'Next';
      }
    }
  }

  function showResult() {
    var scores = {};
    for (var career in QUIZ_CAREERS) {
      scores[career] = 0;
    }

    selectedAnswers.forEach(function (ansIdx, qIdx) {
      if (ansIdx === null) return;
      var opt = QUIZ_QUESTIONS[qIdx].options[ansIdx];
      for (var career in opt.weights) {
        if (scores[career] !== undefined) {
          scores[career] += opt.weights[career];
        }
      }
    });

    var bestCareer = "Frontend Developer";
    var maxScore = -1;
    for (var career in scores) {
      if (scores[career] > maxScore) {
        maxScore = scores[career];
        bestCareer = career;
      }
    }

    var details = QUIZ_CAREERS[bestCareer];

    localStorage.setItem('sb_quiz_result_title', details.title);
    localStorage.setItem('sb_quiz_result_desc', details.desc);
    localStorage.setItem('sb_quiz_result_icon', details.icon);

    if (resultTitle) resultTitle.textContent = details.title;
    if (resultText) resultText.textContent = details.desc;
    if (resultIcon) {
      resultIcon.className = 'sb-icon-box mx-auto mb-3 ' + details.iconClass;
      resultIcon.innerHTML = '<i class="bi ' + details.icon + '"></i>';
    }

    if (questionView) questionView.classList.add('d-none');
    if (resultView) resultView.classList.remove('d-none');
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
      } else {
        showResult();
      }
    });
  }

  if (retakeBtn) {
    retakeBtn.addEventListener('click', function () {
      currentQuestionIndex = 0;
      selectedAnswers.fill(null);

      if (resultView) resultView.classList.add('d-none');
      if (questionView) questionView.classList.remove('d-none');

      renderQuestion();
    });
  }

  renderQuestion();
}

/* ---------- CONTACT FORM ---------- */
function initContactForm() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  var nameInput = document.getElementById('contactName');
  var emailInput = document.getElementById('contactEmail');
  var subjectInput = document.getElementById('contactSubject');
  var messageInput = document.getElementById('contactMessage');

  var nameError = document.getElementById('contactNameError');
  var emailError = document.getElementById('contactEmailError');
  var subjectError = document.getElementById('contactSubjectError');
  var messageError = document.getElementById('contactMessageError');
  var successMsg = document.getElementById('contactSuccess');

  function setFieldError(input, errorEl, message) {
    if (message) {
      input.classList.add('is-invalid');
      errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      errorEl.textContent = '';
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validate() {
    var valid = true;

    if (!nameInput.value.trim()) {
      setFieldError(nameInput, nameError, 'Full name is required.');
      valid = false;
    } else {
      setFieldError(nameInput, nameError, '');
    }

    if (!emailInput.value.trim()) {
      setFieldError(emailInput, emailError, 'Email address is required.');
      valid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
      setFieldError(emailInput, emailError, 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    if (!subjectInput.value.trim()) {
      setFieldError(subjectInput, subjectError, 'Subject is required.');
      valid = false;
    } else {
      setFieldError(subjectInput, subjectError, '');
    }

    if (!messageInput.value.trim()) {
      setFieldError(messageInput, messageError, 'Message content is required.');
      valid = false;
    } else {
      setFieldError(messageInput, messageError, '');
    }

    return valid;
  }

  nameInput.addEventListener('input', function () { setFieldError(nameInput, nameError, ''); });
  emailInput.addEventListener('input', function () { setFieldError(emailInput, emailError, ''); });
  subjectInput.addEventListener('input', function () { setFieldError(subjectInput, subjectError, ''); });
  messageInput.addEventListener('input', function () { setFieldError(messageInput, messageError, ''); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;

    var submitBtn = document.getElementById('contactSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(function () {
      successMsg.classList.remove('d-none');
      submitBtn.textContent = 'Send message';
      submitBtn.disabled = false;
      form.reset();

      setTimeout(function () {
        successMsg.classList.add('d-none');
      }, 5000);
    }, 800);
  });
}

/* ---------- DASHBOARD PAGE ---------- */
function initDashboard() {
  var logoutBtn = document.getElementById('navLogoutBtn');
  var dashUserName = document.getElementById('dashUserName');
  var navUserName = document.getElementById('navUserName');
  var dashCareerTitle = document.getElementById('dashCareerTitle');
  var dashCareerDesc = document.getElementById('dashCareerDesc');
  var dashCareerIcon = document.getElementById('dashCareerIcon');

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      localStorage.removeItem('sb_user_name');
      window.location.href = 'index.html';
    });
  }

  if (dashUserName) {
    var storedName = localStorage.getItem('sb_user_name');
    if (storedName) {
      dashUserName.textContent = storedName;
      if (navUserName) navUserName.textContent = storedName;
    }
  }

  if (dashCareerTitle) {
    var storedCareerTitle = localStorage.getItem('sb_quiz_result_title');
    var storedCareerDesc = localStorage.getItem('sb_quiz_result_desc');
    var storedCareerIcon = localStorage.getItem('sb_quiz_result_icon');

    if (storedCareerTitle && storedCareerDesc) {
      dashCareerTitle.textContent = storedCareerTitle;
      dashCareerDesc.textContent = storedCareerDesc;
      if (dashCareerIcon && storedCareerIcon) {
        dashCareerIcon.innerHTML = '<i class="bi ' + storedCareerIcon + '"></i>';
      }
    }
  }
}