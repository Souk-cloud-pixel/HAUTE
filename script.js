const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  alert('شكراً لتواصلك مع HAUTE GAMME ! سنرد عليك في أقرب وقت.\n\nالهاتف: 06 77 51 35 17');
  contactForm.reset();
});

function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    const increment = target / 60;
    let current = 0;

    const update = () => {
      current += increment;
      if (current < target) {
        el.textContent = Math.ceil(current) + '+';
        requestAnimationFrame(update);
      } else {
        el.textContent = target + '+';
      }
    };
    update();
  });
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      if (entry.target.classList.contains('stat-num')) {
        animateCounters();
      }
    }
  });
}, { threshold: .2 });

document.querySelectorAll('.service-card, .brand-card, .why-card, .stat, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});
