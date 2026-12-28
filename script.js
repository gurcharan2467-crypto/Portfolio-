// 1. Dark / light mode button
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', function () {
  const dark = document.body.classList.toggle('dark');
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
});

// 2. Contact form check
const form = document.querySelector('form');
const emailBox = document.getElementById('email');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const email = emailBox.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  msg.className = 'error';
  if (email === '') {
    msg.textContent = 'Please enter your email.';
  } else if (!pattern.test(email)) {
    msg.textContent = 'Please enter a valid email, like name@example.com.';
  } else {
    msg.className = 'success';
    msg.textContent = 'Email looks correct. (Demo form: nothing is sent.)';
  }
});

// 3. Back to top button
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', function () {
  topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});
topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});