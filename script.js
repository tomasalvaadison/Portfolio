// ─── Hamburger Menu ───
function toggleMenu() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('hamburger');
  nav.classList.toggle('open');
  btn.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
}

function closeMenu() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('hamburger');
  nav.classList.remove('open');
  btn.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Custom Cursor ───
const cursor = document.getElementById('cursor');
const follower = document.getElementById('follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 6 + 'px';
  cursor.style.top  = mouseY - 6 + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX - 20) * 0.12;
  followerY += (mouseY - followerY - 20) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// ─── Cursor Hover Effect ───
document.querySelectorAll('a, button, .skill-card, .edu-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform   = 'scale(2)';
    follower.style.transform = 'scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform   = 'scale(1)';
    follower.style.transform = 'scale(1)';
  });
});

// ─── Scroll Reveal ───
const revealEls = document.querySelectorAll('.reveal, .exp-item');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// ─── Staggered Grid Animation ───
document.querySelectorAll('.skills-grid .skill-card, .edu-grid .edu-card').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.1) + 's';
});
