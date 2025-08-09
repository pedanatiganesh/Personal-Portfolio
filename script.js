// Navbar Toggle
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('active');
}

// Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  document.querySelector('.theme-toggle').textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
}

// Scroll-to-top Button
const scrollBtn = document.getElementById('scrollTopBtn');
window.onscroll = () => scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Project Filtering
function filterProjects(type) {
  document.querySelectorAll('.filter-controls button').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    card.style.display = type === 'all' || card.classList.contains(type) ? 'block' : 'none';
  });
}

// Form Submission (placeholder)
function submitForm(e) {
  e.preventDefault();
  alert('Thank you for your message!');
}
