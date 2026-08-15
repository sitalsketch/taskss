const sidebar = document.getElementById('sidebar');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');

openBtn.addEventListener('click', () => {
  sidebar.classList.remove('closed');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.add('closed');
});
