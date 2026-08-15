const buttons = document.querySelectorAll('.color-btn');
const container = document.querySelector('.container');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const color = window.getComputedStyle(btn).backgroundColor;
    container.style.background = color;
  });
});
