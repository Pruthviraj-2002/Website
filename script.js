// === SCROLL ANIMATIONS ===
window.addEventListener('scroll', () => {
  const video = document.querySelector('.hero video');
  let offset = window.pageYOffset;
  if (video) video.style.transform = 'translateY(' + offset * 0.4 + 'px)';

  document.querySelectorAll('.fade-up').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) el.classList.add('visible');
  });

  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn)
    scrollTopBtn.style.display = window.pageYOffset > 300 ? 'block' : 'none';
});

// === FLIP CARD FUNCTIONALITY ===
window.addEventListener('DOMContentLoaded', () => {
  const flipCards = document.querySelectorAll('.flip-card');

  VanillaTilt.init(flipCards, {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.2,
    gyroscope: true,
  });

  flipCards.forEach(card => {
    card.addEventListener('click', function () {
      flipCards.forEach(otherCard => {
        if (otherCard !== this) otherCard.classList.remove('flipped');
      });
      this.classList.toggle('flipped');
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.flip-card')) {
      flipCards.forEach(card => card.classList.remove('flipped'));
    }
  });

  document.querySelectorAll('[data-description]').forEach(item => {
    item.setAttribute('title', item.getAttribute('data-description'));
  });

  new bootstrap.Tooltip(document.body, { selector: '[data-description]' });
});

// === POPUP LOGIC ===
window.addEventListener('click', function (e) {
  const listItem = e.target.closest('.flip-card-back li');
  const popup = document.getElementById('floating-popup');
  if (listItem) {
    document.getElementById('popup-title').textContent = listItem.textContent;
    document.getElementById('popup-desc').textContent = listItem.getAttribute('data-description');
    popup.classList.remove('hidden');
    popup.classList.add('show');
  }
  if (e.target.classList.contains('close-btn') || e.target.id === 'floating-popup') {
    popup.classList.remove('show');
    popup.classList.add('hidden');
  }
});

// === SCROLL TO TOP ===
document.addEventListener('click', e => {
  if (e.target.closest('.scroll-top')) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

// === LOADING SCREEN ===
window.addEventListener("load", () => {
  const loader = document.getElementById("loading-screen");
  loader.style.display = "none";
});

// === THEME TOGGLER ===
function applyTheme(theme) {
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const body = document.body;
  const icon = document.getElementById('themeIcon');

  if (theme === 'auto') {
    body.classList.toggle('dark-mode', isDark);
    icon.className = 'bi bi-circle-half';
  } else if (theme === 'dark') {
    body.classList.add('dark-mode');
    icon.className = 'bi bi-moon';
  } else {
    body.classList.remove('dark-mode');
    icon.className = 'bi bi-sun';
  }

  document.querySelectorAll('.theme-option').forEach(el => {
    el.classList.remove('active');
    if (el.getAttribute('data-theme') === theme) el.classList.add('active');
  });
}

function setupTheme() {
  let savedTheme = localStorage.getItem('theme-mode') || 'auto';
  applyTheme(savedTheme);

  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const selected = btn.dataset.theme;
      localStorage.setItem('theme-mode', selected);
      applyTheme(selected);
    });
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (localStorage.getItem('theme-mode') === 'auto') applyTheme('auto');
  });
}

document.addEventListener('DOMContentLoaded', setupTheme);

// === PARTICLE BACKGROUND ===
tsParticles.load("tsparticles", {
  background: { color: "#090364" },
  particles: {
    number: { value: 75 },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.3 },
    size: { value: { min: 1, max: 3 } },
    move: { enable: true, speed: 1, outModes: { default: "bounce" } },
    links: { enable: true, distance: 120, color: "#ffffff", opacity: 0.2, width: 1 }
  },
  interactivity: {
    events: { onHover: { enable: true, mode: "repulse" }, onClick: { enable: true, mode: "push" } },
    modes: { repulse: { distance: 100 }, push: { quantity: 4 } }
  }
});

// ===gmail.js FORM HANDLING ===

function openGmail() {
    const email = "careers@sktechnologies.co.in";
    const subject = encodeURIComponent("Job Application – [Your Name]");
    const body = encodeURIComponent(
`Dear Hiring Team,

I am writing to express my interest in the [Job Title] position at SK Technologies.

Full Name: [Your Full Name]
Email: [Your Email Address]
Phone: [Your Contact Number]

Cover Letter:
[Write a brief message about your skills, experience, and why you are a good fit for the role.]

Attached is my resume for your consideration.

Thank you for your time and consideration. I look forward to the opportunity to discuss my application.

Best regards,
[Your Name]`
    );

    const gmailURL = `https://mail.google.com/mail/?view=cm&to=${email}&su=${subject}&body=${body}`;
    window.open(gmailURL, "_blank");
}
