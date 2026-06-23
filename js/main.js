document.addEventListener('DOMContentLoaded', function () {

  /* ===== MOBILE NAV TOGGLE ===== */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      this.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-menu a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  /* ===== HERO SLIDER ===== */
  (function () {
    const slider = document.getElementById('heroSlider');
    const dots = document.querySelectorAll('.hero-dot');
    if (!slider || !dots.length) return;

    var currentSlide = 0;
    var slideInterval;

    function goToSlide(index) {
      if (index < 0) index = dots.length - 1;
      if (index >= dots.length) index = 0;
      currentSlide = index;
      slider.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
      dots.forEach(function (d) { d.classList.remove('active'); });
      dots[currentSlide].classList.add('active');
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        clearInterval(slideInterval);
        goToSlide(parseInt(this.getAttribute('data-index')));
        startAutoPlay();
      });
    });

    function startAutoPlay() {
      slideInterval = setInterval(function () {
        goToSlide(currentSlide + 1);
      }, 5000);
    }

    startAutoPlay();
  })();

  /* ===== COUNTER ANIMATION ===== */
  (function () {
    var counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    var countersAnimated = false;

    function animateCounters() {
      if (countersAnimated) return;
      countersAnimated = true;

      counters.forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-target'));
        var suffix = target >= 1000 ? '+' : '';
        var duration = 2000;
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var current = Math.floor(progress * target);
          counter.textContent = current + (progress >= 1 ? suffix : '');
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        }

        requestAnimationFrame(step);
      });
    }

    function isInViewport(el) {
      var rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight - 100 && rect.bottom > 0;
    }

    function checkCounters() {
      if (!countersAnimated) {
        var aboutSection = document.querySelector('.about-stats');
        if (aboutSection && isInViewport(aboutSection)) {
          animateCounters();
        }
      }
    }

    window.addEventListener('scroll', checkCounters);
    checkCounters();
  })();

  /* ===== PRODUCT FILTER ===== */
  (function () {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var productCards = document.querySelectorAll('.product-card[data-category]');
    if (!filterBtns.length || !productCards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        var filter = this.getAttribute('data-filter');
        productCards.forEach(function (card) {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'block';
            card.style.opacity = '0';
            setTimeout(function () { card.style.opacity = '1'; }, 50);
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  })();

  /* ===== CONTACT FORM VALIDATION ===== */
  (function () {
    var contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('name');
      var email = document.getElementById('email');
      var subject = document.getElementById('subject');
      var message = document.getElementById('message');

      if (!name.value.trim()) {
        showFormError(name, 'Please enter your name');
        return;
      }
      if (!email.value.trim() || !isValidEmail(email.value)) {
        showFormError(email, 'Please enter a valid email address');
        return;
      }
      if (!subject.value) {
        showFormError(subject, 'Please select a subject');
        return;
      }
      if (!message.value.trim()) {
        showFormError(message, 'Please enter your message');
        return;
      }

      showFormSuccess(contactForm);
      contactForm.reset();
    });

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormError(input, msg) {
      var existing = input.parentElement.querySelector('.form-error');
      if (existing) existing.remove();

      input.style.borderColor = '#e74c3c';
      var error = document.createElement('small');
      error.className = 'form-error';
      error.style.cssText = 'color: #e74c3c; font-size: 0.8rem; margin-top: 5px; display: block;';
      error.textContent = msg;
      input.parentElement.appendChild(error);

      input.addEventListener('input', function onInput() {
        input.style.borderColor = '';
        var err = input.parentElement.querySelector('.form-error');
        if (err) err.remove();
        input.removeEventListener('input', onInput);
      });
    }

    function showFormSuccess(form) {
      var existing = form.querySelector('.form-success');
      if (existing) existing.remove();

      var success = document.createElement('div');
      success.className = 'form-success';
      success.style.cssText = 'background: #2d5a27; color: #fff; padding: 14px 20px; border-radius: 8px; margin-top: 15px; text-align: center; font-weight: 500;';
      success.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully.';
      form.appendChild(success);

      setTimeout(function () {
        if (success.parentElement) success.remove();
      }, 5000);
    }
  })();

  /* ===== NEWSLETTER FORM ===== */
  (function () {
    var forms = document.querySelectorAll('#newsletterForm');
    if (!forms.length) return;

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = this.querySelector('input[type="email"]');
        if (!input.value.trim() || !input.value.trim().endsWith('@gmail.com')) {
          input.style.borderColor = '#e74c3c';
          var existing = input.parentElement.querySelector('.form-error');
          if (!existing) {
            var error = document.createElement('small');
            error.className = 'form-error';
            error.style.cssText = 'color: #e74c3c; font-size: 0.8rem; margin-top: 5px; display: block;';
            error.textContent = 'Email must end with @gmail.com';
            input.parentElement.appendChild(error);
          }
          input.addEventListener('input', function onInput() {
            input.style.borderColor = '';
            var err = input.parentElement.querySelector('.form-error');
            if (err) err.remove();
            input.removeEventListener('input', onInput);
          }, { once: true });
          return;
        }
        input.style.borderColor = '';
        window.location.href = '404.html';
      });
    });
  })();

  /* ===== BACK TO TOP ===== */
  (function () {
    var backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();

  /* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ===== NAVBAR SCROLL EFFECT ===== */
  (function () {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 100) {
        navbar.style.boxShadow = '0 4px 25px rgba(0, 0, 0, 0.12)';
      } else {
        navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.06)';
      }
    });
  })();

  /* ===== SCROLL REVEAL ANIMATION ===== */
  (function () {
    var revealElements = document.querySelectorAll(
      '.feature-card, .product-card, .testimonial-card, .blog-card, .team-card, .mission-card, .about-grid, .contact-info-card'
    );
    if (!revealElements.length) return;

    revealElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    function revealOnScroll() {
      revealElements.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80 && rect.bottom > 0) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      });
    }

    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', function () {
      setTimeout(revealOnScroll, 200);
    });
    revealOnScroll();
  })();

  /* ===== LOGIN FORM ===== */
  (function () {
    var loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('loginEmail');
      var password = document.getElementById('loginPassword');

      if (!email.value.trim() || !email.value.trim().endsWith('@gmail.com')) {
        showAuthError(email, 'Email must end with @gmail.com');
        return;
      }
      if (!password.value.trim()) {
        showAuthError(password, 'Please enter your password');
        return;
      }
      var role = document.getElementById('loginRole');
      if (!role.value) {
        showAuthError(role, 'Please select a role');
        return;
      }

      var userName = email.value.trim().split('@')[0];
      userName = userName.charAt(0).toUpperCase() + userName.slice(1);
      localStorage.setItem('gh_user', JSON.stringify({
        name: userName,
        email: email.value.trim(),
        role: role.value
      }));
      window.location.href = role.value === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
    });
  })();

  /* ===== SIGNUP FORM ===== */
  (function () {
    var signupForm = document.getElementById('signupForm');
    if (!signupForm) return;

    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var username = document.getElementById('signupUsername');
      var email = document.getElementById('signupEmail');
      var password = document.getElementById('signupPassword');
      var confirm = document.getElementById('signupConfirm');

      if (!username.value.trim() || !/^[A-Za-z]+$/.test(username.value.trim())) {
        showAuthError(username, 'Username must contain only alphabets');
        return;
      }
      if (!email.value.trim() || !email.value.trim().endsWith('@gmail.com')) {
        showAuthError(email, 'Email must end with @gmail.com');
        return;
      }
      if (!password.value.trim() || password.value.length < 6) {
        showAuthError(password, 'Password must be at least 6 characters');
        return;
      }
      if (password.value !== confirm.value) {
        showAuthError(confirm, 'Passwords do not match');
        return;
      }
      var role = document.getElementById('signupRole');
      if (!role.value) {
        showAuthError(role, 'Please select a role');
        return;
      }

      localStorage.setItem('gh_user', JSON.stringify({
        name: username.value.trim(),
        email: email.value.trim(),
        role: role.value
      }));
      window.location.href = role.value === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
    });
  })();

  /* ===== DASHBOARD USER LOADER ===== */
  (function () {
    var userData = localStorage.getItem('gh_user');
    if (!userData) return;
    var user = JSON.parse(userData);

    var nameEls = document.querySelectorAll('[data-user="name"]');
    nameEls.forEach(function (el) { el.textContent = user.name; });

    var emailEls = document.querySelectorAll('[data-user="email"]');
    emailEls.forEach(function (el) { el.textContent = user.email; });

    var roleEls = document.querySelectorAll('[data-user="role"]');
    roleEls.forEach(function (el) { el.textContent = user.role; });

    var initialEls = document.querySelectorAll('[data-user="initial"]');
    initialEls.forEach(function (el) { el.textContent = user.name.charAt(0).toUpperCase(); });

    var welcomeEl = document.querySelector('[data-user="welcome"]');
    if (welcomeEl) welcomeEl.textContent = 'Welcome back, ' + user.name + '!';

    var greetingEl = document.querySelector('[data-user="greeting"]');
    if (greetingEl) greetingEl.textContent = 'Welcome back, ' + user.name + '!';
  })();

  /* ===== AUTH HELPERS ===== */
  function showAuthError(input, msg) {
    var existing = input.closest('.auth-field').querySelector('.auth-error');
    if (existing) existing.remove();

    input.closest('.auth-input-wrapper').style.borderColor = '#e74c3c';
    var error = document.createElement('small');
    error.className = 'auth-error';
    error.style.cssText = 'color: #e74c3c; font-size: 0.8rem; margin-top: 2px; display: block;';
    error.textContent = msg;
    input.closest('.auth-field').appendChild(error);

    input.addEventListener('input', function onInput() {
      input.closest('.auth-input-wrapper').style.borderColor = '';
      var err = input.closest('.auth-field').querySelector('.auth-error');
      if (err) err.remove();
      input.removeEventListener('input', onInput);
    });
  }

  /* ===== DASHBOARD SIDEBAR TOGGLE ===== */
  (function () {
    var toggle = document.getElementById('dashboardToggle');
    var sidebar = document.getElementById('dashboardSidebar');
    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });

    document.addEventListener('click', function (e) {
      if (window.innerWidth <= 768 && sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== toggle && !toggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  })();

  function showAuthSuccess(form, msg) {
    var existing = form.querySelector('.auth-success');
    if (existing) existing.remove();

    var success = document.createElement('div');
    success.className = 'auth-success';
    success.style.cssText = 'background: var(--green-primary, #2d5a27); color: #fff; padding: 14px 20px; border-radius: 8px; text-align: center; font-weight: 500;';
    success.innerHTML = '<i class="fas fa-check-circle"></i> ' + msg;
    form.appendChild(success);

    setTimeout(function () {
      if (success.parentElement) success.remove();
    }, 4000);
  }
});

/* ===== PASSWORD TOGGLE (global) ===== */
function togglePassword(fieldId, icon) {
  var input = document.getElementById(fieldId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash toggle-password';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye toggle-password';
  }
}
