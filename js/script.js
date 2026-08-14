// Mobile navigation toggle
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('nav ul');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navList.classList.toggle('nav-open');
  });
}

// Simple form handling (prevents actual submission)
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been received (demo only).');
    form.reset();
  });
});
