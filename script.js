// Dark mode on and off
const button = document.getElementById('theme-btn');

button.addEventListener('click', function () {
  const isDark = document.body.classList.toggle('dark');
  button.textContent = isDark ? 'Light mode' : 'Dark mode';
});