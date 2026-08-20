const enterBtn = document.getElementById('enter-btn');
const curtain = document.getElementById('welcome-curtain');

if (enterBtn && curtain) {
    enterBtn.addEventListener('click', () => {
        curtain.classList.add('hide');
    });
}