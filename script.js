document.addEventListener('DOMContentLoaded', function () {
  const contactBtn = document.getElementById('contactBtn');
  const contactMenu = document.getElementById('contactMenu');

  // 1. Contact Dropdown Toggle
  if (contactBtn && contactMenu) {
    contactBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = contactMenu.classList.toggle('show');
      contactBtn.setAttribute('aria-expanded', isOpen);
    });

    // Hide dropdown menu when clicking anywhere outside
    document.addEventListener('click', function () {
      contactMenu.classList.remove('show');
      contactBtn.setAttribute('aria-expanded', 'false');
    });
  }

  // 2. Interactive Beauty Queen & Miraculous Sparkles on Click
  const sparkleContainer = document.getElementById('sparkle-container');
  const icons = ['✨', '💖', '🐞', '👑', '💋'];

  document.addEventListener('click', function (e) {
    if (!sparkleContainer) return;

    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = icons[Math.floor(Math.random() * icons.length)];
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 1000);
  });
});