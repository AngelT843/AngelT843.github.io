// Angel Cody-Thompson Resume Website 28Dec2026

// Dark mode on and off
const button = document.getElementById('theme-btn');

button.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark');
   button.textContent = isDark ? '\u2600\uFE0E' : '\u263E';
});