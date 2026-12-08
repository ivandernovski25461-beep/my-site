document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('cta-btn');
  btn.addEventListener('click', () => {
    alert('Welcome! Start building something amazing.');
  });

  // Smooth scroll for navigation links
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const id = anchor.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : document.documentElement;
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
});