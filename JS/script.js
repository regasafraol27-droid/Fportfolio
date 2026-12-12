// Set current year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Typing Animation
const skills = [
  'HTML, CSS & JavaScript',
  'C++ Algorithms & Systems',
  'Java OOP & GUI Apps',
  'Computer Networking'
];
let skillIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed-skill');

function typeLoop() {
  if (!typedEl) return;
  const current = skills[skillIdx];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typedEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
  }

  let speed = isDeleting ? 45 : 85;
  if (!isDeleting && charIdx === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    skillIdx = (skillIdx + 1) % skills.length;
    speed = 350;
  }
  setTimeout(typeLoop, speed);
}
typeLoop();

// Copy to Clipboard + Toast Notification
let toastTimer;
function copyText(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('flex');
    }, 2500);
  });
}