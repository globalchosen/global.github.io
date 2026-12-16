const ACCESS_KEY = 'global.secret=false';

const modal = document.querySelector('#gate-modal');
const openButton = document.querySelector('#open-gate');
const closeButton = document.querySelector('#close-gate');
const form = document.querySelector('#key-form');
const keyInput = document.querySelector('#secret-key');
const keyError = document.querySelector('#key-error');

document.querySelectorAll('[data-year]').forEach((item) => {
  item.textContent = new Date().getFullYear();
});

function closeModal() {
  modal.hidden = true;
  openButton.focus();
}

openButton.addEventListener('click', () => {
  modal.hidden = false;
  keyError.hidden = true;
  keyInput.value = '';
  keyInput.focus();
});

closeButton.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (keyInput.value === ACCESS_KEY) {
    window.location.href = 'forum.html';
    return;
  }
  keyError.hidden = false;
  keyInput.value = '';
  keyInput.focus();
});
