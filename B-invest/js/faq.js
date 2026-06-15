const logoIcon = document.getElementById('logoIcon');
if (logoIcon) {
    setTimeout(() => logoIcon.classList.add('loaded'), 100);
    logoIcon.innerHTML = '<img src="assets/logo-main.jpg" alt="B-invest">';
}

document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        question.parentElement.classList.toggle('active');
    });
});