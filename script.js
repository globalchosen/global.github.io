(() => {
  const sword = document.querySelector('.cursor-sword');
  const slash = document.querySelector('.slash-flash');
  const video = document.querySelector('.video-frame video');
  const videoPlaceholder = document.querySelector('.video-placeholder');

  if (sword && matchMedia('(pointer: fine)').matches) {
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let targetX = x;
    let targetY = y;
    const move = (event) => { targetX = event.clientX; targetY = event.clientY; };
    addEventListener('mousemove', move, { passive: true });
    const render = () => {
      x += (targetX - x) * 0.34;
      y += (targetY - y) * 0.34;
      sword.style.left = `${x}px`;
      sword.style.top = `${y}px`;
      requestAnimationFrame(render);
    };
    render();
    addEventListener('mousedown', () => sword.classList.add('is-down'));
    addEventListener('mouseup', () => sword.classList.remove('is-down'));
    addEventListener('click', (event) => {
      if (event.target.closest('a, button, .board-card')) {
        slash.classList.remove('flash');
        void slash.offsetWidth;
        slash.classList.add('flash');
      }
    });
  }

  if (video && videoPlaceholder) {
    video.addEventListener('loadedmetadata', () => videoPlaceholder.remove(), { once: true });
    video.addEventListener('error', () => { video.controls = false; }, { once: true });
  }
})();
