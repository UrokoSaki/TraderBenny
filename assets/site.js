function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const btn  = document.querySelector('.hamburger');
    menu.classList.toggle('open');
    btn.classList.toggle('open');
    btn.setAttribute('aria-expanded', menu.classList.contains('open') ? 'true' : 'false');
  }

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.hamburger');
    if (menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)) {
      menu.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Close mobile menu on resize to desktop
  window.addEventListener('resize', function() {
    if (window.innerWidth > 860) {
      document.getElementById('mobileMenu').classList.remove('open');
      document.querySelector('.hamburger').classList.remove('open');
    }
  });

  function submitForm() {
    const name    = document.getElementById('cf-name').value.trim();
    const email   = document.getElementById('cf-email').value.trim();
    const exp     = document.getElementById('cf-exp').value;
    const message = document.getElementById('cf-message').value.trim();
    const success = document.getElementById('formSuccess');
    const error   = document.getElementById('formError');
    const btn     = document.getElementById('submitBtn');

    success.style.display = 'none';
    error.style.display   = 'none';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email || !exp || !message) {
      error.textContent = 'Please fill in all required fields before submitting.';
      error.style.display = 'block'; return;
    }
    if (!emailRegex.test(email)) {
      error.textContent = 'Please enter a valid email address.';
      error.style.display = 'block'; return;
    }
    if (message.length < 20) {
      error.textContent = 'Please tell me a bit more about yourself (at least a few sentences).';
      error.style.display = 'block'; return;
    }

    btn.textContent = 'Sending…';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    // Submit to Formspree via Ajax
    fetch('https://formspree.io/f/xrevvnno', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        experience: exp,
        message: message,
        _subject: 'New Mentorship Application — ' + name
      })
    })
    .then(response => {
      if (response.ok) {
        document.getElementById('contactForm').style.opacity = '0.4';
        document.getElementById('contactForm').style.pointerEvents = 'none';
        success.style.display = 'block';
        btn.textContent = 'Sent ✓';
      } else {
        return response.json().then(data => {
          throw new Error(data.error || 'Submission failed');
        });
      }
    })
    .catch(err => {
      error.textContent = 'Something went wrong. Please try again in a few minutes.';
      error.style.display = 'block';
      btn.textContent = 'Send Application';
      btn.disabled = false;
      btn.style.opacity = '1';
      console.error('Form submission error:', err);
    });
  }


  function tbConsent(choice) {
    try { localStorage.setItem('tb-consent', choice); } catch (e) {}
    document.getElementById('consent').hidden = true;
    if (choice === 'granted') { tbLoadAnalytics(); return; }
    gtag('consent', 'update', { analytics_storage: 'denied' });
    const domain = location.hostname.replace(/^www\./, '');
    ['_ga', '_ga_DTKHLQEE5T'].forEach(n => {
      document.cookie = n + '=; Max-Age=0; path=/';
      document.cookie = n + '=; Max-Age=0; path=/; domain=.' + domain;
    });
  }
  function tbShowConsent() {
    const c = document.getElementById('consent');
    c.hidden = false;
    c.querySelector('button').focus();
  }
  (function () {
    let v = null;
    try { v = localStorage.getItem('tb-consent'); } catch (e) {}
    if (!v) document.getElementById('consent').hidden = false;
  })();
