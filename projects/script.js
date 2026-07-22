const yesButton = document.querySelector('#yes-button');
const noButton = document.querySelector('#no-button');
const modal = document.querySelector('#success-modal');
const closeModal = document.querySelector('#close-modal');
const againButton = document.querySelector('#again-button');
const hint = document.querySelector('#hint');
const recipientName = document.querySelector('#recipient-name');
const modalName = document.querySelector('#modal-name');

function openModal() {
  modal.hidden = false;
  modalName.textContent = recipientName.textContent;
  document.body.style.overflow = 'hidden';
  closeModal.focus();
}

function hideModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

yesButton.addEventListener('click', openModal);
closeModal.addEventListener('click', hideModal);
againButton.addEventListener('click', hideModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) hideModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) hideModal();
});

noButton.addEventListener('click', () => {
  hint.textContent = 'Okay lang... pero baka gusto mong pag-isipan ulit? 🥺';
  noButton.textContent = 'Sige na please?';
  noButton.style.transform = `translate(${Math.random() * 20 - 10}px, ${Math.random() * 12 - 6}px)`;
});
