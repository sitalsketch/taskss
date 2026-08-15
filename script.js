const openBtn1 = document.getElementById('openBtn1');
const overlay = document.getElementById('confirmOverlay');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

function showConfirm() {
  overlay.classList.add('show');
}


function hideConfirm() {
  overlay.classList.remove('show');
}

openBtn1.addEventListener('click', showConfirm);

yesBtn.addEventListener('click', () => {
  hideConfirm();
  alert('Yes, confirmed!');
});


noBtn.addEventListener('click', () => {
  hideConfirm();
});